// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute.jsx";
// import PlanGuard from "../Components/PlanGuard.jsx";
// import Users from "../Components/Dashboard/Pages/Users.jsx";
// import ProfileSetting from "../Components/Dashboard/Pages/ProfileSetting.jsx";
// import Dynamic_Theme_Setting from "../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Theme_Setting.jsx";
// import DynamicNavbar from "../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicNavbar.jsx";
// import DynamicBanner from "../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicBanner.jsx";
// import DynamicOfferNavbar from "../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicOfferNavbar.jsx";
// import OfferNavbarBuilder from "../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicOfferNavbar.jsx";
// import DynamicProduct from "../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicProduct.jsx";
// import PlanComponent from "../Components/Dashboard/Pages/Plan.jsx";

// import ClientSupportHome from "../Components/Dashboard/Pages/client/support/ClientSupportHome.jsx";
// import RaiseSupportTicket from "../Components/Dashboard/Pages/client/support/RaiseSupportTicket.jsx";
// import MySupportTickets from "../Components/Dashboard/Pages/client/support/MySupportTickets.jsx";
// import CustomerSupportTicketDetails from "../Components/Dashboard/Pages/client/support/CustomerSupportTicketDetails.jsx";
// import SubscriptionPaymentPage from "../Components/Dashboard/Pages/PlanSystem/SubscriptionPaymentPage.jsx";
// import SubscriptionRenewal from "../Components/Dashboard/Pages/SubscriptionPage/SubscriptionRenewal.jsx";
// import SubscriptionInstallments from "../Components/Dashboard/Pages/SubscriptionPage/SubscriptionInstallments.jsx";
// import SubscriptionDetails from "../Components/Dashboard/Pages/SubscriptionPage/SubscriptionDetails.jsx";

// // ✅ Lazy imports for dashboard pages
// const Client_Dashboard = React.lazy(
//   () => import("../Components/Dashboard/Client_Dashboard"),
// );
// const Dashboard = React.lazy(
//   () => import("../Components/Dashboard/Pages/Dashboard"),
// );
// const Shop_Content = React.lazy(
//   () => import("../Components/Dashboard/Pages/Shop"),
// );
// const Free_Demo = React.lazy(
//   () => import("../Components/Dashboard/Pages/FreeDemo.jsx"),
// );
// const Category = React.lazy(
//   () => import("../Components/Dashboard/Pages/Category.jsx"),
// );
// const Items = React.lazy(
//   () => import("../Components/Dashboard/Pages/Items.jsx"),
// );
// const Orders = React.lazy(
//   () => import("../Components/Dashboard/Pages/Orders.jsx"),
// );
// const Enquiry = React.lazy(
//   () => import("../Components/Dashboard/Pages/Enquiry.jsx"),
// );
// const CheckoutPage = React.lazy(
//   () => import("../Components/Dashboard/Pages/Checkout.jsx"),
// );
// const Settings = React.lazy(
//   () => import("../Components/Dashboard/Pages/Settings.jsx"),
// );
// const Template = React.lazy(
//   () => import("../Components/Dashboard/Pages/Template.jsx"),
// );
// const Clients_Orders = React.lazy(
//   () => import("../Components/Dashboard/Pages/Clients_Orders.jsx"),
// );
// const CustomDomainMappingSettings = React.lazy(
//   () => import("../Components/Dashboard/Pages/DomainManagement.jsx"),
// );

// const DashboardRoutes = ({ plan, shop, user }) => (
//   <Routes>
//     <Route
//       path="/"
//       element={
//         <ProtectedRoute>
//           <Client_Dashboard />
//         </ProtectedRoute>
//       }
//     >
//       <Route index element={<Navigate to="dashboard" />} />
//       <Route path="dashboard" element={<Dashboard />} />
//       <Route path="My-Shop" element={<Shop_Content />} />
//       <Route path="free-demo" element={<Free_Demo />} />
//       <Route
//         path="subscription-payment"
//         element={<SubscriptionPaymentPage />}
//       />
//       <Route
//         path="My-Category"
//         element={
//           <PlanGuard plan={plan}>
//             <Category />
//           </PlanGuard>
//         }
//       />
//       <Route
//         path="pricing"
//         element={
//           <PlanGuard plan={plan}>
//             <PlanComponent />
//           </PlanGuard>
//         }
//       />
//       <Route
//         path="My-Items"
//         element={
//           <PlanGuard plan={plan}>
//             <Items />
//           </PlanGuard>
//         }
//       />
//       <Route path="checkout" element={<CheckoutPage />} />
//       <Route path="setting" element={<Settings />} />
//       <Route
//         path="Menu-Template"
//         element={
//           <PlanGuard plan={plan}>
//             <Template />
//           </PlanGuard>
//         }
//       />
//       <Route
//         path="users"
//         element={
//           <PlanGuard plan={plan}>
//             <Users />
//           </PlanGuard>
//         }
//       />
//       <Route
//         path="My-Orders"
//         element={
//           <PlanGuard plan={plan}>
//             <Clients_Orders />
//           </PlanGuard>
//         }
//       />
//       <Route
//         path="My-Enquiry"
//         element={
//           <PlanGuard plan={plan}>
//             <Enquiry />
//           </PlanGuard>
//         }
//       />
//       <Route
//         path="Domain"
//         element={
//           <PlanGuard plan={plan}>
//             <CustomDomainMappingSettings />
//           </PlanGuard>
//         }
//       />
//       <Route path="subscription-details" element={<SubscriptionDetails />} />

