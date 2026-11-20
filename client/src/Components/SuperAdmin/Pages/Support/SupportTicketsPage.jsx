// import React, {
//   useCallback,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import {
//   Search,
//   RefreshCw,
//   Headset,
//   Clock3,
//   CheckCircle2,
//   AlertCircle,
//   MessageSquare,
//   Send,
//   ArrowLeft,
//   UserRound,
//   CalendarDays,
//   X,
//   Building2,
//   Mail,
//   Phone,
//   Tag,
//   Activity,
//   ShieldCheck,
//   RotateCcw,
//   Filter,
//   ChevronRight,
//   Ticket,
//   Loader2,
//   MessageCircle,
// } from "lucide-react";

// import { AppContext } from "../../../../../Context/Global_Context";

// /* -------------------------------------------------------
//    CONSTANTS
// ------------------------------------------------------- */

// const STATUS = [
//   "all",
//   "open",
//   "assigned",
//   "in_progress",
//   "waiting_customer",
//   "resolved",
//   "closed",
// ];

// const PRIORITIES = ["low", "medium", "high", "urgent"];

// const STATUS_LABELS = {
//   open: "Open",
//   assigned: "Assigned",
//   in_progress: "In Progress",
//   waiting_customer: "Waiting Customer",
//   resolved: "Resolved",
//   closed: "Closed",
// };

// const STATUS_STYLES = {
//   open: "bg-blue-50 text-blue-700 ring-blue-100",
//   assigned: "bg-violet-50 text-violet-700 ring-violet-100",
//   in_progress: "bg-amber-50 text-amber-700 ring-amber-100",
//   waiting_customer: "bg-orange-50 text-orange-700 ring-orange-100",
//   resolved: "bg-emerald-50 text-emerald-700 ring-emerald-100",
//   closed: "bg-slate-100 text-slate-600 ring-slate-200",
// };

// const PRIORITY_STYLES = {
//   low: "bg-slate-100 text-slate-600",
//   medium: "bg-blue-50 text-blue-700",
//   high: "bg-orange-50 text-orange-700",
//   urgent: "bg-rose-50 text-rose-700",
// };

// const ACTIVITY_LABELS = {
//   created: "Ticket created",
//   assigned: "Ticket assigned",
//   status_changed: "Status changed",
//   priority_changed: "Priority changed",
//   updated: "Ticket updated",
//   internal_note: "Internal note",
//   customer_reply: "Customer reply",
//   resolved: "Ticket resolved",
//   closed: "Ticket closed",
//   reopened: "Ticket reopened",
//   email_sent: "Email sent",
//   email_failed: "Email failed",
// };

// const ACTIVITY_STYLES = {
//   created: "bg-blue-50 text-blue-700",
//   assigned: "bg-violet-50 text-violet-700",
//   status_changed: "bg-amber-50 text-amber-700",
//   priority_changed: "bg-orange-50 text-orange-700",
//   customer_reply: "bg-emerald-50 text-emerald-700",
//   internal_note: "bg-purple-50 text-purple-700",
//   resolved: "bg-green-50 text-green-700",
//   closed: "bg-slate-100 text-slate-700",
//   reopened: "bg-cyan-50 text-cyan-700",
//   email_sent: "bg-indigo-50 text-indigo-700",
//   email_failed: "bg-rose-50 text-rose-700",
// };

// /* -------------------------------------------------------
//    HELPERS
// ------------------------------------------------------- */

// const formatDate = (date) => {
//   if (!date) return "—";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) return "—";

//   return parsed.toLocaleString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// const formatShortDate = (date) => {
//   if (!date) return "—";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) return "—";

//   return parsed.toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const getInitials = (name = "") => {
//   return (
//     name
//       .trim()
//       .split(/\s+/)
//       .slice(0, 2)
//       .map((part) => part[0])
//       .join("")
//       .toUpperCase() || "CU"
//   );
// };

// const getTicketCustomerName = (ticket) =>
//   ticket?.customer?.name ||
//   ticket?.client?.name ||
//   ticket?.client?.company ||
//   "Store customer";

// const getTicketStoreName = (ticket) =>
//   ticket?.client?.company ||
//   ticket?.shopName ||
//   ticket?.storeName ||
//   "OnlineShop4U customer";

// const getActivityLabel = (activity) =>
//   ACTIVITY_LABELS[activity?.type] ||
//   (activity?.type || "Activity").replace(/_/g, " ");

// const getActivityMessage = (activity) => {
//   if (activity?.message) return activity.message;

//   const metadata = activity?.metadata || {};

//   if (activity?.type === "status_changed") {
//     return `Status changed from ${
//       metadata.oldStatus || "—"
//     } to ${metadata.newStatus || "—"}`;
//   }

//   if (activity?.type === "priority_changed") {
//     return `Priority changed from ${
//       metadata.oldPriority || "—"
//     } to ${metadata.newPriority || "—"}`;
//   }

//   if (activity?.type === "assigned") {
//     return `Ticket assigned to ${metadata.assignedToName || "a support agent"}`;
//   }

//   return getActivityLabel(activity);
// };

// const normalizeTicketList = (response) => {
//   const data = response?.data;

//   if (Array.isArray(data?.tickets)) return data.tickets;
//   if (Array.isArray(data?.data?.tickets)) return data.data.tickets;
//   if (Array.isArray(data?.data)) return data.data;

//   return [];
// };

// const normalizeTicketDetails = (response) => {
//   const data = response?.data;

//   const ticket =
//     data?.ticket ||
//     data?.data?.ticket ||
//     data?.data?.data?.ticket ||
//     data?.data;

//   const activities =
//     data?.activities || data?.data?.activities || ticket?.activities || [];

//   return {
//     ticket: ticket && ticket._id ? ticket : null,
//     activities: Array.isArray(activities) ? activities : [],
//   };
// };

// /* -------------------------------------------------------
//    SMALL COMPONENTS
// ------------------------------------------------------- */

// const Badge = ({ children, className = "" }) => (
//   <span
//     className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${className}`}
//   >
//     {children}
//   </span>
// );

// const StatusBadge = ({ status }) => (
//   <Badge
//     className={
//       STATUS_STYLES[status] || "bg-slate-100 text-slate-600 ring-slate-200"
//     }
//   >
//     {STATUS_LABELS[status] || status || "Unknown"}
//   </Badge>
// );

// const PriorityBadge = ({ priority }) => (
//   <Badge
//     className={`ring-0 ${
//       PRIORITY_STYLES[priority] || "bg-slate-100 text-slate-600"
//     }`}
//   >
//     {priority || "medium"}
//   </Badge>
// );

// const EmptyState = ({ icon: Icon = Ticket, title, description }) => (
//   <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
//     <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
//       <Icon size={25} />
//     </div>

//     <h3 className="mt-4 text-sm font-extrabold text-slate-700">{title}</h3>

//     <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
//       {description}
//     </p>
//   </div>
// );

// /* -------------------------------------------------------
//    MAIN COMPONENT
// ------------------------------------------------------- */

// const SupportTicketsPage = () => {
//   const { backendUrl } = useContext(AppContext);

//   const api = `${backendUrl}/api/super-admin/support/tickets`;

//   /* Ticket data */
//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [activities, setActivities] = useState([]);

//   /* Filters */
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [priorityFilter, setPriorityFilter] = useState("all");
//   const [search, setSearch] = useState("");

//   /* Ticket controls */
//   const [newStatus, setNewStatus] = useState("open");
//   const [newPriority, setNewPriority] = useState("medium");
//   const [reply, setReply] = useState("");

//   /* UI */
//   const [activeTab, setActiveTab] = useState("conversation");
//   const [loading, setLoading] = useState(true);
//   const [detailLoading, setDetailLoading] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [mobileDetail, setMobileDetail] = useState(false);

//   /* -----------------------------------------------------
//      FETCH TICKETS
//   ----------------------------------------------------- */

//   const fetchTickets = useCallback(async () => {
//     if (!backendUrl) return;

//     setLoading(true);

//     try {
//       const response = await axios.get(api, {
//         params: {
//           status: statusFilter === "all" ? undefined : statusFilter,
//           priority: priorityFilter === "all" ? undefined : priorityFilter,
//           search: search.trim() || undefined,
//         },
//         withCredentials: true,
//       });

