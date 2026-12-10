import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute.jsx";
import ChatDashboard from "../Components/SuperAdmin/ChatManagement/ChatDashboard.jsx";
import SupportTicketsPage from "../Components/SuperAdmin/Pages/Support/SupportTicketsPage.jsx";

const SuperAdmin_Dashboard = React.lazy(
  () => import("../Components/SuperAdmin/SuperAdmin_Dashboard.jsx"),
);
const SDashboard = React.lazy(
  () => import("../Components/SuperAdmin/Pages/SDashboard.jsx"),
);
const UsersPage = React.lazy(
  () => import("../Components/SuperAdmin/Pages/UsersPage.jsx"),
);
const AllShopsPage = React.lazy(
  () => import("../Components/SuperAdmin/Pages/AllShops.jsx"),
);
const CustomDomainsPage = React.lazy(
  () => import("../Components/SuperAdmin/Pages/CustomDomains.jsx"),
);
const ManageUser = React.lazy(
  () => import("../Components/SuperAdmin/Pages/ManageUser.jsx"),
);
const UserCheckoutPage = React.lazy(
  () =>
    import("../Components/SuperAdmin/ManageUser_Pages/UserCheckOutPage.jsx"),
);
const LiveChat = React.lazy(
  () => import("../Components/SuperAdmin/Pages/LiveChat.jsx"),
);
const Subscriptions = React.lazy(
  () => import("../Components/SuperAdmin/Pages/Subscriptions.jsx"),
);
const Coupons = React.lazy(
  () => import("../Components/SuperAdmin/Pages/Coupons.jsx"),
);
const AffiliatesAdmin = React.lazy(
  () => import("../Components/SuperAdmin/Pages/AffiliatesAdmin.jsx"),
);

const SuperAdminRoutes = ({ shop, user }) => (
  <Routes>
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <SuperAdmin_Dashboard />
        </ProtectedRoute>
      }
    >
      <Route index element={<Navigate to="dashboard" />} />
      <Route path="dashboard" element={<SDashboard />} />
      <Route path="users" element={<UsersPage />} />
      <Route path="shops" element={<AllShopsPage />} />
      <Route path="custom-domains" element={<CustomDomainsPage />} />
      <Route path="subscriptions" element={<Subscriptions />} />
      <Route path="coupons" element={<Coupons />} />
      <Route path="affiliates" element={<AffiliatesAdmin />} />
      <Route path="live-chat" element={<LiveChat />} />
      <Route path="manage/:username" element={<ManageUser />} />
      <Route path="manage/checkout/:username" element={<UserCheckoutPage />} />
      {/* <Route
        path="chat"
        element={
          <ProtectedRoute>
            <ChatDashboard
              shopId={shop?.[0]?._id}
              adminToken={localStorage.getItem("token")}
            />
          </ProtectedRoute>
        }
      /> */}
      <Route
        path="chat"
        element={
          <ProtectedRoute>
            <ChatDashboard
              adminToken={localStorage.getItem("token")}
              mode="superadmin"
            />
          </ProtectedRoute>
        }
      />
      <Route path="support/tickets" element={<SupportTicketsPage />} />
    </Route>
  </Routes>
);

export default SuperAdminRoutes;