//       <Route path="subscription-renewal" element={<SubscriptionRenewal />} />

//       <Route
//         path="subscription-installments"
//         element={<SubscriptionInstallments />}
//       />
//       <Route
//         path="dynamic_theme"
//         element={
//           <PlanGuard plan={plan}>
//             <Dynamic_Theme_Setting />
//           </PlanGuard>
//         }
//       >
//         <Route
//           path="navbar"
//           element={
//             <PlanGuard plan={plan}>
//               <DynamicNavbar />
//             </PlanGuard>
//           }
//         />
//         <Route
//           path="offer_navbar"
//           element={
//             <PlanGuard plan={plan}>
//               <OfferNavbarBuilder />
//             </PlanGuard>
//           }
//         />
//         <Route
//           path="banner"
//           element={
//             <PlanGuard plan={plan}>
//               <DynamicBanner />
//             </PlanGuard>
//           }
//         />
//         <Route
//           path="product"
//           element={
//             <PlanGuard plan={plan}>
//               <DynamicProduct />
//             </PlanGuard>
//           }
//         />
//       </Route>
//       <Route path="profile-settings" element={<ProfileSetting />} />

//       {/* Support */}

//       <Route path="support" element={<ClientSupportHome />} />

//       <Route path="support/raise-ticket" element={<RaiseSupportTicket />} />

//       <Route path="support/tickets" element={<MySupportTickets />} />

//       <Route
//         path="support/tickets/:id"
//         element={<CustomerSupportTicketDetails />}
//       />
//     </Route>
//   </Routes>
// );

// export default DashboardRoutes;

import React, { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute.jsx";
import PlanGuard from "../Components/PlanGuard.jsx";
import PageLoader from "../PageLoad/PageLoader.jsx";
import GoogleAnalytics from "../Components/Dashboard/Pages/GoogleAnalytics/GoogleAnalytics.jsx";

// Lazy-loaded dashboard layout and pages
const Client_Dashboard = React.lazy(
  () => import("../Components/Dashboard/Client_Dashboard.jsx"),
);

const Dashboard = React.lazy(
  () => import("../Components/Dashboard/Pages/Dashboard.jsx"),
);

const Shop_Content = React.lazy(
  () => import("../Components/Dashboard/Pages/Shop.jsx"),
);

const Free_Demo = React.lazy(
  () => import("../Components/Dashboard/Pages/FreeDemo.jsx"),
);

const Category = React.lazy(
  () => import("../Components/Dashboard/Pages/Category.jsx"),
);

const Items = React.lazy(
  () => import("../Components/Dashboard/Pages/Items.jsx"),
);

const Orders = React.lazy(
  () => import("../Components/Dashboard/Pages/Orders.jsx"),
);

const Enquiry = React.lazy(
  () => import("../Components/Dashboard/Pages/Enquiry.jsx"),
);

const CheckoutPage = React.lazy(
  () => import("../Components/Dashboard/Pages/Checkout.jsx"),
);

const Settings = React.lazy(
  () => import("../Components/Dashboard/Pages/Settings.jsx"),
);

const Template = React.lazy(
  () => import("../Components/Dashboard/Pages/Template.jsx"),
);

const Clients_Orders = React.lazy(
  () => import("../Components/Dashboard/Pages/Clients_Orders.jsx"),
);

const CustomDomainMappingSettings = React.lazy(
  () => import("../Components/Dashboard/Pages/DomainManagement.jsx"),
);

// User and profile
const Users = React.lazy(
  () => import("../Components/Dashboard/Pages/Users.jsx"),
);

const ProfileSetting = React.lazy(
  () => import("../Components/Dashboard/Pages/ProfileSetting.jsx"),
);

// Dynamic theme builder
const Dynamic_Theme_Setting = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Theme_Setting.jsx"),
);

const DynamicNavbar = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicNavbar.jsx"),
);