//       setTickets(normalizeTicketList(response));
//     } catch (error) {
//       console.error("Fetch support tickets:", error);

//       toast.error(
//         error.response?.data?.message || "Unable to load support tickets.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [api, backendUrl, statusFilter, priorityFilter, search]);

//   useEffect(() => {
//     fetchTickets();
//   }, [fetchTickets]);

//   /* -----------------------------------------------------
//      FETCH ONE TICKET + ITS ACTIVITIES
//   ----------------------------------------------------- */

//   const fetchTicketDetails = useCallback(
//     async (ticketId, showLoader = true) => {
//       if (!ticketId) return null;

//       if (showLoader) setDetailLoading(true);

//       try {
//         const response = await axios.get(`${api}/${ticketId}`, {
//           withCredentials: true,
//         });

//         const result = normalizeTicketDetails(response);

//         if (!result.ticket) {
//           throw new Error("Invalid ticket details response.");
//         }

//         setSelectedTicket(result.ticket);
//         setActivities(
//           [...result.activities].sort(
//             (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
//           ),
//         );

//         setNewStatus(result.ticket.status || "open");
//         setNewPriority(result.ticket.priority || "medium");

//         return result;
//       } catch (error) {
//         console.error("Fetch ticket details:", error);

//         toast.error(
//           error.response?.data?.message ||
//             error.message ||
//             "Unable to load ticket details.",
//         );

//         return null;
//       } finally {
//         if (showLoader) setDetailLoading(false);
//       }
//     },
//     [api],
//   );

//   const openTicket = async (ticket) => {
//     if (!ticket?._id) return;

//     setSelectedTicket(ticket);
//     setActivities([]);
//     setReply("");
//     setActiveTab("conversation");
//     setMobileDetail(true);

//     setNewStatus(ticket.status || "open");
//     setNewPriority(ticket.priority || "medium");

//     await fetchTicketDetails(ticket._id);
//   };

//   const refreshSelectedTicket = async () => {
//     if (!selectedTicket?._id) return;

//     await fetchTicketDetails(selectedTicket._id, false);
//     await fetchTickets();
//   };

//   /* -----------------------------------------------------
//      UPDATE TICKET STATUS / PRIORITY
//   ----------------------------------------------------- */

//   const updateTicket = async (updates) => {
//     if (!selectedTicket?._id || actionLoading) return;

//     setActionLoading(true);

//     try {
//       await axios.patch(`${api}/${selectedTicket._id}`, updates, {
//         withCredentials: true,
//       });

//       toast.success("Ticket updated successfully.");

//       await fetchTicketDetails(selectedTicket._id, false);
//       await fetchTickets();
//     } catch (error) {
//       console.error("Update ticket:", error);

//       toast.error(error.response?.data?.message || "Unable to update ticket.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   /* -----------------------------------------------------
//      SEND REPLY TO THE SELECTED TICKET
//   ----------------------------------------------------- */

//   const sendReply = async (event) => {
//     event.preventDefault();

//     const message = reply.trim();
//     const ticketId = selectedTicket?._id;

//     if (!ticketId || !message || actionLoading) return;

//     if (selectedTicket.status === "closed") {
//       toast.error("Reopen this ticket before replying.");
//       return;
//     }

//     setActionLoading(true);

//     try {
//       await axios.post(
//         `${api}/${ticketId}/reply`,
//         { message },
//         { withCredentials: true },
//       );

//       setReply("");

//       toast.success("Reply sent successfully.");

//       // Reload the same ticket only.
//       await fetchTicketDetails(ticketId, false);
//       await fetchTickets();

//       setActiveTab("conversation");
//     } catch (error) {
//       console.error("Send support reply:", error);

//       toast.error(error.response?.data?.message || "Unable to send reply.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   /* -----------------------------------------------------
//      RESOLVE / REOPEN
//   ----------------------------------------------------- */

//   const resolveTicket = async () => {
//     if (!selectedTicket?._id) return;

//     if (!window.confirm(`Resolve ticket ${selectedTicket.caseId || ""}?`)) {
//       return;
//     }

//     await updateTicket({ status: "resolved" });
//   };

//   const reopenTicket = async () => {
//     if (!selectedTicket?._id) return;

//     await updateTicket({ status: "in_progress" });
//   };

//   /* -----------------------------------------------------
//      STATISTICS
//   ----------------------------------------------------- */

//   const stats = useMemo(() => {
//     return {
//       total: tickets.length,

//       open: tickets.filter((ticket) =>
//         ["open", "assigned"].includes(ticket.status),
//       ).length,

//       progress: tickets.filter((ticket) => ticket.status === "in_progress")
//         .length,

//       waiting: tickets.filter((ticket) => ticket.status === "waiting_customer")
//         .length,

//       resolved: tickets.filter((ticket) =>
//         ["resolved", "closed"].includes(ticket.status),
//       ).length,

//       urgent: tickets.filter((ticket) => ticket.priority === "urgent").length,
//     };
//   }, [tickets]);

//   const customerActivities = useMemo(
//     () => activities.filter((activity) => activity.visibility === "customer"),
//     [activities],
//   );

//   const internalActivities = useMemo(
//     () => activities.filter((activity) => activity.visibility !== "customer"),
//     [activities],
//   );

//   /* -----------------------------------------------------
//      CLEAR SELECTION
//   ----------------------------------------------------- */

//   const clearSelection = () => {
//     setSelectedTicket(null);
//     setActivities([]);
//     setReply("");
//     setMobileDetail(false);
//   };

//   /* -----------------------------------------------------
//      STAT CARD DATA
//   ----------------------------------------------------- */

//   const statCards = [
//     {
//       label: "Total Tickets",
//       value: stats.total,
//       icon: Ticket,
//       color: "text-[#63854a]",
//       bg: "bg-[#eff5e9]",
//     },
//     {
//       label: "Open Tickets",
//       value: stats.open,
//       icon: AlertCircle,
//       color: "text-blue-600",
//       bg: "bg-blue-50",
//     },
//     {
//       label: "In Progress",
//       value: stats.progress,
//       icon: Clock3,
//       color: "text-amber-600",
//       bg: "bg-amber-50",
//     },
//     {
//       label: "Resolved",
//       value: stats.resolved,
//       icon: CheckCircle2,
//       color: "text-emerald-600",
//       bg: "bg-emerald-50",
//     },
//   ];

//   /* -----------------------------------------------------
//      RENDER
//   ----------------------------------------------------- */

//   return (
//     <div className="min-h-full w-full min-w-0 bg-[#f7f8f6] p-3 sm:p-5 lg:p-6">
//       {/* ================================================
//           PAGE HEADER
//       ================================================= */}

//       <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-lg shadow-green-900/10">
//             <Headset size={23} />
//           </div>

//           <div className="min-w-0">
//             <div className="flex flex-wrap items-center gap-2">
//               <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
//                 Support Center
//               </h1>

//               <Badge className="bg-green-50 text-green-700 ring-green-100">
//                 SUPER ADMIN
//               </Badge>
//             </div>

//             <p className="mt-1 text-xs text-slate-500">
//               Manage customer tickets, conversations and support activity.
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={refreshSelectedTicket}
//           disabled={loading || detailLoading}
//           className="flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 sm:self-auto"
//         >
//           <RefreshCw
//             size={15}
//             className={loading || detailLoading ? "animate-spin" : ""}
//           />
//           Refresh
//         </button>
//       </div>

//       {/* ================================================
//           STATISTICS
//       ================================================= */}

//       <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
//         {statCards.map((item) => {
//           const Icon = item.icon;

//           return (
//             <div
//               key={item.label}
//               className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:shadow-md"
//             >
//               <div className="flex items-center justify-between gap-2">
//                 <div className="min-w-0">
//                   <p className="text-[11px] font-semibold text-slate-500">
//                     {item.label}
//                   </p>

//                   <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
//                     {item.value}
//                   </p>
//                 </div>

//                 <div
//                   className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
//                 >
//                   <Icon size={19} />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* ================================================
//           WORKSPACE
//       ================================================= */}

//       <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.55fr)]">
//         {/* ==============================================
//             LEFT: TICKET LIST
//         ============================================== */}

