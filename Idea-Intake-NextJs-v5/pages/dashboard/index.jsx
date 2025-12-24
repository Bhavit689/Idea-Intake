'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import SummaryCard from './components/SummaryCard';
import RecentIdeasTable from './components/RecentIdeasTable';
import QuickActionsPanel from './components/QuickActionsPanel';
import SubmissionTrendsChart from './components/SubmissionTrendsChart';
import StatusDistributionChart from './components/StatusDistributionChart';
import { useQuery, gql } from '@apollo/client';
import { app } from "@microsoft/teams-js";
import axios from 'axios';

const GET_Idea_Status = gql`
  query {
    ideas(filters: { ideaStatus : { ne: "draft" } } pagination: { limit: 1000 }) {
      ideaStatus
    }
  }
`;

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [summaryData, setSummaryData] = useState([]);
  const [trendChartData, setTrendChartData] = useState([]);

  // MS Teams user context
  useEffect(() => {
    if (window?.self !== window?.top) {
      app.initialize().then(() => {
        app.getContext().then((context) => {
          const email = context?.user?.userPrincipalName || "";
          setUserEmail(email);
          const nameFromEmail = email
            .split("@")[0]
            .replace(/[._-]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          setUserName(nameFromEmail);
        });
      }).catch((err) => {
        console.error("Teams SDK initialization failed:", err);
      });
    } else {
      console.log("Not running inside Microsoft Teams.");
    }
  }, []);

  // Fetch status histories from Strapi REST API for the chart
  useEffect(() => {
    async function fetchStatusHistories() {
      try {
        const res = await axios.get('http://localhost:1337/api/status-histories?populate=idea');
        const histories = res.data.data;

        // 1. Group by idea name, pick record with max top-level id
        const latestByIdeaName = {};
        histories.forEach(h => {
          const ideaName = h.idea?.name || "Unknown";
          if (
            !latestByIdeaName[ideaName] ||
            h.id > latestByIdeaName[ideaName].id
          ) {
            latestByIdeaName[ideaName] = {
              id: h.id,
              toStatus: h.toStatus?.toLowerCase(),
              changedAt: new Date(h.changedAt)
            };
          }
        });

        // 2. Group by month-year
        const grouped = {};
        Object.values(latestByIdeaName).forEach(latest => {
          const date = latest.changedAt;
          const month = date.toLocaleString("default", { month: "short" });
          const year = date.getFullYear();
          const key = `${month}-${year}`;

          if (!grouped[key]) {
            grouped[key] = { month, year, approved: 0, completed: 0 };
          }

          if (["approved", "in_poc"].includes(latest.toStatus)) {
            grouped[key].approved += 1;
          }
          if (latest.toStatus === "completed") {
            grouped[key].completed += 1;
          }
        });

        // 3. Sort by year & month
        const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const sorted = Object.values(grouped).sort((a, b) => {
          if (a.year !== b.year) return a.year - b.year;
          return months.indexOf(a.month) - months.indexOf(b.month);
        });

        setTrendChartData(sorted);
      } catch (err) {
        console.error("Failed to fetch status histories", err);
      }
    }

    fetchStatusHistories();
  }, []);

  // Apollo GraphQL for summary cards
  const { loading, error, data } = useQuery(GET_Idea_Status);

  useEffect(() => {
    if (data?.ideas) {
      const ideas = data.ideas;
      const counts = ideas.reduce((acc, idea) => {
        const status = idea.ideaStatus || 'Unknown';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {});

      const dynamicSummary = [
        {
          title: 'Total Ideas Submitted',
          value: ideas.length.toString(),
          icon: 'Lightbulb',
          trend: 'up',
          trendValue: '+12%',
          color: 'primary',
        },
        {
          title: 'Pending Approvals',
          value: (counts['under_review'] || 0).toString(),
          icon: 'Clock',
          trend: 'down',
          trendValue: '-3%',
          color: 'warning',
        },
        {
          title: 'Approved Ideas',
          value: (counts['approved'] || 0).toString(),
          icon: 'CheckCircle',
          trend: 'up',
          trendValue: '+25%',
          color: 'success',
        },
        {
          title: 'Implemented',
          value: (counts['completed'] || 0).toString(),
          icon: 'TrendingUp',
          trend: 'up',
          trendValue: '+8%',
          color: 'primary',
        },
      ];
      setSummaryData(dynamicSummary);
    }
  }, [data]);

  const statusCounts = useMemo(() => {
    if (!data?.ideas) return {};
    return data.ideas.reduce((acc, idea) => {
      const key = idea.ideaStatus?.toLowerCase().replace(/\s+/g, '_') || 'unknown';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
  }, [data]);

  return (
    <>
      <Helmet>
        <title>Dashboard - IdeaFlow</title>
        <meta name="description" content="View your idea submissions, track progress, and manage your innovation portfolio on IdeaFlow dashboard." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <Breadcrumb />
            
            {/* Welcome Section */}
            <div className="mb-2">
              <h1 className="text-lg font-semibold text-foreground mb-1">
                Welcome back, {userName ? userName : "Guest"}
              </h1>
              <p className="text-sm text-muted-foreground">
                Here's an overview of your innovation activities and recent submissions.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              {summaryData.map((card, index) => (
                <SummaryCard
                  key={index}
                  title={card.title}
                  value={card.value}
                  icon={card.icon}
                  trend={card.trend}
                  trendValue={card.trendValue}
                  color={card.color}
                />
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <SubmissionTrendsChart chartData={trendChartData} />
              <StatusDistributionChart statusCounts={statusCounts} />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                <RecentIdeasTable />
              </div>
              <div className="lg:col-span-1">
                <QuickActionsPanel />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
