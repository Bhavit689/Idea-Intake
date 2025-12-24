"use client";

import React, { useEffect, useState, useCallback } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import toast, { Toaster } from "react-hot-toast";
import * as microsoftTeams from "@microsoft/teams-js";
import Header from "../../components/ui/Header";
import SearchFilters from "./components/SearchFilters";
import KanbanColumn from "./components/KanbanColumn";
import IdeaCard from "./components/IdeaCard";
import { useQuery, useMutation, gql } from "@apollo/client";

const GET_IDEAS = gql`
  query {
    ideas(
      filters: { ideaStatus: { ne: "draft" } }
      pagination: { limit: 100 }
    ) {
      documentId
      title
      name
      priority
      createdAt
      ideaDescription
      ideaStatus
    }
  }
`;

// GraphQL mutation to update idea status
const UPDATE_IDEA_STATUS = gql`
  mutation UpdateIdeaStatus($documentId: ID!, $ideaStatus: String!) {
    updateIdea(documentId: $documentId, data: { ideaStatus: $ideaStatus }) {
      documentId
      ideaStatus
    }
  }
`;

const transformDataToColumns = (ideas) => {
  const columns = {
    Submitted: [],
    "Under Review": [],
    Approved: [],
    "In POC": [],
    Completed: [],
  };

  ideas.forEach((idea) => {
    const statusKey = mapStatus(idea.ideaStatus);
    if (columns[statusKey]) {
      columns[statusKey].push({
        id: String(idea.documentId), // Ensure ID is a string
        title: idea.title,
        submittedTo: idea.name,
        priority: idea.priority,
        deliveryDate: new Date(idea.createdAt).toISOString().split("T")[0],
        stakeholders: [],
        delivery: "",
        description: idea.ideaDescription,
      });
    }
  });

  return columns;
};

const mapStatus = (rawStatus) => {
  switch (rawStatus?.toLowerCase()) {
    case "submitted":
      return "Submitted";
    case "under_review":
    case "under review":
      return "Under Review";
    case "approved":
      return "Approved";
    case "in_poc":
    case "in poc":
      return "In POC";
    case "completed":
      return "Completed";
    default:
      return null;
  }
};

// Map column status to Strapi-compatible status
const mapStatusToStrapi = (uiStatus) => {
  switch (uiStatus) {
    case "Submitted":
      return "submitted";
    case "Under Review":
      return "under_review";
    case "Approved":
      return "approved";
    case "In POC":
      return "in_poc";
    case "Completed":
      return "completed";
    default:
      return uiStatus.toLowerCase().replace(/\s+/g, "_");
  }
};

const statusColors = {
  Submitted: "bg-blue-600",
  "Under Review": "bg-yellow-600",
  Approved: "bg-emerald-600",
  "In POC": "bg-purple-600",
  Completed: "bg-green-600",
};