//         <section
//           className={`${
//             mobileDetail ? "hidden xl:block" : "block"
//           } min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
//         >
//           {/* List header */}

//           <div className="border-b border-slate-100 p-4">
//             <div className="mb-4 flex items-center justify-between gap-2">
//               <div>
//                 <h2 className="text-sm font-extrabold text-slate-900">
//                   All Support Tickets
//                 </h2>

//                 <p className="mt-1 text-[10px] text-slate-400">
//                   {tickets.length} tickets loaded
//                 </p>
//               </div>

//               <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f5eb] text-[#63854a]">
//                 <MessageSquare size={17} />
//               </div>
//             </div>

//             {/* Search */}

//             <div className="relative">
//               <Search
//                 size={16}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />

//               <input
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search case ID, subject, customer..."
//                 className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none transition placeholder:text-slate-400 focus:border-[#63854a] focus:bg-white"
//               />
//             </div>

//             {/* Status filters */}

//             <div className="mt-4">
//               <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                 <Filter size={12} />
//                 Status
//               </div>

//               <div className="flex gap-2 overflow-x-auto pb-1">
//                 {STATUS.map((status) => (
//                   <button
//                     key={status}
//                     type="button"
//                     onClick={() => setStatusFilter(status)}
//                     className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold transition ${
//                       statusFilter === status
//                         ? "bg-[#63854a] text-white shadow-sm"
//                         : "bg-slate-100 text-slate-500 hover:bg-slate-200"
//                     }`}
//                   >
//                     {status === "all" ? "All" : STATUS_LABELS[status]}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Priority filter */}

//             <div className="mt-3">
//               <select
//                 value={priorityFilter}
//                 onChange={(event) => setPriorityFilter(event.target.value)}
//                 className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-[#63854a]"
//               >
//                 <option value="all">All priorities</option>

//                 {PRIORITIES.map((priority) => (
//                   <option key={priority} value={priority}>
//                     {priority.toUpperCase()} priority
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Ticket list */}

//           <div className="max-h-[720px] min-h-[350px] overflow-y-auto">
//             {loading ? (
//               <div className="space-y-3 p-4">
//                 {[1, 2, 3, 4, 5].map((item) => (
//                   <div
//                     key={item}
//                     className="h-28 animate-pulse rounded-xl bg-slate-100"
//                   />
//                 ))}
//               </div>
//             ) : tickets.length === 0 ? (
//               <EmptyState
//                 icon={Ticket}
//                 title="No tickets found"
//                 description="There are no tickets matching your current filters."
//               />
//             ) : (
//               tickets.map((ticket) => {
//                 const isSelected = selectedTicket?._id === ticket._id;

//                 return (
//                   <button
//                     key={ticket._id}
//                     type="button"
//                     onClick={() => openTicket(ticket)}
//                     className={`block w-full border-b border-slate-100 p-4 text-left transition ${
//                       isSelected ? "bg-[#f1f6ec]" : "hover:bg-slate-50"
//                     }`}
//                   >
//                     <div className="flex items-start justify-between gap-2">
//                       <div className="flex min-w-0 items-center gap-2">
//                         <span className="truncate text-[11px] font-extrabold text-[#63854a]">
//                           {ticket.caseId || "No case ID"}
//                         </span>

//                         {ticket.priority === "urgent" && (
//                           <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500" />
//                         )}
//                       </div>

//                       <StatusBadge status={ticket.status} />
//                     </div>

//                     <p className="mt-3 line-clamp-1 text-sm font-bold text-slate-800">
//                       {ticket.subject || "Support request"}
//                     </p>

//                     <div className="mt-2 flex items-center gap-2">
//                       <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[9px] font-extrabold text-slate-600">
//                         {getInitials(getTicketCustomerName(ticket))}
//                       </div>

//                       <div className="min-w-0">
//                         <p className="truncate text-[11px] font-bold text-slate-700">
//                           {getTicketCustomerName(ticket)}
//                         </p>

//                         <p className="truncate text-[10px] text-slate-400">
//                           {getTicketStoreName(ticket)}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="mt-3 flex items-center justify-between gap-2">
//                       <PriorityBadge priority={ticket.priority} />

//                       <span className="text-[10px] text-slate-400">
//                         {formatShortDate(
//                           ticket.lastActivityAt || ticket.createdAt,
//                         )}
//                       </span>
//                     </div>
//                   </button>
//                 );
//               })
//             )}
//           </div>
//         </section>

//         {/* ==============================================
//             RIGHT: TICKET DETAIL
//         ============================================== */}

//         <section
//           className={`${
//             mobileDetail ? "block" : "hidden xl:block"
//           } min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
//         >
//           {/* No selection */}

//           {!selectedTicket ? (
//             <div className="flex min-h-[550px] flex-col items-center justify-center p-6 text-center">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f5eb] text-[#63854a]">
//                 <Headset size={29} />
//               </div>

//               <h3 className="mt-4 text-base font-extrabold text-slate-800">
//                 Select a support ticket
//               </h3>

//               <p className="mt-2 max-w-xs text-xs leading-6 text-slate-400">
//                 Select a ticket from the left panel to view its conversation,
//                 activity history and manage its status.
//               </p>
//             </div>
//           ) : detailLoading ? (
//             <div className="space-y-4 p-5">
//               <div className="h-8 w-2/3 animate-pulse rounded-lg bg-slate-100" />
//               <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
//               <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
//               <div className="h-32 animate-pulse rounded-xl bg-slate-100" />
//             </div>
//           ) : (
//             <>
//               {/* ======================================
//                   TICKET HEADER
//               ====================================== */}

//               <div className="border-b border-slate-100 p-4 sm:p-5">
//                 <div className="mb-4 flex items-center justify-between gap-3">
//                   <button
//                     type="button"
//                     onClick={() => setMobileDetail(false)}
//                     className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#63854a] xl:hidden"
//                   >
//                     <ArrowLeft size={15} />
//                     Back to tickets
//                   </button>

//                   <div className="flex items-center gap-2">
//                     <span className="rounded-lg bg-[#f0f5eb] px-3 py-1.5 text-[11px] font-extrabold text-[#63854a]">
//                       {selectedTicket.caseId}
//                     </span>

//                     <button
//                       type="button"
//                       onClick={() => fetchTicketDetails(selectedTicket._id)}
//                       className="rounded-lg border border-slate-200 p-2 text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"
//                       title="Refresh ticket"
//                     >
//                       <RefreshCw size={14} />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={clearSelection}
//                       className="rounded-lg border border-slate-200 p-2 text-slate-400 transition hover:bg-slate-50 hover:text-rose-600"
//                       title="Close ticket details"
//                     >
//                       <X size={14} />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
//                   <div className="min-w-0">
//                     <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                       Support request
//                     </p>

//                     <h2 className="mt-1 break-words text-lg font-extrabold text-slate-900 sm:text-xl">
//                       {selectedTicket.subject || "Support request"}
//                     </h2>

//                     <div className="mt-3 flex flex-wrap items-center gap-2">
//                       <StatusBadge status={selectedTicket.status} />
//                       <PriorityBadge priority={selectedTicket.priority} />

//                       <span className="text-[10px] text-slate-400">
//                         Created {formatDate(selectedTicket.createdAt)}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="flex shrink-0 items-center gap-2">
//                     {selectedTicket.status === "resolved" && (
//                       <button
//                         type="button"
//                         disabled={actionLoading}
//                         onClick={reopenTicket}
//                         className="flex h-9 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 text-[11px] font-bold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
//                       >
//                         <RotateCcw size={14} />
//                         Reopen
//                       </button>
//                     )}

//                     {[
//                       "open",
//                       "assigned",
//                       "in_progress",
//                       "waiting_customer",
//                     ].includes(selectedTicket.status) && (
//                       <button
//                         type="button"
//                         disabled={actionLoading}
//                         onClick={resolveTicket}
//                         className="flex h-9 items-center gap-2 rounded-xl bg-emerald-600 px-3 text-[11px] font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
//                       >
//                         <CheckCircle2 size={14} />
//                         Resolve
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* ======================================
//                   CUSTOMER INFORMATION
//               ====================================== */}

//               <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-3">
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
//                     <UserRound size={16} />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                       Customer
//                     </p>

