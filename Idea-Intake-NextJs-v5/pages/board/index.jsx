
import React, { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import toast from "react-hot-toast";
import * as microsoftTeams from "@microsoft/teams-js";
import Header from '../../components/ui/Header';

const initialData = {
  Submitted: [
    {
      id: "ID101",
      title: "Launch Marketing Campaign",
      submittedTo: "Maria Garcia",
      priority: "High",
      deliveryDate: "2025-07-25",
      stakeholders: ["maria@company.com"],
      delivery: "Report",
      description: "Initiate a marketing campaign for new feature rollout.",
    },
    {
      id: "ID102",
      title: "Improve AML Scanning",
      submittedTo: "John Patel",
      priority: "Medium",
      deliveryDate: "2025-08-01",
      stakeholders: ["john@example.com"],
      delivery: "Prototype",
      description: "Upgrade AML scanning using new pattern recognition.",
    },
    {
      id: "ID111",
      title: "AI-Powered Search",
      submittedTo: "Maria Garcia",
      priority: "High",
      deliveryDate: "2025-09-05",
      stakeholders: ["elena@company.com"],
      delivery: "Prototype",
      description: "Implement intelligent search for internal documents.",
    },
  ],
  "Under Review": [
    {
      id: "ID103",
      title: "Customer Survey Initiative",
      submittedTo: "Maria Garcia",
      priority: "High",
      deliveryDate: "2025-07-30",
      stakeholders: ["lisa@company.com"],
      delivery: "Dashboard",
      description: "Gather feedback via new survey platform.",
    },
    {
      id: "ID113",
      title: "Mobile App Bug Fixes",
      submittedTo: "Priya Sen",
      priority: "Low",
      deliveryDate: "2025-09-12",
      stakeholders: ["priya@company.com"],
      delivery: "Patch",
      description: "Resolve open bugs in the iOS/Android mobile apps.",
    },
    {
      id: "ID114",
      title: "Training Tracker Tool",
      submittedTo: "Rohan Mehta",
      priority: "High",
      deliveryDate: "2025-09-15",
      stakeholders: ["rohan@company.com"],
      delivery: "Web App",
      description: "Track employee training completion using a custom tool.",
    },
  ],
  Approved: [
    {
      id: "ID115",
      title: "Budget Visualization",
      submittedTo: "John Patel",
      priority: "Medium",
      deliveryDate: "2025-09-18",
      stakeholders: ["sneha@company.com"],
      delivery: "Dashboard",
      description: "Build a dashboard to visualize department-wise budget.",
    },
    {
      id: "ID116",
      title: "Customer Feedback AI",
      submittedTo: "Maria Garcia",
      priority: "High",
      deliveryDate: "2025-09-20",
      stakeholders: ["kunal@company.com"],
      delivery: "Model + Report",
      description: "Use AI to summarize large-scale customer feedback.",
    },
  ],
  "In POC": [
    {
      id: "ID117",
      title: "Expense Management Bot",
      submittedTo: "Meera Singh",
      priority: "Low",
      deliveryDate: "2025-09-25",
      stakeholders: ["meera@company.com"],
      delivery: "Slack Bot",
      description: "Bot to manage and submit expense reports.",
    },
    {
      id: "ID118",
      title: "Security Vulnerability Tracker",
      submittedTo: "Maria Garcia",
      priority: "High",
      deliveryDate: "2025-09-28",
      stakeholders: ["jatin@company.com"],
      delivery: "Tracking Tool",
      description: "Track and alert vulnerabilities in code repositories.",
    },
  ],
  Completed: [
    {
      id: "ID119",
      title: "Vendor Management Portal",
      submittedTo: "John Patel",
      priority: "Medium",
      deliveryDate: "2025-07-05",
      stakeholders: ["anjali@company.com"],
      delivery: "Portal",
      description: "Centralized portal to manage vendors and contracts.",
    },
  ],
};

const statuses = Object.keys(initialData);

const statusColors = {
  Submitted: "#15315A",
  "Under Review": "#004980",
  Approved: "#094f84c8",
  "In POC": "#0088C8",
  Completed: "#007D9B",
};

export default function Board() {
  const [ideas, setIdeas] = useState(initialData);
  const [expandedCards, setExpandedCards] = useState({});
  const [searchName, setSearchName] = useState("");
  const [searchIdOrTitle, setSearchIdOrTitle] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // ✅ Microsoft Teams Context State

  const [teamsContext, setTeamsContext] = useState(null);

  // ✅ Initialize Teams SDK

  useEffect(() => {
    if (window.self !== window.top) {
      // ✅ Inside Teams iframe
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
      }
    );
  };

  return (
            <div className="min-h-screen bg-background">
      <Header />
    <div style={{ padding: "20px", maxHeight: "100vh", overflow: "hidden" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "16px" }}>
        🗂️ Interactive Idea Board
      </h2>

      {/* 🔍 Full Width Search Filters */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          width: "100%",
        }}
      >
        <input
          type="text"
          placeholder="Search by Submitted To..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px",
            flex: "1",
          }}
        />
        <input
          type="text"
          placeholder="Search by ID or Title..."
          value={searchIdOrTitle}
          onChange={(e) => setSearchIdOrTitle(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px",
            flex: "1",
          }}
        />
        <select
          value={selectedPriority}
          onChange={(e) => setSelectedPriority(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px",
            flex: "1",
          }}
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px",
            flex: "1",
          }}
        >
          <option value="">All Statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div
          style={{
            display: "flex",
            gap: "5px",
            overflowX: "auto",
            maxWidth: "100%",
            paddingBottom: "10px",
            justifyContent: "center",
          }}
        >
          {statuses.map((status) => (
            <Droppable droppableId={status} key={status}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    background: "#FCFCFC",
                    width: "313px",
                    borderRadius: "8px",
                    borderTop: `5px solid ${statusColors[status]}`,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    height: "79vh",
                  }}
                >
                  <h4
                    style={{
                      color: "#fff",
                      textAlign: "center",
                      fontWeight: "600",
                      fontSize: "16px",
                      backgroundColor: statusColors[status],
                      padding: "16px",
                    }}
                  >
                    {status}
                  </h4>

                  <div
                    style={{
                      padding: "16px",
                      overflowY: "auto",
                      flexGrow: 1,
                    }}
                  >
                    {ideas[status]
                      .filter((idea) => {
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
                      })
                      .map((idea, index) => (
                        <Draggable
                          draggableId={idea.id}
                          index={index}
                          key={idea.id}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                background: "#fff",
                                padding: "14px",
                                border: "1px solid #e0e0e0",
                                borderLeft: `4px solid ${statusColors[status]}`,
                                borderRadius: "8px",
                                marginBottom: "14px",
                                boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.05)",
                                cursor: "pointer",
                                transition: "all 0.2s",
                                ...provided.draggableProps.style,
                              }}
                              onClick={() => toggleExpand(idea.id)}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  marginBottom: "8px",
                                }}
                              >
                                <div
                                  style={{
                                    fontWeight: "600",
                                    fontSize: "14px",
                                    color: "#094d9c",
                                  }}
                                >
                                  #{idea.id} · {idea.title}
                                </div>
                                <img
                                  src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23999' viewBox='0 0 24 24'><path d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z'/></svg>"
                                  alt="Expand"
                                  style={{
                                    transition: "transform 0.3s ease",
                                    transform: expandedCards[idea.id]
                                      ? "rotate(180deg)"
                                      : "rotate(0deg)",
                                    width: "16px",
                                    height: "16px",
                                  }}
                                />
                              </div>

                              <div
                                style={{
                                  fontSize: "12px",
                                  color: "#555",
                                  marginBottom: "6px",
                                }}
                              >
                                👤 <strong>Submitted To:</strong>{" "}
                                {idea.submittedTo}
                              </div>

                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "4px",
                                  marginBottom: "6px",
                                }}
                              >
                                <div
                                  style={{ fontSize: "12px", color: "#444" }}
                                >
                                  🔥 <strong>Priority:</strong> {idea.priority}
                                </div>
                                <div
                                  style={{ fontSize: "12px", color: "#444" }}
                                >
                                  📌 <strong>Status:</strong> {status}
                                </div>
                                <div
                                  style={{ fontSize: "12px", color: "#444" }}
                                >
                                  📅 <strong>Expected Delivery:</strong>{" "}
                                  {idea.deliveryDate}
                                </div>
                              </div>

                              {expandedCards[idea.id] && (
                                <div
                                  style={{
                                    marginTop: "10px",
                                    borderTop: "1px dashed #ccc",
                                    paddingTop: "8px",
                                  }}
                                >
                                  <div
                                    style={{
                                      fontSize: "12px",
                                      color: "#555",
                                      marginBottom: "4px",
                                    }}
                                  >
                                    📦 <strong>Deliverable:</strong>{" "}
                                    {idea.delivery}
                                  </div>
                                  <div
                                    style={{ fontSize: "12px", color: "#555" }}
                                  >
                                    📝 <strong>Description:</strong>{" "}
                                    {idea.description}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </Draggable>
                      ))}
                  </div>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
     </div>
  );
}