const IdeaKanbanBoardScreen = () => {
  const { loading, error, data } = useQuery(GET_IDEAS, { fetchPolicy: 'network-only' });
  const [updateIdeaStatus] = useMutation(UPDATE_IDEA_STATUS);
  const [ideas, setIdeas] = useState(null);
  const [expandedCards, setExpandedCards] = useState({});
  const [searchName, setSearchName] = useState("");
  const [searchIdOrTitle, setSearchIdOrTitle] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [teamsContext, setTeamsContext] = useState(null);

  // Helper function to map UI status back to Strapi format (moved inside component)

  const mapStatusToStrapi = useCallback((uiStatus) => {
    switch (uiStatus) {
      case "Submitted":
        return "submitted";

      case "Under Review":
        return "under_review";

      case "Approved":
        return "approved";

      case "In POC":
        return "in_poc";

      case "Completed":
        return "completed";

      default:
        return uiStatus.toLowerCase().replace(/\s+/g, "_");
    }
  }, []);

  // Transform GraphQL data once loaded
  useEffect(() => {
    if (data?.ideas) {
      const transformed = transformDataToColumns(data.ideas);
      setIdeas(transformed);
    }
  }, [data]);

  // Initialize Microsoft Teams SDK
  useEffect(() => {
    if (typeof window !== "undefined" && window.self !== window.top) {
      microsoftTeams.app
        .initialize()
        .then(() => {
          microsoftTeams.app.getContext().then((context) => {
            console.log("🧭 Teams Context:", context);
            setTeamsContext(context);
          });
        })
        .catch((err) => {
          console.error("❌ Teams SDK Init Error:", err);
        });
    } else {
      console.log("⚠️ Not running inside Microsoft Teams. Skipping SDK init.");
    }
  }, []);

  const toggleExpand = useCallback((id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const onDragEnd = useCallback(
    (result) => {
      const { source, destination, draggableId } = result;
      console.log("Drag Result:", { source, destination, draggableId }); // Debug log

      if (!destination || source.droppableId === destination.droppableId) {
        console.log("Drag aborted: No destination or same column");
        return;
      }
      // Get the moved idea before updating state

      const movedIdea = ideas?.[source.droppableId]?.find(
        (i) => i.id === draggableId
      );

      if (!movedIdea) {
        console.error("Moved idea not found:", draggableId);

        return;
      }
      setIdeas((prevIdeas) => {
        if (!prevIdeas) return prevIdeas;

        const sourceList = [...prevIdeas[source.droppableId]];
        const destList = [...prevIdeas[destination.droppableId]];
        const ideaToMove = sourceList.find((i) => i.id === draggableId);

        if (!ideaToMove) {
          console.error("Moved idea not found in source list:", draggableId);
          return prevIdeas;
        }

        sourceList.splice(source.index, 1);
        destList.splice(destination.index, 0, ideaToMove);

        return {
          ...prevIdeas,
          [source.droppableId]: sourceList,
          [destination.droppableId]: destList,
        };
      });
      try {
        // Update status in Strapi

        const strapiStatus = mapStatusToStrapi(destination.droppableId);

        updateIdeaStatus({
          variables: {
            documentId: draggableId,
            ideaStatus: strapiStatus,
          },
        });
        toast.success(
          `"${movedIdea.title}" moved to "${destination.droppableId}"`,
          {
            position: "bottom-right",
            duration: 3000,
            style: { background: "#059669", color: "#FFFFFF" },
          }
        );

        console.log(
          `✅ Status updated in Strapi: ${draggableId} -> ${strapiStatus}`
        );
      } catch (error) {
        console.error("❌ Failed to update status in Strapi:", error);

        // Revert optimistic update on error

        setIdeas((prevIdeas) => {
          if (!prevIdeas) return prevIdeas;

          const sourceList = [...prevIdeas[source.droppableId]];

          const destList = [...prevIdeas[destination.droppableId]];

          const ideaToRevert = destList.find((i) => i.id === draggableId);

          if (!ideaToRevert) return prevIdeas;

          destList.splice(destination.index, 1);

          sourceList.splice(source.index, 0, ideaToRevert);

          return {
            ...prevIdeas,

            [source.droppableId]: sourceList,

            [destination.droppableId]: destList,
          };
        });

        toast.error(
          `Failed to update "${movedIdea.title}" status. Please try again.`,

          {
            position: "bottom-right",

            duration: 4000,

            style: { background: "#DC2626", color: "#FFFFFF" },
          }
        );

        // Optionally refetch data to ensure consistency

        // refetch();
      }
    },
    [updateIdeaStatus, ideas, mapStatusToStrapi]
  );

  const getFilteredIdeas = (status) => {
    if (!ideas || !ideas[status]) return [];
    return ideas[status].filter((idea) => {
      const matchSubmittedTo = idea.submittedTo
        .toLowerCase()
        .includes(searchName.toLowerCase());
      const matchIdOrTitle =
        idea.id.toLowerCase().includes(searchIdOrTitle.toLowerCase()) ||
        idea.title.toLowerCase().includes(searchIdOrTitle.toLowerCase());
      const matchPriority = selectedPriority
        ? idea.priority === selectedPriority
        : true;
      const matchStatus = selectedStatus ? status === selectedStatus : true;

      return matchSubmittedTo && matchIdOrTitle && matchPriority && matchStatus;
    });
  };

  if (loading) return <div className="p-10 text-center">Loading ideas...</div>;
  if (error)
    return (
      <div className="p-10 text-center text-red-500">
        Error loading ideas: {error.message}
      </div>
    );
  if (!ideas) return null;

  const statuses = Object.keys(ideas);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Toaster />
      <main className="pt-12">
        <div className="max-w-screen-xl mx-auto px-3 py-4">
          {/* Search Filters */}
          <SearchFilters
            searchName={searchName}
            setSearchName={setSearchName}
            searchIdOrTitle={searchIdOrTitle}
            setSearchIdOrTitle={setSearchIdOrTitle}
            selectedPriority={selectedPriority}
            setSelectedPriority={setSelectedPriority}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            statuses={statuses}
          />

          {/* Kanban Board */}
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex gap-4 overflow-x-auto pb-4 min-h-[70vh]">
              {statuses.map((status) => (
                <Droppable droppableId={status} key={status}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="flex-shrink-0 w-72 bg-gray-100 rounded p-2"
                    >
                      {/* <h2 className="font-bold text-lg mb-2">{status}</h2> */}
                      <KanbanColumn
                        status={status}
                        statusColor={statusColors[status]}
                        isDraggingOver={snapshot.isDraggingOver}
                        ideaCount={getFilteredIdeas(status).length}
                      >
                        {getFilteredIdeas(status).map((idea, index) => {
                          return (
                            <Draggable
                              draggableId={String(idea.id)}
                              index={index}
                              key={String(idea.id)}
                            >
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  style={{
                                    ...provided.draggableProps.style,
                                    opacity: snapshot.isDragging ? 0.8 : 1,
                                    marginBottom: "8px",
                                    background: "white",
                                    borderRadius: "8px",
                                    padding: "12px",
                                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                                  }}
                                >
                                  <IdeaCard
                                    idea={idea}
                                    status={status}
                                    statusColor={statusColors[status]}
                                    isDragging={snapshot.isDragging}
                                  />
                                </div>
                              )}
                            </Draggable>
                          );
                        })}

                        {provided.placeholder}
                      </KanbanColumn>
                    </div>
                  )}
                </Droppable>
              ))}
            </div>
          </DragDropContext>
        </div>
      </main>
    </div>
  );
};

export default IdeaKanbanBoardScreen;