//                     <p className="truncate text-xs font-bold text-slate-700">
//                       {getTicketCustomerName(selectedTicket)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
//                     <Building2 size={16} />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                       Store / Company
//                     </p>

//                     <p className="truncate text-xs font-bold text-slate-700">
//                       {getTicketStoreName(selectedTicket)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
//                     <Tag size={16} />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                       Category
//                     </p>

//                     <p className="truncate text-xs font-bold capitalize text-slate-700">
//                       {(selectedTicket.category || "other").replace(/_/g, " ")}
//                     </p>
//                   </div>
//                 </div>

//                 {selectedTicket.customer?.email && (
//                   <div className="flex min-w-0 items-center gap-3">
//                     <Mail size={15} className="shrink-0 text-slate-400" />
//                     <p className="truncate text-xs text-slate-600">
//                       {selectedTicket.customer.email}
//                     </p>
//                   </div>
//                 )}

//                 {selectedTicket.customer?.phone && (
//                   <div className="flex min-w-0 items-center gap-3">
//                     <Phone size={15} className="shrink-0 text-slate-400" />
//                     <p className="truncate text-xs text-slate-600">
//                       {selectedTicket.customer.phone}
//                     </p>
//                   </div>
//                 )}

//                 <div className="flex min-w-0 items-center gap-3">
//                   <CalendarDays size={15} className="shrink-0 text-slate-400" />
//                   <p className="text-xs text-slate-600">
//                     Last activity:{" "}
//                     {formatDate(
//                       selectedTicket.lastActivityAt || selectedTicket.updatedAt,
//                     )}
//                   </p>
//                 </div>
//               </div>

//               {/* ======================================
//                   STATUS AND PRIORITY MANAGEMENT
//               ====================================== */}

//               <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
//                 <label className="block">
//                   <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                     Ticket status
//                   </span>

//                   <select
//                     value={newStatus}
//                     onChange={(event) => setNewStatus(event.target.value)}
//                     className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#63854a]"
//                   >
//                     {STATUS.filter((status) => status !== "all").map(
//                       (status) => (
//                         <option key={status} value={status}>
//                           {STATUS_LABELS[status]}
//                         </option>
//                       ),
//                     )}
//                   </select>
//                 </label>

//                 <label className="block">
//                   <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                     Priority
//                   </span>

//                   <select
//                     value={newPriority}
//                     onChange={(event) => setNewPriority(event.target.value)}
//                     className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#63854a]"
//                   >
//                     {PRIORITIES.map((priority) => (
//                       <option key={priority} value={priority}>
//                         {priority.toUpperCase()}
//                       </option>
//                     ))}
//                   </select>
//                 </label>

//                 <button
//                   type="button"
//                   disabled={
//                     actionLoading ||
//                     (newStatus === selectedTicket.status &&
//                       newPriority === selectedTicket.priority)
//                   }
//                   onClick={() =>
//                     updateTicket({
//                       status: newStatus,
//                       priority: newPriority,
//                     })
//                   }
//                   className="h-10 rounded-xl bg-[#63854a] px-5 text-xs font-bold text-white transition hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   {actionLoading ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>

//               {/* ======================================
//                   ORIGINAL CUSTOMER QUERY
//               ====================================== */}

//               <div className="border-b border-slate-100 p-4 sm:p-5">
//                 <div className="mb-3 flex items-center gap-2">
//                   <MessageCircle size={15} className="text-[#63854a]" />

//                   <h3 className="text-xs font-extrabold text-slate-800">
//                     Original Customer Query
//                   </h3>
//                 </div>

//                 <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
//                   <p className="whitespace-pre-wrap text-xs leading-6 text-slate-700">
//                     {selectedTicket.description || "No description provided."}
//                   </p>
//                 </div>
//               </div>

//               {/* ======================================
//                   TABS
//               ====================================== */}

//               <div className="border-b border-slate-100 px-4 pt-4 sm:px-5">
//                 <div className="flex gap-5">
//                   <button
//                     type="button"
//                     onClick={() => setActiveTab("conversation")}
//                     className={`relative flex items-center gap-2 pb-3 text-xs font-extrabold transition ${
//                       activeTab === "conversation"
//                         ? "text-[#63854a]"
//                         : "text-slate-400 hover:text-slate-700"
//                     }`}
//                   >
//                     <MessageSquare size={15} />
//                     Conversation
//                     <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px]">
//                       {customerActivities.length}
//                     </span>
//                     {activeTab === "conversation" && (
//                       <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#63854a]" />
//                     )}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => setActiveTab("activity")}
//                     className={`relative flex items-center gap-2 pb-3 text-xs font-extrabold transition ${
//                       activeTab === "activity"
//                         ? "text-[#63854a]"
//                         : "text-slate-400 hover:text-slate-700"
//                     }`}
//                   >
//                     <Activity size={15} />
//                     Activity Timeline
//                     <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px]">
//                       {activities.length}
//                     </span>
//                     {activeTab === "activity" && (
//                       <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#63854a]" />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {/* ======================================
//                   CONVERSATION TAB
//               ====================================== */}

//               {activeTab === "conversation" && (
//                 <div className="p-4 sm:p-5">
//                   <div className="mb-4 flex items-center justify-between gap-2">
//                     <div>
//                       <h3 className="text-sm font-extrabold text-slate-900">
//                         Customer Messages
//                       </h3>

//                       <p className="mt-1 text-[10px] text-slate-400">
//                         Only customer-visible messages appear here.
//                       </p>
//                     </div>

//                     <Badge className="bg-emerald-50 text-emerald-700 ring-emerald-100">
//                       <ShieldCheck size={10} className="mr-1" />
//                       Customer visible
//                     </Badge>
//                   </div>

//                   {/* Message list */}

//                   <div className="mb-5 max-h-[440px] min-h-[150px] space-y-4 overflow-y-auto rounded-xl bg-slate-50/70 p-3 sm:p-4">
//                     {customerActivities.length === 0 ? (
//                       <EmptyState
//                         icon={MessageSquare}
//                         title="No messages yet"
//                         description="The conversation will appear here when the customer or support team sends a message."
//                       />
//                     ) : (
//                       customerActivities.map((activity) => {
//                         const isAdmin =
//                           activity.actorRole === "super-admin" ||
//                           activity.actorRole === "admin";

//                         return (
//                           <div
//                             key={activity._id}
//                             className={`flex ${
//                               isAdmin ? "justify-end" : "justify-start"
//                             }`}
//                           >
//                             <div
//                               className={`max-w-[92%] rounded-2xl p-3 sm:max-w-[82%] ${
//                                 isAdmin
//                                   ? "rounded-br-sm bg-[#63854a] text-white"
//                                   : "rounded-bl-sm border border-slate-200 bg-white text-slate-800 shadow-sm"
//                               }`}
//                             >
//                               <div className="flex flex-wrap items-center justify-between gap-3">
//                                 <div className="flex items-center gap-2">
//                                   <div
//                                     className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-extrabold ${
//                                       isAdmin
//                                         ? "bg-white/20 text-white"
//                                         : "bg-slate-100 text-slate-600"
//                                     }`}
//                                   >
//                                     {getInitials(
//                                       activity.actorName || "Support",
//                                     )}
//                                   </div>

//                                   <p
//                                     className={`text-[10px] font-extrabold ${
//                                       isAdmin ? "text-white" : "text-slate-700"
//                                     }`}
//                                   >
//                                     {activity.actorName || "Support Team"}
//                                   </p>
//                                 </div>

//                                 <span
//                                   className={`text-[9px] ${
//                                     isAdmin ? "text-white/70" : "text-slate-400"
//                                   }`}
//                                 >
//                                   {formatDate(activity.createdAt)}
//                                 </span>
//                               </div>

//                               <p className="mt-3 whitespace-pre-wrap text-xs leading-6">
//                                 {activity.message}
//                               </p>

//                               <p
//                                 className={`mt-2 text-[9px] capitalize ${
//                                   isAdmin ? "text-white/60" : "text-slate-400"
//                                 }`}
//                               >
//                                 {(activity.actorRole || "customer").replace(
//                                   /_/g,
//                                   " ",
//                                 )}
//                               </p>
//                             </div>
//                           </div>
//                         );
//                       })
//                     )}
//                   </div>

//                   {/* Reply form */}

