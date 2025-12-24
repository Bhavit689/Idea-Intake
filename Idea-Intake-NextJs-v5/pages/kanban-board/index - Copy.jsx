import React, { useEffect, useState,useMemo  } from "react";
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
        deliveryDate: idea.createdAt,
        stakeholders: [], // Fill if you have this data
        delivery: "", // Fill if you have this data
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
      return null; // Will be ignored
  }
};
// const { loading, error, data } = useQuery(GET_IDEAS);

// const initialData = useMemo(() => {
//   if (!data?.ideas) return null;
//   return transformDataToColumns(data.ideas);
// }, [data]);



// const initialData1 = {
//   Submitted: [
//     {
//       id: "ID101",
//       title: "Launch Marketing Campaign",
//       submittedTo: "Maria Garcia",
//       priority: "High",
//       deliveryDate: "2025-07-25",
//       stakeholders: ["maria@company.com"],
//       delivery: "Report",
//       description: "Initiate a marketing campaign for new feature rollout.",
//     },
//     {
//       id: "ID102",
//       title: "Improve AML Scanning",
//       submittedTo: "John Patel",
//       priority: "Medium",
//       deliveryDate: "2025-08-01",
//       stakeholders: ["john@example.com"],
//       delivery: "Prototype",
//       description: "Upgrade AML scanning using new pattern recognition.",
//     },
//     {
//       id: "ID111",
//       title: "AI-Powered Search",
//       submittedTo: "Maria Garcia",
//       priority: "High",
//       deliveryDate: "2025-09-05",
//       stakeholders: ["elena@company.com"],
//       delivery: "Prototype",
//       description: "Implement intelligent search for internal documents.",
//     },
//   ],
//   "Under Review": [
//     {
//       id: "ID103",
//       title: "Customer Survey Initiative",
//       submittedTo: "Maria Garcia",
//       priority: "High",
//       deliveryDate: "2025-07-30",
//       stakeholders: ["lisa@company.com"],
//       delivery: "Dashboard",
//       description: "Gather feedback via new survey platform.",
//     },
//     {
//       id: "ID113",
//       title: "Mobile App Bug Fixes",
//       submittedTo: "Priya Sen",
//       priority: "Low",
//       deliveryDate: "2025-09-12",
//       stakeholders: ["priya@company.com"],
//       delivery: "Patch",
//       description: "Resolve open bugs in the iOS/Android mobile apps.",
//     },
//     {
//       id: "ID114",
//       title: "Training Tracker Tool",
//       submittedTo: "Rohan Mehta",
//       priority: "High",
//       deliveryDate: "2025-09-15",
//       stakeholders: ["rohan@company.com"],
//       delivery: "Web App",
//       description: "Track employee training completion using a custom tool.",
//     },
//   ],
//   Approved: [
//     {
//       id: "ID115",
//       title: "Budget Visualization",
//       submittedTo: "John Patel",
//       priority: "Medium",
//       deliveryDate: "2025-09-18",
//       stakeholders: ["sneha@company.com"],
//       delivery: "Dashboard",
//       description: "Build a dashboard to visualize department-wise budget.",
//     },
//     {
//       id: "ID116",
//       title: "Customer Feedback AI",
//       submittedTo: "Maria Garcia",
//       priority: "High",
//       deliveryDate: "2025-09-20",
//       stakeholders: ["kunal@company.com"],
//       delivery: "Model + Report",
//       description: "Use AI to summarize large-scale customer feedback.",
//     },
//   ],
//   "In POC": [
//     {
//       id: "ID117",
//       title: "Expense Management Bot",
//       submittedTo: "Meera Singh",
//       priority: "Low",
//       deliveryDate: "2025-09-25",
//       stakeholders: ["meera@company.com"],
//       delivery: "Slack Bot",
//       description: "Bot to manage and submit expense reports.",
//     },
//     {
//       id: "ID118",
//       title: "Security Vulnerability Tracker",
//       submittedTo: "Maria Garcia",
//       priority: "High",
//       deliveryDate: "2025-09-28",
//       stakeholders: ["jatin@company.com"],
//       delivery: "Tracking Tool",
//       description: "Track and alert vulnerabilities in code repositories.",
//     },
//   ],
//   Completed: [
//     {
//       id: "ID119",
//       title: "Vendor Management Portal",
//       submittedTo: "John Patel",
//       priority: "Medium",
//       deliveryDate: "2025-07-05",
//       stakeholders: ["anjali@company.com"],
//       delivery: "Portal",
//       description: "Centralized portal to manage vendors and contracts.",
//     },
//   ],
// };

//const statuses = Object.keys(initialData);

const statusColors = {
  Submitted: "bg-blue-600",
  "Under Review": "bg-yellow-600", 
  Approved: "bg-emerald-600",
  "In POC": "bg-purple-600",
  Completed: "bg-green-600",
};

const IdeaKanbanBoardScreen = () => {

  const { loading, error, data } = useQuery(GET_IDEAS);

  const initialData = useMemo(() => {
    if (!data?.ideas) return null;
    return transformDataToColumns(data.ideas);
  }, [data]);

  //const statuses = Object.keys(initialData);
  const [ideas, setIdeas] = useState(initialData);
  const [expandedCards, setExpandedCards] = useState({});
  const [searchName, setSearchName] = useState("");
  const [searchIdOrTitle, setSearchIdOrTitle] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [teamsContext, setTeamsContext] = useState(null);

  // Initialize Microsoft Teams SDK
  useEffect(() => {
    if (window.self !== window.top) {
      // Inside Teams iframe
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

    toast.success(
      `"${movedIdea.title}" moved to "${destination.droppableId}"`,
      {
        position: "bottom-right",
        duration: 3000,
        style: {
          background: '#059669',
          color: '#FFFFFF',
        },
      }
    );
  };

  const getFilteredIdeas = (status) => {
    return ideas[status].filter((idea) => {
      const matchSubmittedTo = idea.submittedTo
        .toLowerCase()
        .includes(searchName.toLowerCase());
      const matchIdOrTitle =
        idea.id
          .toLowerCase()
          .includes(searchIdOrTitle.toLowerCase()) ||
        idea.title
          .toLowerCase()
          .includes(searchIdOrTitle.toLowerCase());
      const matchPriority = selectedPriority
        ? idea.priority === selectedPriority
        : true;
      const matchStatus = selectedStatus
        ? status === selectedStatus
        : true;

      return (
        matchSubmittedTo &&
        matchIdOrTitle &&
        matchPriority &&
        matchStatus
      );
    });
  };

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
            statuses=''//{statuses}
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