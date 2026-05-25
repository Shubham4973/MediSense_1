import React from "react";
import NavbarDashboard from "../components/dashboard/NavbarDashboard";
import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import ActionCards from "../components/dashboard/ActionCards";
import StatsOverview from "../components/dashboard/StatsOverview";
import RecentReports from "../components/dashboard/RecentReports";

const Dashboard = () => {
  return (
    <div>
      <NavbarDashboard />

      <div className="mt-20 px-6 md:px-10 max-w-7xl mx-auto space-y-14">
        <WelcomeBanner />
        <div className="text-3xl mt-5 font-semibold ">
          Primary Action Cards
          <ActionCards />
        </div>

        <StatsOverview />
        <RecentReports />
      </div>
    </div>
  );
};

export default Dashboard;