//                   {selectedTicket.status === "closed" ? (
//                     <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
//                       <p className="text-xs font-bold text-slate-600">
//                         This ticket is closed.
//                       </p>

//                       <p className="mt-1 text-[10px] text-slate-400">
//                         Reopen the ticket before sending another reply.
//                       </p>

//                       <button
//                         type="button"
//                         onClick={reopenTicket}
//                         disabled={actionLoading}
//                         className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg bg-[#63854a] px-4 text-xs font-bold text-white disabled:opacity-50"
//                       >
//                         <RotateCcw size={13} />
//                         Reopen Ticket
//                       </button>
//                     </div>
//                   ) : (
//                     <form
//                       onSubmit={sendReply}
//                       className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
//                     >
//                       {selectedTicket.status === "resolved" && (
//                         <div className="mb-3 rounded-lg border border-amber-100 bg-amber-50 p-3">
//                           <p className="text-[10px] font-bold text-amber-800">
//                             This ticket is resolved.
//                           </p>

//                           <p className="mt-1 text-[10px] text-amber-700">
//                             Your CRM reply endpoint should reopen the ticket
//                             when a Super Admin sends a reply.
//                           </p>
//                         </div>
//                       )}

//                       <label className="mb-2 block text-xs font-extrabold text-slate-800">
//                         Write a reply
//                       </label>

//                       <textarea
//                         rows={4}
//                         value={reply}
//                         onChange={(event) => setReply(event.target.value)}
//                         placeholder="Write a clear and helpful response to the customer..."
//                         className="w-full resize-y rounded-md border border-slate-300 bg-slate-50 p-3 text-xs leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#63854a] focus:bg-white"
//                       />

//                       <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//                         <p className="text-[10px] text-slate-400">
//                           This reply will be visible to the customer.
//                         </p>

//                         <button
//                           type="submit"
//                           disabled={actionLoading || !reply.trim()}
//                           className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#63854a] px-5 text-xs font-bold text-white transition hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-50"
//                         >
//                           {actionLoading ? (
//                             <Loader2 size={14} className="animate-spin" />
//                           ) : (
//                             <Send size={14} />
//                           )}

//                           {actionLoading ? "Sending..." : "Send Reply"}
//                         </button>
//                       </div>
//                     </form>
//                   )}
//                 </div>
//               )}

//               {/* ======================================
//                   ACTIVITY TIMELINE TAB
//               ====================================== */}

//               {activeTab === "activity" && (
//                 <div className="p-4 sm:p-5">
//                   <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
//                     <div>
//                       <h3 className="text-sm font-extrabold text-slate-900">
//                         Complete Ticket History
//                       </h3>

//                       <p className="mt-1 text-[10px] text-slate-400">
//                         Customer messages and internal events for this ticket.
//                       </p>
//                     </div>

//                     <div className="flex gap-2">
//                       <Badge className="bg-slate-100 text-slate-600 ring-slate-200">
//                         {activities.length} Total
//                       </Badge>

//                       <Badge className="bg-violet-50 text-violet-700 ring-violet-100">
//                         {internalActivities.length} Internal
//                       </Badge>
//                     </div>
//                   </div>

//                   {activities.length === 0 ? (
//                     <EmptyState
//                       icon={Activity}
//                       title="No activity recorded"
//                       description="Ticket creation, replies, status changes and other events will appear here."
//                     />
//                   ) : (
//                     <div className="relative ml-2 space-y-5 border-l-2 border-slate-100 pl-6">
//                       {activities.map((activity) => {
//                         const isCustomerVisible =
//                           activity.visibility === "customer";

//                         return (
//                           <div key={activity._id} className="relative">
//                             <div
//                               className={`absolute -left-[32px] top-3 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-white shadow-sm ${
//                                 isCustomerVisible
//                                   ? "bg-emerald-500"
//                                   : "bg-violet-500"
//                               }`}
//                             />

//                             <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md sm:p-4">
//                               <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
//                                 <div className="flex min-w-0 flex-wrap items-center gap-2">
//                                   <Badge
//                                     className={`ring-0 ${
//                                       ACTIVITY_STYLES[activity.type] ||
//                                       "bg-slate-100 text-slate-600"
//                                     }`}
//                                   >
//                                     {getActivityLabel(activity)}
//                                   </Badge>

//                                   <Badge
//                                     className={
//                                       isCustomerVisible
//                                         ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
//                                         : "bg-violet-50 text-violet-700 ring-violet-100"
//                                     }
//                                   >
//                                     {isCustomerVisible
//                                       ? "Customer visible"
//                                       : "Internal"}
//                                   </Badge>
//                                 </div>

//                                 <span className="shrink-0 text-[10px] text-slate-400">
//                                   {formatDate(activity.createdAt)}
//                                 </span>
//                               </div>

//                               <div className="mt-3 flex items-center gap-2">
//                                 <div
//                                   className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold ${
//                                     isCustomerVisible
//                                       ? "bg-emerald-50 text-emerald-700"
//                                       : "bg-violet-50 text-violet-700"
//                                   }`}
//                                 >
//                                   {getInitials(activity.actorName || "System")}
//                                 </div>

//                                 <div className="min-w-0">
//                                   <p className="truncate text-xs font-extrabold text-slate-800">
//                                     {activity.actorName || "System"}
//                                   </p>

//                                   <p className="text-[10px] capitalize text-slate-400">
//                                     {(activity.actorRole || "system").replace(
//                                       /_/g,
//                                       " ",
//                                     )}
//                                   </p>
//                                 </div>
//                               </div>

//                               <p className="mt-3 whitespace-pre-wrap text-xs leading-6 text-slate-600">
//                                 {getActivityMessage(activity)}
//                               </p>

//                               {activity.metadata &&
//                                 Object.keys(activity.metadata).length > 0 && (
//                                   <details className="mt-3 rounded-lg bg-slate-50 p-3">
//                                     <summary className="cursor-pointer text-[10px] font-bold text-slate-500">
//                                       View event details
//                                     </summary>

//                                     <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words text-[10px] leading-5 text-slate-500">
//                                       {JSON.stringify(
//                                         activity.metadata,
//                                         null,
//                                         2,
//                                       )}
//                                     </pre>
//                                   </details>
//                                 )}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default SupportTicketsPage;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Filter,
  Headset,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Tag,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import { AppContext } from "../../../../../Context/Global_Context";

const STATUSES = [
  ["open", "Open"],
  ["assigned", "Assigned"],
  ["in_progress", "In progress"],
  ["waiting_customer", "Waiting customer"],
  ["resolved", "Resolved"],
  ["closed", "Closed"],
];
const PRIORITIES = ["low", "medium", "high", "urgent"];
const STATUS_STYLE = {
  open: "bg-sky-50 text-sky-700 ring-sky-200",
  assigned: "bg-violet-50 text-violet-700 ring-violet-200",
  in_progress: "bg-amber-50 text-amber-800 ring-amber-200",
  waiting_customer: "bg-orange-50 text-orange-700 ring-orange-200",
  resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  closed: "bg-slate-100 text-slate-600 ring-slate-200",
};
const PRIORITY_STYLE = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-rose-50 text-rose-700",
};
const cx = (...v) => v.filter(Boolean).join(" ");
const dateText = (value, dateOnly = false) => {
  if (!value || Number.isNaN(new Date(value).getTime())) return "—";
  return new Date(value).toLocaleString(
    "en-IN",
    dateOnly
      ? { day: "2-digit", month: "short", year: "numeric" }
      : {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        },
  );
};
const initials = (value = "") =>
  String(value)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => x[0] || "")
    .join("")
    .toUpperCase() || "CU";
const customerName = (t) =>
  t?.customer?.name ||
  t?.client?.name ||
  t?.client?.company ||
  "Store customer";
const storeName = (t) =>
  t?.client?.company || t?.shopName || t?.storeName || "OnlineShop4U customer";
const statusLabel = (s) =>
  STATUSES.find((x) => x[0] === s)?.[1] ||
  String(s || "Unknown").replaceAll("_", " ");
const isMessage = (a) =>
  a?.type === "customer_reply" ||
  (a?.visibility === "customer" &&
    ["reply", "admin_reply", "support_reply"].includes(a?.type));