const DynamicBanner = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicBanner.jsx"),
);

const OfferNavbarBuilder = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicOfferNavbar.jsx"),
);

const DynamicProduct = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/Dynamic_Theme_Setting/Dynamic_Form/DynamicProduct.jsx"),
);

// Subscription
const PlanComponent = React.lazy(
  () => import("../Components/Dashboard/Pages/Plan.jsx"),
);

const SubscriptionPaymentPage = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/PlanSystem/SubscriptionPaymentPage.jsx"),
);

const SubscriptionRenewal = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/SubscriptionPage/SubscriptionRenewal.jsx"),
);

const SubscriptionInstallments = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/SubscriptionPage/SubscriptionInstallments.jsx"),
);

const SubscriptionDetails = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/SubscriptionPage/SubscriptionDetails.jsx"),
);

// Customer support
const ClientSupportHome = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/client/support/ClientSupportHome.jsx"),
);

const RaiseSupportTicket = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/client/support/RaiseSupportTicket.jsx"),
);

const MySupportTickets = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/client/support/MySupportTickets.jsx"),
);

const CustomerSupportTicketDetails = React.lazy(
  () =>
    import("../Components/Dashboard/Pages/client/support/CustomerSupportTicketDetails.jsx"),
);

const DashboardRoutes = ({ plan, shop, user }) => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Protected dashboard layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Client_Dashboard />
            </ProtectedRoute>
          }
        >
          {/* Default dashboard redirect */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* Dashboard */}
          <Route path="dashboard" element={<Dashboard />} />

          {/* Shop management */}
          <Route path="My-Shop" element={<Shop_Content />} />

          <Route path="free-demo" element={<Free_Demo />} />

          {/* Subscription payment */}
          <Route
            path="subscription-payment"
            element={<SubscriptionPaymentPage />}
          />

          <Route
            path="subscription-details"
            element={<SubscriptionDetails />}
          />

          <Route
            path="subscription-renewal"
            element={<SubscriptionRenewal />}
          />

          <Route
            path="subscription-installments"
            element={<SubscriptionInstallments />}
          />

          {/* Pricing */}
          <Route
            path="pricing"
            element={
              <PlanGuard plan={plan}>
                <PlanComponent />
              </PlanGuard>
            }
          />

          {/* Categories */}
          <Route
            path="My-Category"
            element={
              <PlanGuard plan={plan}>
                <Category />
              </PlanGuard>
            }
          />

          {/* Products */}
          <Route
            path="My-Items"
            element={
              <PlanGuard plan={plan}>
                <Items />
              </PlanGuard>
            }
          />
          <Route path="google-analytics" element={<GoogleAnalytics />} />
          {/* Orders */}
          <Route
            path="My-Orders"
            element={
              <PlanGuard plan={plan}>
                <Clients_Orders />
              </PlanGuard>
            }
          />

          {/* Enquiries */}
          <Route
            path="My-Enquiry"
            element={
              <PlanGuard plan={plan}>
                <Enquiry />
              </PlanGuard>
            }
          />

          {/* Checkout */}
          <Route path="checkout" element={<CheckoutPage />} />

          {/* Settings */}
          <Route path="setting" element={<Settings />} />

          <Route path="profile-settings" element={<ProfileSetting />} />

          {/* Template management */}
          <Route
            path="Menu-Template"
            element={
              <PlanGuard plan={plan}>
                <Template />
              </PlanGuard>
            }
          />

          {/* Users */}
          <Route
            path="users"
            element={
              <PlanGuard plan={plan}>
                <Users />
              </PlanGuard>
            }
          />

          {/* Domain management */}
          <Route
            path="Domain"
            element={
              <PlanGuard plan={plan}>
                <CustomDomainMappingSettings />
              </PlanGuard>
            }
          />

          {/* Dynamic theme builder */}
          <Route
            path="dynamic_theme"
            element={
              <PlanGuard plan={plan}>
                <Dynamic_Theme_Setting />
              </PlanGuard>
            }
          >
            <Route path="navbar" element={<DynamicNavbar />} />

            <Route path="offer_navbar" element={<OfferNavbarBuilder />} />

            <Route path="banner" element={<DynamicBanner />} />

            <Route path="product" element={<DynamicProduct />} />
          </Route>

          {/* Customer support */}
          <Route path="support" element={<ClientSupportHome />} />

          <Route path="support/raise-ticket" element={<RaiseSupportTicket />} />

          <Route path="support/tickets" element={<MySupportTickets />} />

          <Route
            path="support/tickets/:id"
            element={<CustomerSupportTicketDetails />}
          />

          {/* Unknown dashboard route */}
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default DashboardRoutes;
