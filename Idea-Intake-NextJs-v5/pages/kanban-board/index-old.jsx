'use client';

import React, { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import toast, { Toaster } from "react-hot-toast";
import * as microsoftTeams from "@microsoft/teams-js";
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import SearchFilters from './components/SearchFilters';
import KanbanColumn from './components/KanbanColumn';
import IdeaCard from './components/IdeaCard';
import { useQuery, gql } from '@apollo/client';

const GET_IDEAS = gql`
  query {
    ideas(filters: { ideaStatus : { ne: "draft" } }
    pagination: { limit: 100 }) {        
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
        id: idea.documentId,
        title: idea.title,
        submittedTo: idea.name,
        priority: idea.priority,
        deliveryDate: new Date(idea.createdAt).toISOString().split('T')[0],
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
    case "submitted": return "Submitted";
    case "under_review":
    case "under review": return "Under Review";
    case "approved": return "Approved";
    case "in_poc":
    case "in poc": return "In POC";
    case "completed": return "Completed";
    default: return null;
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
  const { loading, error, data } = useQuery(GET_IDEAS);
  const [ideas, setIdeas] = useState(null);
  const [expandedCards, setExpandedCards] = useState({});
  const [searchName, setSearchName] = useState("");
  const [searchIdOrTitle, setSearchIdOrTitle] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [teamsContext, setTeamsContext] = useState(null);

  // Transform GraphQL data once loaded
  useEffect(() => {
    if (data?.ideas) {
      const transformed = transformDataToColumns(data.ideas);
      setIdeas(transformed);
    }
  }, [data]);

  // Initialize Microsoft Teams SDK
  useEffect(() => {
    if (window.self !== window.top) {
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

  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;
    if (!destination || source.droppableId === destination.droppableId) return;

    const sourceList = [...ideas[source.droppableId]];
    const destList = [...ideas[destination.droppableId]];
    const movedIdea = sourceList.find((i) => i.id === draggableId);

    sourceList.splice(source.index, 1);
    destList.splice(destination.index, 0, movedIdea);

    setIdeas({
      ...ideas,
      [source.droppableId]: sourceList,
      [destination.droppableId]: destList,
    });

    toast.success(`"${movedIdea.title}" moved to "${destination.droppableId}"`, {
      position: "bottom-right",
      duration: 3000,
      style: { background: '#059669', color: '#FFFFFF' },
    });
  };

  const getFilteredIdeas = (status) => {
    return ideas[status].filter((idea) => {
      const matchSubmittedTo = idea.submittedTo.toLowerCase().includes(searchName.toLowerCase());
      const matchIdOrTitle = idea.id.toLowerCase().includes(searchIdOrTitle.toLowerCase()) ||
                             idea.title.toLowerCase().includes(searchIdOrTitle.toLowerCase());
      const matchPriority = selectedPriority ? idea.priority === selectedPriority : true;
      const matchStatus = selectedStatus ? status === selectedStatus : true;

      return matchSubmittedTo && matchIdOrTitle && matchPriority && matchStatus;
    });
  };

  if (loading) return <div className="p-10 text-center">Loading ideas...</div>;
  if (error) return <div className="p-10 text-center text-red-500">Error loading ideas.</div>;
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
                    <KanbanColumn
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      status={status}
                      statusColor={statusColors[status]}
                      isDraggingOver={snapshot.isDraggingOver}
                      ideaCount={getFilteredIdeas(status).length}
                    >
                      {getFilteredIdeas(status).map((idea, index) => (
                        <Draggable
                          draggableId={idea.id}
                          index={index}
                          key={idea.id}
                        >
                          {(provided, snapshot) => (
                            <IdeaCard
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              idea={idea}
                              status={status}
                              statusColor={statusColors[status]}
                              isExpanded={expandedCards[idea.id]}
                              onToggleExpand={() => toggleExpand(idea.id)}
                              isDragging={snapshot.isDragging}
                              style={provided.draggableProps.style}
                            />
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </KanbanColumn>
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