const customerVisible = (a) =>
  a?.visibility === "customer" ||
  a?.type === "customer_reply" ||
  a?.type === "created";
const normalizeList = (r) => {
  const d = r?.data;
  if (Array.isArray(d?.tickets)) return d.tickets;
  if (Array.isArray(d?.data?.tickets)) return d.data.tickets;
  if (Array.isArray(d?.data)) return d.data;
  return [];
};
const normalizeDetails = (r) => {
  const d = r?.data;
  const ticket =
    d?.ticket || d?.data?.ticket || d?.data?.data?.ticket || d?.data;
  const activities =
    d?.activities ||
    d?.data?.activities ||
    d?.data?.data?.activities ||
    ticket?.activities ||
    [];
  return {
    ticket: ticket?._id ? ticket : null,
    activities: Array.isArray(activities) ? activities : [],
  };
};
const activityText = (a) => {
  if (a?.message) return a.message;
  const m = a?.metadata || {};
  if (a?.type === "status_changed")
    return `Status changed from ${m.oldStatus || "—"} to ${m.newStatus || "—"}`;
  if (a?.type === "priority_changed")
    return `Priority changed from ${m.oldPriority || "—"} to ${m.newPriority || "—"}`;
  if (a?.type === "assigned")
    return `Ticket assigned to ${m.assignedToName || "a support agent"}`;
  return String(a?.type || "Ticket activity").replaceAll("_", " ");
};

function Pill({ children, className = "" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset",
        className,
      )}
    >
      {children}
    </span>
  );
}
function StatusPill({ status }) {
  return (
    <Pill
      className={
        STATUS_STYLE[status] || "bg-slate-100 text-slate-600 ring-slate-200"
      }
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabel(status)}
    </Pill>
  );
}
function PriorityPill({ priority }) {
  return (
    <span
      className={cx(
        "rounded-lg px-2.5 py-1 text-[10px] font-bold capitalize",
        PRIORITY_STYLE[priority] || PRIORITY_STYLE.medium,
      )}
    >
      {priority || "medium"}
    </span>
  );
}
function Empty({ icon: Icon = Ticket, title, description }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <Icon size={24} />
      </div>
      <h3 className="mt-4 text-sm font-extrabold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}
function Metric({ label, value, icon: Icon, tone, note }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-black text-slate-900">{value}</p>
          <p className="mt-1 text-[10px] text-slate-400">{note}</p>
        </div>
        <div
          className={cx(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            tone,
          )}
        >
          <Icon size={18} />
        </div>
      </div>
    </div>
  );
}
const inputClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#63854a] focus:ring-4 focus:ring-[#63854a]/10";

