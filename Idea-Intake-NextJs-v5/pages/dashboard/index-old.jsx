import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import SummaryCard from './components/SummaryCard';
import RecentIdeasTable from './components/RecentIdeasTable';
import QuickActionsPanel from './components/QuickActionsPanel';
import SubmissionTrendsChart from './components/SubmissionTrendsChart';
import StatusDistributionChart from './components/StatusDistributionChart';
import { app  } from "@microsoft/teams-js";

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  
  // useEffect(() => {
  //   // Check if in Teams environment
  //   if (window?.self !== window?.top) {
  //     // We're in an iframe, likely inside Teams
  //     app
  //       .initialize()
  //       .then(() => {
  //         app.getContext().then((context) => {
  //           setUserEmail(context?.user?. || "");
  //         });
  //       })
  //       .catch((error) => {
  //         console.error("Teams SDK initialization failed:", error);
  //       });
  //   } else {
  //     // Not inside Teams - skip Teams SDK initialization
  //     console.log("Not running inside Microsoft Teams. Skipping app.initialize().");
  //   }
  // }, []);

  useEffect(() => {
    // Ensure we're inside Teams
    if (window?.self !== window?.top) {
      app.initialize().then(() => {
        app.getContext().then((context) => {
          const email = context?.user?.userPrincipalName || "";
          setUserEmail(email);

          // Derive user name from email
          const nameFromEmail = email
            .split("@")[0]
            .replace(/[._-]/g, " ") // replace dots/underscores/hyphens
            .replace(/\b\w/g, (c) => c.toUpperCase()); // title case

          setUserName(nameFromEmail);
        });
      }).catch((err) => {
        console.error("Teams SDK initialization failed:", err);
      });
    } else {
      console.log("Not running inside Microsoft Teams.");
    }
  }, []);

  useEffect(() => {
    // Mock user data - in real app this would come from authentication context
    setCurrentUser({
      name: 'Manish Dave',
      email: 'Abhishek.Mayani@kpmg.com',
      role: 'Innovation Manager'
    });
  }, []);

  const summaryData = [
    {
      title: 'Total Ideas Submitted',
      value: '24',
      icon: 'Lightbulb',
      trend: 'up',
      trendValue: '+12%',
      color: 'primary'
    },
    {
      title: 'Pending Approvals',
      value: '8',
      icon: 'Clock',
      trend: 'down',
      trendValue: '-3%',
      color: 'warning'
    },
    {
      title: 'Approved Ideas',
      value: '12',
      icon: 'CheckCircle',
      trend: 'up',
      trendValue: '+25%',
      color: 'success'
    },
    {
      title: 'Implementation Rate',
      value: '67%',
      icon: 'TrendingUp',
      trend: 'up',
      trendValue: '+8%',
      color: 'primary'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - IdeaFlow</title>
        <meta name="description" content="View your idea submissions, track progress, and manage your innovation portfolio on IdeaFlow dashboard." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-12">
          <div className="max-w-7x1 mx-auto px-6 py-8">
            <Breadcrumb />
            
            {/* Welcome Section */}
            <div className="mb-4">
              <h1 className="text-1xl font-bold text-foreground mb-2">
                {/*Welcome back, {currentUser?.name || 'User'}! 
                Welcome {userEmail ? userEmail : "Guest"}*/}
                Welcome back, {userName ? userName : "Guest"}
              </h1>
              <p className="text-muted-foreground">
                Here's an overview of your innovation activities and recent submissions.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <SubmissionTrendsChart />
              <StatusDistributionChart />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Ideas Table - Takes 2 columns on large screens */}
              <div className="lg:col-span-2">
                <RecentIdeasTable />
              </div>

              {/* Quick Actions Panel - Takes 1 column on large screens */}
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