export default function SupportTicketsPage() {
  const { backendUrl } = useContext(AppContext);
  const api = `${backendUrl}/api/super-admin/support/tickets`;
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [status, setStatus] = useState("open");
  const [priority, setPriority] = useState("medium");
  const [reply, setReply] = useState("");
  const [tab, setTab] = useState("conversation");
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [mobileDetail, setMobileDetail] = useState(false);

  const fetchTickets = useCallback(async () => {
    if (!backendUrl) return;
    setLoading(true);
    try {
      const r = await axios.get(api, {
        params: {
          status: statusFilter === "all" ? undefined : statusFilter,
          priority: priorityFilter === "all" ? undefined : priorityFilter,
          search: search.trim() || undefined,
        },
        withCredentials: true,
      });
      setTickets(normalizeList(r));
    } catch (e) {
      console.error("Fetch support tickets:", e);
      toast.error(
        e.response?.data?.message || "Unable to load support tickets.",
      );
    } finally {
      setLoading(false);
    }
  }, [api, backendUrl, statusFilter, priorityFilter, search]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const fetchDetails = useCallback(
    async (id, showLoader = true) => {
      if (!id) return null;
      if (showLoader) setDetailLoading(true);
      try {
        const r = await axios.get(`${api}/${id}`, { withCredentials: true });
        const result = normalizeDetails(r);
        if (!result.ticket) throw new Error("Invalid ticket details response.");
        setSelected(result.ticket);
        setActivities(
          [...result.activities].sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
          ),
        );
        setStatus(result.ticket.status || "open");
        setPriority(result.ticket.priority || "medium");
        return result;
      } catch (e) {
        console.error("Fetch ticket details:", e);
        toast.error(
          e.response?.data?.message ||
            e.message ||
            "Unable to load ticket details.",
        );
        return null;
      } finally {
        if (showLoader) setDetailLoading(false);
      }
    },
    [api],
  );

  const openTicket = async (ticket) => {
    if (!ticket?._id) return;
    setSelected(ticket);
    setActivities([]);
    setReply("");
    setTab("conversation");
    setMobileDetail(true);
    setStatus(ticket.status || "open");
    setPriority(ticket.priority || "medium");
    await fetchDetails(ticket._id);
  };
  const refresh = async () => {
    await fetchTickets();
    if (selected?._id) await fetchDetails(selected._id, false);
  };
  const updateTicket = async (updates) => {
    if (!selected?._id || busy) return;
    setBusy(true);
    try {
      await axios.patch(`${api}/${selected._id}`, updates, {
        withCredentials: true,
      });
      toast.success("Ticket updated.");
      await fetchDetails(selected._id, false);
      await fetchTickets();
    } catch (e) {
      console.error("Update ticket:", e);
      toast.error(e.response?.data?.message || "Unable to update ticket.");
    } finally {
      setBusy(false);
    }
  };
  const sendReply = async (e) => {
    e.preventDefault();
    const message = reply.trim();
    if (!selected?._id || !message || busy) return;
    if (selected.status === "closed")
      return toast.error("Reopen this ticket before replying.");
    setBusy(true);
    try {
      await axios.post(
        `${api}/${selected._id}/reply`,
        { message },
        { withCredentials: true },
      );
      setReply("");
      toast.success("Reply sent to customer.");
      await fetchDetails(selected._id, false);
      await fetchTickets();
      setTab("conversation");
    } catch (err) {
      console.error("Send support reply:", err);
      toast.error(err.response?.data?.message || "Unable to send reply.");
    } finally {
      setBusy(false);
    }
  };
  const clearSelection = () => {
    setSelected(null);
    setActivities([]);
    setReply("");
    setMobileDetail(false);
  };

  const messages = useMemo(() => activities.filter(isMessage), [activities]);
  const events = useMemo(
    () => activities.filter((a) => !isMessage(a)),
    [activities],
  );
  const stats = useMemo(
    () => ({
      total: tickets.length,
      open: tickets.filter((t) => ["open", "assigned"].includes(t.status))
        .length,
      progress: tickets.filter((t) => t.status === "in_progress").length,
      resolved: tickets.filter((t) => ["resolved", "closed"].includes(t.status))
        .length,
      waiting: tickets.filter((t) => t.status === "waiting_customer").length,
      urgent: tickets.filter((t) => t.priority === "urgent").length,
    }),
    [tickets],
  );

  return (
    <main className="min-h-full w-full min-w-0 bg-[#f6f8f5] p-3 sm:p-5 xl:p-6">
      <div className="mx-auto max-w-[1800px] space-y-5">
        <header className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-lg shadow-[#63854a]/20">
              <Headset size={22} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-slate-900 sm:text-xl">
                  Support tickets
                </h1>
                <Pill className="bg-[#eff5e9] text-[#55763d] ring-[#dce9d1]">
                  SUPER ADMIN
                </Pill>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Manage customer requests, replies and ticket progress.
              </p>
            </div>
          </div>
          <button
            onClick={refresh}
            disabled={loading || detailLoading}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 hover:border-[#63854a] hover:bg-[#f7faf4] disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={cx((loading || detailLoading) && "animate-spin")}
            />
            Refresh data
          </button>
        </header>

        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Metric
            label="Total tickets"
            value={stats.total}
            icon={Ticket}
            tone="bg-[#eff5e9] text-[#63854a]"
            note="Matching current filters"
          />
          <Metric
            label="Open / assigned"
            value={stats.open}
            icon={AlertCircle}
            tone="bg-sky-50 text-sky-600"
            note="Needs attention"
          />
          <Metric
            label="In progress"
            value={stats.progress}
            icon={Clock3}
            tone="bg-amber-50 text-amber-600"
            note={`${stats.waiting} waiting on customer`}
          />
          <Metric
            label="Resolved / closed"
            value={stats.resolved}
            icon={CheckCircle2}
            tone="bg-emerald-50 text-emerald-600"
            note={`${stats.urgent} urgent ticket(s)`}
          />
        </section>

        <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(300px,.82fr)_minmax(0,1.65fr)]">
          {/* Ticket inbox */}
          <aside
            className={cx(
              "min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
              mobileDetail ? "hidden xl:block" : "block",
            )}
          >
            <div className="border-b border-slate-100 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Inbox
                  </h2>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {tickets.length} ticket(s) found
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff5e9] text-[#63854a]">
                  <MessageSquare size={17} />
                </div>
              </div>
              <div className="relative mt-4">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search case, subject or customer..."
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-9 text-xs outline-none focus:border-[#63854a] focus:bg-white focus:ring-4 focus:ring-[#63854a]/10"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  <Filter size={12} />
                  Status
                </p>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  <button
                    onClick={() => setStatusFilter("all")}
                    className={cx(
                      "shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold",
                      statusFilter === "all"
                        ? "bg-[#63854a] text-white"
                        : "bg-slate-100 text-slate-500",
                    )}
                  >
                    All
                  </button>
                  {STATUSES.map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => setStatusFilter(value)}
                      className={cx(
                        "shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold",
                        statusFilter === value
                          ? "bg-[#63854a] text-white"
                          : "bg-slate-100 text-slate-500",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <label className="mt-3 block">
                <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  Priority
                </span>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className={inputClass}
                >
                  <option value="all">All priorities</option>
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p.toUpperCase()}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="max-h-[min(72vh,850px)] min-h-[320px] overflow-y-auto">
              {loading ? (
                <div className="space-y-3 p-4">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      className="h-28 animate-pulse rounded-xl bg-slate-100"
                    />
                  ))}
                </div>
              ) : tickets.length === 0 ? (
                <Empty
                  title="No tickets found"
                  description="Try changing your search or filters."
                />
              ) : (
                tickets.map((ticket) => (
                  <button
                    key={ticket._id}
                    onClick={() => openTicket(ticket)}
                    className={cx(
                      "block w-full border-b border-slate-100 p-4 text-left transition hover:bg-slate-50",
                      selected?._id === ticket._id &&
                        "bg-[#f2f7ed] shadow-[inset_3px_0_0_#63854a]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[10px] font-extrabold tracking-wide text-[#63854a]">
                        {ticket.caseId || "NO CASE ID"}
                      </span>
                      <StatusPill status={ticket.status} />
                    </div>
                    <p className="mt-3 line-clamp-1 text-sm font-extrabold text-slate-800">
                      {ticket.subject || "Support request"}
                    </p>
                    <div className="mt-2 flex min-w-0 items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[10px] font-black text-slate-600">
                        {initials(customerName(ticket))}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-bold text-slate-700">
                          {customerName(ticket)}
                        </span>
                        <span className="block truncate text-[10px] text-slate-400">
                          {storeName(ticket)}
                        </span>
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <PriorityPill priority={ticket.priority} />
                      <span className="text-[10px] text-slate-400">
                        {dateText(
                          ticket.lastActivityAt || ticket.createdAt,
                          true,
                        )}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </aside>

          {/* Ticket detail */}
          <section
            className={cx(
              "min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
              mobileDetail ? "block" : "hidden xl:block",
            )}
          >
            {!selected ? (
              <Empty
                icon={Headset}
                title="Select a support ticket"
                description="Choose a request from the inbox to review its conversation and manage its status."
              />
            ) : detailLoading ? (
              <div className="space-y-4 p-5">
                <div className="h-8 w-2/3 animate-pulse rounded bg-slate-100" />
                <div className="h-24 animate-pulse rounded bg-slate-100" />
                <div className="h-64 animate-pulse rounded bg-slate-100" />
              </div>
            ) : (
              <>
                <div className="border-b border-slate-100 p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setMobileDetail(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 xl:hidden"
                    >
                      <ArrowLeft size={15} />
                      All tickets
                    </button>
                    <div className="ml-auto flex items-center gap-2">
                      <Pill className="bg-[#eff5e9] text-[#55763d] ring-[#dce9d1]">
                        {selected.caseId || "Support case"}
                      </Pill>
                      <button
                        onClick={() => fetchDetails(selected._id)}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                        title="Refresh"
                      >
                        <RefreshCw size={14} />
                      </button>
                      <button
                        onClick={clearSelection}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                        title="Clear"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-slate-400">
                        Customer support request
                      </p>
                      <h2 className="mt-1 break-words text-lg font-black text-slate-900 sm:text-xl">
                        {selected.subject || "Support request"}
                      </h2>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <StatusPill status={selected.status} />
                        <PriorityPill priority={selected.priority} />
                        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                          <CalendarDays size={12} />
                          {dateText(selected.createdAt)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selected.status === "resolved" && (
                        <button
                          disabled={busy}
                          onClick={() =>
                            updateTicket({ status: "in_progress" })
                          }
                          className="inline-flex h-9 items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 text-[11px] font-bold text-sky-700 disabled:opacity-50"
                        >
                          <RotateCcw size={13} />
                          Reopen
                        </button>
                      )}
                      {[
                        "open",
                        "assigned",
                        "in_progress",
                        "waiting_customer",
                      ].includes(selected.status) && (
                        <button
                          disabled={busy}
                          onClick={() => {
                            if (
                              window.confirm(
                                `Resolve ticket ${selected.caseId || ""}?`,
                              )
                            )
                              updateTicket({ status: "resolved" });
                          }}
                          className="inline-flex h-9 items-center gap-2 rounded-xl bg-emerald-600 px-3 text-[11px] font-bold text-white disabled:opacity-50"
                        >
                          <Check size={14} />
                          Resolve ticket
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2 2xl:grid-cols-3">
                  <Info
                    icon={UserRound}
                    label="Customer"
                    value={customerName(selected)}
                  />
                  <Info
                    icon={Building2}
                    label="Store / company"
                    value={storeName(selected)}
                  />
                  <Info
                    icon={Tag}
                    label="Category"
                    value={(selected.category || "other").replaceAll("_", " ")}
                  />
                  {selected.customer?.email && (
                    <Info
                      icon={Mail}
                      label="Email"
                      value={selected.customer.email}
                    />
                  )}
                  {selected.customer?.phone && (
                    <Info
                      icon={Phone}
                      label="Phone"
                      value={selected.customer.phone}
                    />
                  )}
                  <Info
                    icon={Clock3}
                    label="Last activity"
                    value={dateText(
                      selected.lastActivityAt || selected.updatedAt,
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                  <label>
                    <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      Ticket status
                    </span>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className={inputClass}
                    >
                      {STATUSES.map(([v, l]) => (
                        <option key={v} value={v}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      Priority
                    </span>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className={inputClass}
                    >
                      {PRIORITIES.map((p) => (
                        <option key={p} value={p}>
                          {p.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    disabled={
                      busy ||
                      (status === selected.status &&
                        priority === selected.priority)
                    }
                    onClick={() => updateTicket({ status, priority })}
                    className="h-10 rounded-xl bg-[#63854a] px-5 text-xs font-extrabold text-white hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {busy ? "Saving..." : "Save changes"}
                  </button>
                </div>

                <div className="border-b border-slate-100 p-4 sm:p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <MessageCircle size={15} className="text-[#63854a]" />
                    <h3 className="text-xs font-extrabold text-slate-800">
                      Original customer request
                    </h3>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="whitespace-pre-wrap break-words text-xs leading-6 text-slate-700">
                      {selected.description || "No description provided."}
                    </p>
                  </div>
                  {selected.resolution?.summary && (
                    <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                      <p className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
                        <CheckCircle2 size={15} />
                        Resolution summary
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-emerald-800">
                        {selected.resolution.summary}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-5 border-b border-slate-100 px-4 pt-4 sm:px-5">
                  <Tab
                    active={tab === "conversation"}
                    onClick={() => setTab("conversation")}
                    icon={MessageSquare}
                    label="Conversation"
                    count={messages.length}
                  />
                  <Tab
                    active={tab === "activity"}
                    onClick={() => setTab("activity")}
                    icon={Activity}
                    label="Activity timeline"
                    count={activities.length}
                  />
                </div>

                {tab === "conversation" && (
                  <div className="p-4 sm:p-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">
                          Customer conversation
                        </h3>
                        <p className="mt-1 text-[10px] text-slate-500">
                          Messages from the customer and OnlineShop4U support.
                        </p>
                      </div>
                      <Pill className="bg-emerald-50 text-emerald-700 ring-emerald-200">
                        <ShieldCheck size={10} className="mr-1" />
                        Customer visible
                      </Pill>
                    </div>
                    <div className="max-h-[480px] min-h-[190px] space-y-4 overflow-y-auto rounded-2xl border border-slate-100 bg-[#f8faf7] p-3 sm:p-5">
                      {messages.length === 0 ? (
                        <Empty
                          icon={MessageSquare}
                          title="No replies yet"
                          description="Replies will appear here after the customer or support team sends a message."
                        />
                      ) : (
                        messages.map((a) => {
                          const admin = [
                            "super-admin",
                            "admin",
                            "support",
                            "customer",
                          ].includes(String(a.actorRole || "").toLowerCase());
                          return (
                            <div
                              key={a._id}
                              className={cx(
                                "flex w-full",
                                admin ? "justify-end" : "justify-start",
                              )}
                            >
                              <article
                                className={cx(
                                  "max-w-[94%] rounded-2xl p-3 shadow-sm sm:max-w-[82%]",
                                  admin
                                    ? "rounded-br-sm bg-[#63854a] text-white"
                                    : "rounded-bl-sm border border-slate-200 bg-white text-slate-800",
                                )}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={cx(
                                        "flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-black",
                                        admin
                                          ? "bg-white/20 text-white"
                                          : "bg-slate-100 text-slate-600",
                                      )}
                                    >
                                      {initials(
                                        a.actorName ||
                                          (admin ? "Support" : "Customer"),
                                      )}
                                    </span>
                                    <span
                                      className={cx(
                                        "text-[10px] font-extrabold",
                                        admin ? "text-white" : "text-slate-800",
                                      )}
                                    >
                                      {a.actorName ||
                                        (admin
                                          ? "OnlineShop4U Support"
                                          : "Customer")}
                                    </span>
                                  </div>
                                  <time
                                    className={cx(
                                      "text-[9px]",
                                      admin
                                        ? "text-white/70"
                                        : "text-slate-400",
                                    )}
                                  >
                                    {dateText(a.createdAt)}
                                  </time>
                                </div>
                                <p className="mt-3 whitespace-pre-wrap break-words text-xs leading-6">
                                  {a.message}
                                </p>
                                <p
                                  className={cx(
                                    "mt-2 text-[9px] capitalize",
                                    admin ? "text-white/60" : "text-slate-400",
                                  )}
                                >
                                  {String(a.actorRole || "customer").replaceAll(
                                    "_",
                                    " ",
                                  )}
                                </p>
                              </article>
                            </div>
                          );
                        })
                      )}
                    </div>
                    {selected.status === "closed" ? (
                      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                        <ShieldCheck
                          className="mx-auto text-slate-400"
                          size={20}
                        />
                        <p className="mt-2 text-xs font-extrabold text-slate-700">
                          This ticket is closed
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500">
                          Reopen it before sending another reply.
                        </p>
                        <button
                          onClick={() =>
                            updateTicket({ status: "in_progress" })
                          }
                          disabled={busy}
                          className="mt-3 inline-flex h-9 items-center gap-2 rounded-xl bg-[#63854a] px-4 text-xs font-bold text-white disabled:opacity-50"
                        >
                          <RotateCcw size={13} />
                          Reopen ticket
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={sendReply}
                        className="mt-4 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <label
                            htmlFor="admin-reply"
                            className="text-xs font-extrabold text-slate-800"
                          >
                            Write a reply
                          </label>
                          <span className="text-[10px] text-slate-400">
                            {reply.length}/5000
                          </span>
                        </div>
                        <textarea
                          id="admin-reply"
                          rows={4}
                          maxLength={5000}
                          value={reply}
                          onChange={(e) => setReply(e.target.value)}
                          placeholder="Write a clear and helpful response..."
                          className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-6 text-slate-700 outline-none focus:border-[#63854a] focus:bg-white focus:ring-4 focus:ring-[#63854a]/10"
                        />
                        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <p className="flex items-center gap-1.5 text-[10px] text-slate-500">
                            <ShieldCheck
                              size={13}
                              className="text-emerald-600"
                            />
                            Visible to the customer
                          </p>
                          <button
                            type="submit"
                            disabled={busy || !reply.trim()}
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#63854a] px-5 text-xs font-extrabold text-white hover:bg-[#4f6e3b] disabled:opacity-50"
                          >
                            <Send size={14} />
                            {busy ? "Sending..." : "Send reply"}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {tab === "activity" && (
                  <div className="p-4 sm:p-5">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">
                          Ticket activity
                        </h3>
                        <p className="mt-1 text-[10px] text-slate-500">
                          Full audit trail, including internal events.
                        </p>
                      </div>
                      <Pill className="bg-slate-100 text-slate-600 ring-slate-200">
                        {activities.length} events
                      </Pill>
                    </div>
                    {activities.length === 0 ? (
                      <Empty
                        icon={Activity}
                        title="No activity recorded"
                        description="Ticket events will appear here."
                      />
                    ) : (
                      <div className="relative ml-2 space-y-4 border-l-2 border-slate-100 pl-6">
                        {activities.map((a) => {
                          const pub = customerVisible(a);
                          return (
                            <article key={a._id} className="relative">
                              <span
                                className={cx(
                                  "absolute -left-[32px] top-3 h-3.5 w-3.5 rounded-full border-[3px] border-white",
                                  pub ? "bg-emerald-500" : "bg-violet-500",
                                )}
                              />
                              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
                                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <Pill
                                      className={
                                        pub
                                          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                                          : "bg-violet-50 text-violet-700 ring-violet-200"
                                      }
                                    >
                                      {String(a.type || "Activity").replaceAll(
                                        "_",
                                        " ",
                                      )}
                                    </Pill>
                                    <Pill
                                      className={
                                        pub
                                          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                                          : "bg-violet-50 text-violet-700 ring-violet-200"
                                      }
                                    >
                                      {pub ? "Customer visible" : "Internal"}
                                    </Pill>
                                  </div>
                                  <time className="text-[10px] text-slate-400">
                                    {dateText(a.createdAt)}
                                  </time>
                                </div>
                                <div className="mt-3 flex items-center gap-2">
                                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-[10px] font-black text-slate-600">
                                    {initials(a.actorName || "System")}
                                  </span>
                                  <div>
                                    <p className="text-xs font-extrabold text-slate-800">
                                      {a.actorName || "System"}
                                    </p>
                                    <p className="text-[10px] capitalize text-slate-400">
                                      {String(
                                        a.actorRole || "system",
                                      ).replaceAll("_", " ")}
                                    </p>
                                  </div>
                                </div>
                                <p className="mt-3 whitespace-pre-wrap break-words text-xs leading-6 text-slate-600">
                                  {activityText(a)}
                                </p>
                                {a.metadata &&
                                  Object.keys(a.metadata).length > 0 && (
                                    <details className="mt-3 rounded-lg bg-slate-50 p-3">
                                      <summary className="cursor-pointer text-[10px] font-bold text-slate-500">
                                        View event metadata
                                      </summary>
                                      <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words text-[10px] leading-5 text-slate-500">
                                        {JSON.stringify(a.metadata, null, 2)}
                                      </pre>
                                    </details>
                                  )}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
        <Icon size={15} />
      </span>
      <div className="min-w-0">
        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="truncate text-xs font-extrabold capitalize text-slate-700">
          {value}
        </p>
      </div>
    </div>
  );
}
function Tab({ active, onClick, icon: Icon, label, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "relative inline-flex items-center gap-2 pb-3 text-xs font-extrabold",
        active ? "text-[#63854a]" : "text-slate-400 hover:text-slate-700",
      )}
    >
      <Icon size={15} />
      {label}
      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px]">
        {count}
      </span>
      {active && (
        <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#63854a]" />
      )}
    </button>
  );
}
