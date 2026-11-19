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
// } from "lucide-react";
// import { AppContext } from "../../../../../Context/Global_Context";

// const STATUS = [
//   "all",
//   "open",
//   "assigned",
//   "in_progress",
//   "waiting_customer",
//   "resolved",
//   "closed",
// ];

// const statusLabels = {
//   open: "Open",
//   assigned: "Assigned",
//   in_progress: "In Progress",
//   waiting_customer: "Waiting Customer",
//   resolved: "Resolved",
//   closed: "Closed",
// };

// const statusStyle = {
//   open: "bg-blue-50 text-blue-700",
//   assigned: "bg-violet-50 text-violet-700",
//   in_progress: "bg-amber-50 text-amber-700",
//   waiting_customer: "bg-orange-50 text-orange-700",
//   resolved: "bg-emerald-50 text-emerald-700",
//   closed: "bg-slate-100 text-slate-600",
// };

// const priorityStyle = {
//   low: "bg-slate-100 text-slate-600",
//   medium: "bg-blue-50 text-blue-700",
//   high: "bg-orange-50 text-orange-700",
//   urgent: "bg-rose-50 text-rose-700",
// };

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

// const Badge = ({ value, styles, labels }) => (
//   <span
//     className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${styles?.[value] || "bg-slate-100 text-slate-600"}`}
//   >
//     {labels?.[value] || value || "—"}
//   </span>
// );

// const SupportTicketsPage = () => {
//   const { backendUrl } = useContext(AppContext);

//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [activities, setActivities] = useState([]);
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [search, setSearch] = useState("");
//   const [reply, setReply] = useState("");
//   const [newStatus, setNewStatus] = useState("");
//   const [newPriority, setNewPriority] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [detailLoading, setDetailLoading] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [mobileDetail, setMobileDetail] = useState(false);

//   const api = `${backendUrl}/api/super-admin/support/tickets`;

//   const fetchTickets = useCallback(async () => {
//     if (!backendUrl) return;

//     setLoading(true);
//     try {
//       const response = await axios.get(api, {
//         params: {
//           status: statusFilter === "all" ? undefined : statusFilter,
//           search: search.trim() || undefined,
//         },
//         withCredentials: true,
//       });

//       const list = response.data?.tickets || response.data?.data?.tickets || [];
//       setTickets(Array.isArray(list) ? list : []);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Unable to load support tickets.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [api, backendUrl, statusFilter, search]);

//   useEffect(() => {
//     fetchTickets();
//   }, [fetchTickets]);

//   const openTicket = async (ticket) => {
//     setSelectedTicket(ticket);
//     setNewStatus(ticket.status || "open");
//     setNewPriority(ticket.priority || "medium");
//     setMobileDetail(true);
//     setDetailLoading(true);

//     try {
//       const response = await axios.get(`${api}/${ticket._id}`, {
//         withCredentials: true,
//       });

//       const data =
//         response.data?.ticket ||
//         response.data?.data?.ticket ||
//         response.data?.data ||
//         {};
//       setSelectedTicket(data);
//       setActivities(data.activities || response.data?.activities || []);
//       setNewStatus(data.status || "open");
//       setNewPriority(data.priority || "medium");
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Unable to load ticket details.",
//       );
//     } finally {
//       setDetailLoading(false);
//     }
//   };

//   const updateTicket = async (updates) => {
//     if (!selectedTicket?._id) return;

//     setActionLoading(true);
//     try {
//       const response = await axios.patch(
//         `${api}/${selectedTicket._id}`,
//         updates,
//         { withCredentials: true },
//       );

//       const updated =
//         response.data?.ticket ||
//         response.data?.data?.ticket ||
//         response.data?.data;

//       if (updated) {
//         setSelectedTicket((previous) => ({ ...previous, ...updated }));
//       }

//       toast.success("Ticket updated successfully.");
//       await fetchTickets();
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Unable to update ticket.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const sendReply = async (event) => {
//     event.preventDefault();

//     if (!reply.trim() || !selectedTicket?._id) return;

//     setActionLoading(true);
//     try {
//       const response = await axios.post(
//         `${api}/${selectedTicket._id}/reply`,
//         { message: reply.trim() },
//         { withCredentials: true },
//       );

//       const activity = response.data?.activity || response.data?.data?.activity;

//       if (activity) {
//         setActivities((previous) => [...previous, activity]);
//       }

//       setReply("");
//       toast.success("Reply sent successfully.");

//       await openTicket(selectedTicket);
//       await fetchTickets();
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Unable to send reply.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const stats = useMemo(
//     () => ({
//       total: tickets.length,
//       open: tickets.filter((item) => ["open", "assigned"].includes(item.status))
//         .length,
//       progress: tickets.filter((item) => item.status === "in_progress").length,
//       resolved: tickets.filter((item) =>
//         ["resolved", "closed"].includes(item.status),
//       ).length,
//     }),
//     [tickets],
//   );

//   const closeTicketDetail = () => {
//     setMobileDetail(false);
//   };

//   return (
//     <div className="min-h-full w-full min-w-0 bg-[#f7f8f6] p-3 sm:p-5 lg:p-6">
//       {/* Header */}
//       <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//         <div className="flex items-center gap-3">
//           <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-lg shadow-green-900/10">
//             <Headset size={23} />
//           </div>
//           <div>
//             <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
//               Support & Tickets
//             </h1>
//             <p className="mt-1 text-xs text-slate-500">
//               Manage store queries, customer conversations and resolutions.
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={fetchTickets}
//           disabled={loading}
//           className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
//         >
//           <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
//           Refresh
//         </button>
//       </div>

//       {/* Statistics */}
//       <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
//         {[
//           {
//             label: "Total Tickets",
//             value: stats.total,
//             icon: MessageSquare,
//             color: "text-[#63854a]",
//             bg: "bg-green-50",
//           },
//           {
//             label: "Open Tickets",
//             value: stats.open,
//             icon: AlertCircle,
//             color: "text-blue-600",
//             bg: "bg-blue-50",
//           },
//           {
//             label: "In Progress",
//             value: stats.progress,
//             icon: Clock3,
//             color: "text-amber-600",
//             bg: "bg-amber-50",
//           },
//           {
//             label: "Resolved",
//             value: stats.resolved,
//             icon: CheckCircle2,
//             color: "text-emerald-600",
//             bg: "bg-emerald-50",
//           },
//         ].map((item) => {
//           const Icon = item.icon;
//           return (
//             <div
//               key={item.label}
//               className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
//             >
//               <div className="flex items-center gap-3">
//                 <div
//                   className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
//                 >
//                   <Icon size={19} />
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-semibold text-slate-500">
//                     {item.label}
//                   </p>
//                   <p className="mt-1 text-2xl font-extrabold text-slate-900">
//                     {item.value}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Main workspace */}
//       <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.5fr)]">
//         {/* Ticket list */}
//         <section
//           className={`${mobileDetail ? "hidden xl:block" : "block"} min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
//         >
//           <div className="space-y-3 border-b border-slate-100 p-4">
//             <div className="relative">
//               <Search
//                 size={16}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search case ID, subject, store..."
//                 className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none focus:border-[#63854a] focus:bg-white"
//               />
//             </div>

//             <div className="flex gap-2 overflow-x-auto pb-1">
//               {STATUS.map((status) => (
//                 <button
//                   key={status}
//                   type="button"
//                   onClick={() => setStatusFilter(status)}
//                   className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold capitalize transition ${
//                     statusFilter === status
//                       ? "bg-[#63854a] text-white"
//                       : "bg-slate-100 text-slate-500 hover:bg-slate-200"
//                   }`}
//                 >
//                   {status === "all" ? "All" : statusLabels[status]}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="max-h-[650px] overflow-y-auto">
//             {loading ? (
//               <div className="space-y-3 p-4">
//                 {[1, 2, 3, 4].map((item) => (
//                   <div
//                     key={item}
//                     className="h-24 animate-pulse rounded-xl bg-slate-100"
//                   />
//                 ))}
//               </div>
//             ) : tickets.length === 0 ? (
//               <div className="px-5 py-16 text-center">
//                 <MessageSquare size={30} className="mx-auto text-slate-300" />
//                 <p className="mt-3 text-sm font-bold text-slate-700">
//                   No tickets found
//                 </p>
//                 <p className="mt-1 text-xs text-slate-400">
//                   Try another filter or search term.
//                 </p>
//               </div>
//             ) : (
//               tickets.map((ticket) => (
//                 <button
//                   key={ticket._id}
//                   type="button"
//                   onClick={() => openTicket(ticket)}
//                   className={`block w-full border-b border-slate-100 p-4 text-left transition hover:bg-[#f8faf6] ${
//                     selectedTicket?._id === ticket._id ? "bg-[#f1f6ec]" : ""
//                   }`}
//                 >
//                   <div className="flex items-start justify-between gap-2">
//                     <span className="text-[11px] font-extrabold text-[#63854a]">
//                       {ticket.caseId}
//                     </span>
//                     <Badge
//                       value={ticket.status}
//                       styles={statusStyle}
//                       labels={statusLabels}
//                     />
//                   </div>

//                   <p className="mt-2 line-clamp-1 text-sm font-bold text-slate-800">
//                     {ticket.subject}
//                   </p>

//                   <p className="mt-1 line-clamp-1 text-[11px] text-slate-500">
//                     {ticket.customer?.name ||
//                       ticket.client?.name ||
//                       "Store customer"}
//                     {ticket.client?.company
//                       ? ` · ${ticket.client.company}`
//                       : ""}
//                   </p>

//                   <div className="mt-3 flex items-center justify-between gap-2">
//                     <Badge value={ticket.priority} styles={priorityStyle} />
//                     <span className="text-[10px] text-slate-400">
//                       {formatDate(ticket.createdAt)}
//                     </span>
//                   </div>
//                 </button>
//               ))
//             )}
//           </div>
//         </section>

//         {/* Ticket details */}
//         <section
//           className={`${mobileDetail ? "block" : "hidden xl:block"} min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
//         >
//           {!selectedTicket ? (
//             <div className="flex min-h-[450px] flex-col items-center justify-center p-6 text-center">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f5eb] text-[#63854a]">
//                 <Headset size={29} />
//               </div>
//               <h3 className="mt-4 text-base font-extrabold text-slate-800">
//                 Select a support ticket
//               </h3>
//               <p className="mt-2 max-w-xs text-xs leading-5 text-slate-400">
//                 Choose a ticket from the list to view its conversation and
//                 manage its status.
//               </p>
//             </div>
//           ) : detailLoading ? (
//             <div className="space-y-4 p-5">
//               <div className="h-7 w-2/3 animate-pulse rounded bg-slate-100" />
//               <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
//               <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
//             </div>
//           ) : (
//             <>
//               {/* Detail header */}
//               <div className="border-b border-slate-100 p-4 sm:p-5">
//                 <div className="mb-3 flex items-center justify-between gap-2">
//                   <button
//                     type="button"
//                     onClick={closeTicketDetail}
//                     className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#63854a] xl:hidden"
//                   >
//                     <ArrowLeft size={15} /> Back to tickets
//                   </button>

//                   <span className="text-[11px] font-extrabold text-[#63854a]">
//                     {selectedTicket.caseId}
//                   </span>

//                   <button
//                     type="button"
//                     onClick={() => setSelectedTicket(null)}
//                     className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
//                     title="Clear selection"
//                   >
//                     <X size={16} />
//                   </button>
//                 </div>

//                 <h2 className="text-lg font-extrabold text-slate-900">
//                   {selectedTicket.subject}
//                 </h2>

//                 <div className="mt-3 flex flex-wrap items-center gap-2">
//                   <Badge
//                     value={selectedTicket.status}
//                     styles={statusStyle}
//                     labels={statusLabels}
//                   />
//                   <Badge
//                     value={selectedTicket.priority}
//                     styles={priorityStyle}
//                   />
//                   <span className="text-[10px] text-slate-400">
//                     Created {formatDate(selectedTicket.createdAt)}
//                   </span>
//                 </div>
//               </div>

//               {/* Customer information */}
//               <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2">
//                 <div className="flex items-center gap-2">
//                   <UserRound size={16} className="text-slate-400" />
//                   <div>
//                     <p className="text-[10px] text-slate-400">
//                       Customer / Store
//                     </p>
//                     <p className="text-xs font-bold text-slate-700">
//                       {selectedTicket.customer?.name ||
//                         selectedTicket.client?.name ||
//                         "—"}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <CalendarDays size={16} className="text-slate-400" />
//                   <div>
//                     <p className="text-[10px] text-slate-400">Category</p>
//                     <p className="text-xs font-bold capitalize text-slate-700">
//                       {(selectedTicket.category || "other").replace(/_/g, " ")}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Admin controls */}
//               <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 sm:grid-cols-2">
//                 <label className="text-[10px] font-bold text-slate-500">
//                   TICKET STATUS
//                   <select
//                     value={newStatus}
//                     onChange={(event) => setNewStatus(event.target.value)}
//                     className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-[#63854a]"
//                   >
//                     {STATUS.filter((status) => status !== "all").map(
//                       (status) => (
//                         <option key={status} value={status}>
//                           {statusLabels[status]}
//                         </option>
//                       ),
//                     )}
//                   </select>
//                 </label>

//                 <label className="text-[10px] font-bold text-slate-500">
//                   PRIORITY
//                   <select
//                     value={newPriority}
//                     onChange={(event) => setNewPriority(event.target.value)}
//                     className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-[#63854a]"
//                   >
//                     {["low", "medium", "high", "urgent"].map((priority) => (
//                       <option key={priority} value={priority}>
//                         {priority.toUpperCase()}
//                       </option>
//                     ))}
//                   </select>
//                 </label>

//                 <button
//                   type="button"
//                   disabled={actionLoading}
//                   onClick={() =>
//                     updateTicket({ status: newStatus, priority: newPriority })
//                   }
//                   className="h-10 rounded-xl bg-[#63854a] px-4 text-xs font-bold text-white transition hover:bg-[#4f6e3b] disabled:opacity-50 sm:col-span-2"
//                 >
//                   {actionLoading ? "Saving..." : "Save Ticket Changes"}
//                 </button>
//               </div>

//               {/* Original query */}
//               <div className="border-b border-slate-100 p-4">
//                 <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
//                   Original Query
//                 </p>
//                 <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
//                   {selectedTicket.description}
//                 </p>
//               </div>

//               {/* Conversation */}
//               <div className="space-y-3 border-b border-slate-100 p-4">
//                 <h3 className="text-xs font-extrabold text-slate-800">
//                   Ticket Conversation
//                 </h3>

//                 {activities.filter((item) => item.visibility === "customer")
//                   .length === 0 ? (
//                   <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-400">
//                     No customer-visible replies yet.
//                   </p>
//                 ) : (
//                   activities
//                     .filter((item) => item.visibility === "customer")
//                     .map((activity) => (
//                       <div
//                         key={activity._id}
//                         className="rounded-xl border border-slate-100 bg-slate-50 p-3"
//                       >
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="text-xs font-bold text-slate-700">
//                             {activity.actorName || "Support Team"}
//                           </p>
//                           <span className="text-[10px] text-slate-400">
//                             {formatDate(activity.createdAt)}
//                           </span>
//                         </div>
//                         <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-slate-600">
//                           {activity.message}
//                         </p>
//                       </div>
//                     ))
//                 )}
//               </div>

//               {/* Reply */}
//               {!["resolved", "closed"].includes(selectedTicket.status) && (
//                 <form onSubmit={sendReply} className="space-y-3 p-4">
//                   <label className="text-xs font-extrabold text-slate-700">
//                     Reply to customer
//                   </label>

//                   <textarea
//                     rows={4}
//                     value={reply}
//                     onChange={(event) => setReply(event.target.value)}
//                     placeholder="Write a helpful response to the customer..."
//                     className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 outline-none focus:border-[#63854a] focus:bg-white"
//                   />

//                   <div className="flex flex-col gap-2 sm:flex-row">
//                     <button
//                       type="submit"
//                       disabled={actionLoading || !reply.trim()}
//                       className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#63854a] px-4 text-xs font-bold text-white hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       <Send size={14} />
//                       Send Reply
//                     </button>

//                     <button
//                       type="button"
//                       disabled={
//                         actionLoading ||
//                         ["resolved", "closed"].includes(selectedTicket.status)
//                       }
//                       onClick={() => {
//                         setNewStatus("resolved");
//                         updateTicket({ status: "resolved" });
//                       }}
//                       className="flex h-10 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-xs font-bold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
//                     >
//                       <CheckCircle2 size={15} />
//                       Resolve Ticket
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default SupportTicketsPage;

// SupportTicketsPage.jsx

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
  Search,
  RefreshCw,
  Headset,
  Clock3,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Send,
  ArrowLeft,
  UserRound,
  CalendarDays,
  X,
  Building2,
  Mail,
  Phone,
  Tag,
  Activity,
  ShieldCheck,
  RotateCcw,
  Filter,
  ChevronRight,
  Ticket,
  Loader2,
  MessageCircle,
} from "lucide-react";

import { AppContext } from "../../../../../Context/Global_Context";

/* -------------------------------------------------------
   CONSTANTS
------------------------------------------------------- */

const STATUS = [
  "all",
  "open",
  "assigned",
  "in_progress",
  "waiting_customer",
  "resolved",
  "closed",
];

const PRIORITIES = ["low", "medium", "high", "urgent"];

const STATUS_LABELS = {
  open: "Open",
  assigned: "Assigned",
  in_progress: "In Progress",
  waiting_customer: "Waiting Customer",
  resolved: "Resolved",
  closed: "Closed",
};

const STATUS_STYLES = {
  open: "bg-blue-50 text-blue-700 ring-blue-100",
  assigned: "bg-violet-50 text-violet-700 ring-violet-100",
  in_progress: "bg-amber-50 text-amber-700 ring-amber-100",
  waiting_customer: "bg-orange-50 text-orange-700 ring-orange-100",
  resolved: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  closed: "bg-slate-100 text-slate-600 ring-slate-200",
};

const PRIORITY_STYLES = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-rose-50 text-rose-700",
};

const ACTIVITY_LABELS = {
  created: "Ticket created",
  assigned: "Ticket assigned",
  status_changed: "Status changed",
  priority_changed: "Priority changed",
  updated: "Ticket updated",
  internal_note: "Internal note",
  customer_reply: "Customer reply",
  resolved: "Ticket resolved",
  closed: "Ticket closed",
  reopened: "Ticket reopened",
  email_sent: "Email sent",
  email_failed: "Email failed",
};

const ACTIVITY_STYLES = {
  created: "bg-blue-50 text-blue-700",
  assigned: "bg-violet-50 text-violet-700",
  status_changed: "bg-amber-50 text-amber-700",
  priority_changed: "bg-orange-50 text-orange-700",
  customer_reply: "bg-emerald-50 text-emerald-700",
  internal_note: "bg-purple-50 text-purple-700",
  resolved: "bg-green-50 text-green-700",
  closed: "bg-slate-100 text-slate-700",
  reopened: "bg-cyan-50 text-cyan-700",
  email_sent: "bg-indigo-50 text-indigo-700",
  email_failed: "bg-rose-50 text-rose-700",
};

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatShortDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitials = (name = "") => {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "CU"
  );
};

const getTicketCustomerName = (ticket) =>
  ticket?.customer?.name ||
  ticket?.client?.name ||
  ticket?.client?.company ||
  "Store customer";

const getTicketStoreName = (ticket) =>
  ticket?.client?.company ||
  ticket?.shopName ||
  ticket?.storeName ||
  "OnlineShop4U customer";

const getActivityLabel = (activity) =>
  ACTIVITY_LABELS[activity?.type] ||
  (activity?.type || "Activity").replace(/_/g, " ");

const getActivityMessage = (activity) => {
  if (activity?.message) return activity.message;

  const metadata = activity?.metadata || {};

  if (activity?.type === "status_changed") {
    return `Status changed from ${
      metadata.oldStatus || "—"
    } to ${metadata.newStatus || "—"}`;
  }

  if (activity?.type === "priority_changed") {
    return `Priority changed from ${
      metadata.oldPriority || "—"
    } to ${metadata.newPriority || "—"}`;
  }

  if (activity?.type === "assigned") {
    return `Ticket assigned to ${metadata.assignedToName || "a support agent"}`;
  }

  return getActivityLabel(activity);
};

const normalizeTicketList = (response) => {
  const data = response?.data;

  if (Array.isArray(data?.tickets)) return data.tickets;
  if (Array.isArray(data?.data?.tickets)) return data.data.tickets;
  if (Array.isArray(data?.data)) return data.data;

  return [];
};

const normalizeTicketDetails = (response) => {
  const data = response?.data;

  const ticket =
    data?.ticket ||
    data?.data?.ticket ||
    data?.data?.data?.ticket ||
    data?.data;

  const activities =
    data?.activities || data?.data?.activities || ticket?.activities || [];

  return {
    ticket: ticket && ticket._id ? ticket : null,
    activities: Array.isArray(activities) ? activities : [],
  };
};

/* -------------------------------------------------------
   SMALL COMPONENTS
------------------------------------------------------- */

const Badge = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${className}`}
  >
    {children}
  </span>
);

const StatusBadge = ({ status }) => (
  <Badge
    className={
      STATUS_STYLES[status] || "bg-slate-100 text-slate-600 ring-slate-200"
    }
  >
    {STATUS_LABELS[status] || status || "Unknown"}
  </Badge>
);

const PriorityBadge = ({ priority }) => (
  <Badge
    className={`ring-0 ${
      PRIORITY_STYLES[priority] || "bg-slate-100 text-slate-600"
    }`}
  >
    {priority || "medium"}
  </Badge>
);

const EmptyState = ({ icon: Icon = Ticket, title, description }) => (
  <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
      <Icon size={25} />
    </div>

    <h3 className="mt-4 text-sm font-extrabold text-slate-700">{title}</h3>

    <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
      {description}
    </p>
  </div>
);

/* -------------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------- */

const SupportTicketsPage = () => {
  const { backendUrl } = useContext(AppContext);

  const api = `${backendUrl}/api/super-admin/support/tickets`;

  /* Ticket data */
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [activities, setActivities] = useState([]);

  /* Filters */
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [search, setSearch] = useState("");

  /* Ticket controls */
  const [newStatus, setNewStatus] = useState("open");
  const [newPriority, setNewPriority] = useState("medium");
  const [reply, setReply] = useState("");

  /* UI */
  const [activeTab, setActiveTab] = useState("conversation");
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [mobileDetail, setMobileDetail] = useState(false);

  /* -----------------------------------------------------
     FETCH TICKETS
  ----------------------------------------------------- */

  const fetchTickets = useCallback(async () => {
    if (!backendUrl) return;

    setLoading(true);

    try {
      const response = await axios.get(api, {
        params: {
          status: statusFilter === "all" ? undefined : statusFilter,
          priority: priorityFilter === "all" ? undefined : priorityFilter,
          search: search.trim() || undefined,
        },
        withCredentials: true,
      });

      setTickets(normalizeTicketList(response));
    } catch (error) {
      console.error("Fetch support tickets:", error);

      toast.error(
        error.response?.data?.message || "Unable to load support tickets.",
      );
    } finally {
      setLoading(false);
    }
  }, [api, backendUrl, statusFilter, priorityFilter, search]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  /* -----------------------------------------------------
     FETCH ONE TICKET + ITS ACTIVITIES
  ----------------------------------------------------- */

  const fetchTicketDetails = useCallback(
    async (ticketId, showLoader = true) => {
      if (!ticketId) return null;

      if (showLoader) setDetailLoading(true);

      try {
        const response = await axios.get(`${api}/${ticketId}`, {
          withCredentials: true,
        });

        const result = normalizeTicketDetails(response);

        if (!result.ticket) {
          throw new Error("Invalid ticket details response.");
        }

        setSelectedTicket(result.ticket);
        setActivities(
          [...result.activities].sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
          ),
        );

        setNewStatus(result.ticket.status || "open");
        setNewPriority(result.ticket.priority || "medium");

        return result;
      } catch (error) {
        console.error("Fetch ticket details:", error);

        toast.error(
          error.response?.data?.message ||
            error.message ||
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

    setSelectedTicket(ticket);
    setActivities([]);
    setReply("");
    setActiveTab("conversation");
    setMobileDetail(true);

    setNewStatus(ticket.status || "open");
    setNewPriority(ticket.priority || "medium");

    await fetchTicketDetails(ticket._id);
  };

  const refreshSelectedTicket = async () => {
    if (!selectedTicket?._id) return;

    await fetchTicketDetails(selectedTicket._id, false);
    await fetchTickets();
  };

  /* -----------------------------------------------------
     UPDATE TICKET STATUS / PRIORITY
  ----------------------------------------------------- */

  const updateTicket = async (updates) => {
    if (!selectedTicket?._id || actionLoading) return;

    setActionLoading(true);

    try {
      await axios.patch(`${api}/${selectedTicket._id}`, updates, {
        withCredentials: true,
      });

      toast.success("Ticket updated successfully.");

      await fetchTicketDetails(selectedTicket._id, false);
      await fetchTickets();
    } catch (error) {
      console.error("Update ticket:", error);

      toast.error(error.response?.data?.message || "Unable to update ticket.");
    } finally {
      setActionLoading(false);
    }
  };

  /* -----------------------------------------------------
     SEND REPLY TO THE SELECTED TICKET
  ----------------------------------------------------- */

  const sendReply = async (event) => {
    event.preventDefault();

    const message = reply.trim();
    const ticketId = selectedTicket?._id;

    if (!ticketId || !message || actionLoading) return;

    if (selectedTicket.status === "closed") {
      toast.error("Reopen this ticket before replying.");
      return;
    }

    setActionLoading(true);

    try {
      await axios.post(
        `${api}/${ticketId}/reply`,
        { message },
        { withCredentials: true },
      );

      setReply("");

      toast.success("Reply sent successfully.");

      // Reload the same ticket only.
      await fetchTicketDetails(ticketId, false);
      await fetchTickets();

      setActiveTab("conversation");
    } catch (error) {
      console.error("Send support reply:", error);

      toast.error(error.response?.data?.message || "Unable to send reply.");
    } finally {
      setActionLoading(false);
    }
  };

  /* -----------------------------------------------------
     RESOLVE / REOPEN
  ----------------------------------------------------- */

  const resolveTicket = async () => {
    if (!selectedTicket?._id) return;

    if (!window.confirm(`Resolve ticket ${selectedTicket.caseId || ""}?`)) {
      return;
    }

    await updateTicket({ status: "resolved" });
  };

  const reopenTicket = async () => {
    if (!selectedTicket?._id) return;

    await updateTicket({ status: "in_progress" });
  };

  /* -----------------------------------------------------
     STATISTICS
  ----------------------------------------------------- */

  const stats = useMemo(() => {
    return {
      total: tickets.length,

      open: tickets.filter((ticket) =>
        ["open", "assigned"].includes(ticket.status),
      ).length,

      progress: tickets.filter((ticket) => ticket.status === "in_progress")
        .length,

      waiting: tickets.filter((ticket) => ticket.status === "waiting_customer")
        .length,

      resolved: tickets.filter((ticket) =>
        ["resolved", "closed"].includes(ticket.status),
      ).length,

      urgent: tickets.filter((ticket) => ticket.priority === "urgent").length,
    };
  }, [tickets]);

  const customerActivities = useMemo(
    () => activities.filter((activity) => activity.visibility === "customer"),
    [activities],
  );

  const internalActivities = useMemo(
    () => activities.filter((activity) => activity.visibility !== "customer"),
    [activities],
  );

  /* -----------------------------------------------------
     CLEAR SELECTION
  ----------------------------------------------------- */

  const clearSelection = () => {
    setSelectedTicket(null);
    setActivities([]);
    setReply("");
    setMobileDetail(false);
  };

  /* -----------------------------------------------------
     STAT CARD DATA
  ----------------------------------------------------- */

  const statCards = [
    {
      label: "Total Tickets",
      value: stats.total,
      icon: Ticket,
      color: "text-[#63854a]",
      bg: "bg-[#eff5e9]",
    },
    {
      label: "Open Tickets",
      value: stats.open,
      icon: AlertCircle,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "In Progress",
      value: stats.progress,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  /* -----------------------------------------------------
     RENDER
  ----------------------------------------------------- */

  return (
    <div className="min-h-full w-full min-w-0 bg-[#f7f8f6] p-3 sm:p-5 lg:p-6">
      {/* ================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-lg shadow-green-900/10">
            <Headset size={23} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Support Center
              </h1>

              <Badge className="bg-green-50 text-green-700 ring-green-100">
                SUPER ADMIN
              </Badge>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              Manage customer tickets, conversations and support activity.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={refreshSelectedTicket}
          disabled={loading || detailLoading}
          className="flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw
            size={15}
            className={loading || detailLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* ================================================
          STATISTICS
      ================================================= */}

      <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-slate-500">
                    {item.label}
                  </p>

                  <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
                    {item.value}
                  </p>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                >
                  <Icon size={19} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================================================
          WORKSPACE
      ================================================= */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.55fr)]">
        {/* ==============================================
            LEFT: TICKET LIST
        ============================================== */}

        <section
          className={`${
            mobileDetail ? "hidden xl:block" : "block"
          } min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
        >
          {/* List header */}

          <div className="border-b border-slate-100 p-4">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  All Support Tickets
                </h2>

                <p className="mt-1 text-[10px] text-slate-400">
                  {tickets.length} tickets loaded
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f5eb] text-[#63854a]">
                <MessageSquare size={17} />
              </div>
            </div>

            {/* Search */}

            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search case ID, subject, customer..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none transition placeholder:text-slate-400 focus:border-[#63854a] focus:bg-white"
              />
            </div>

            {/* Status filters */}

            <div className="mt-4">
              <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <Filter size={12} />
                Status
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {STATUS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold transition ${
                      statusFilter === status
                        ? "bg-[#63854a] text-white shadow-sm"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    {status === "all" ? "All" : STATUS_LABELS[status]}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority filter */}

            <div className="mt-3">
              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
                className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-[#63854a]"
              >
                <option value="all">All priorities</option>

                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority.toUpperCase()} priority
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Ticket list */}

          <div className="max-h-[720px] min-h-[350px] overflow-y-auto">
            {loading ? (
              <div className="space-y-3 p-4">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div
                    key={item}
                    className="h-28 animate-pulse rounded-xl bg-slate-100"
                  />
                ))}
              </div>
            ) : tickets.length === 0 ? (
              <EmptyState
                icon={Ticket}
                title="No tickets found"
                description="There are no tickets matching your current filters."
              />
            ) : (
              tickets.map((ticket) => {
                const isSelected = selectedTicket?._id === ticket._id;

                return (
                  <button
                    key={ticket._id}
                    type="button"
                    onClick={() => openTicket(ticket)}
                    className={`block w-full border-b border-slate-100 p-4 text-left transition ${
                      isSelected ? "bg-[#f1f6ec]" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="truncate text-[11px] font-extrabold text-[#63854a]">
                          {ticket.caseId || "No case ID"}
                        </span>

                        {ticket.priority === "urgent" && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                        )}
                      </div>

                      <StatusBadge status={ticket.status} />
                    </div>

                    <p className="mt-3 line-clamp-1 text-sm font-bold text-slate-800">
                      {ticket.subject || "Support request"}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[9px] font-extrabold text-slate-600">
                        {getInitials(getTicketCustomerName(ticket))}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-bold text-slate-700">
                          {getTicketCustomerName(ticket)}
                        </p>

                        <p className="truncate text-[10px] text-slate-400">
                          {getTicketStoreName(ticket)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <PriorityBadge priority={ticket.priority} />

                      <span className="text-[10px] text-slate-400">
                        {formatShortDate(
                          ticket.lastActivityAt || ticket.createdAt,
                        )}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        {/* ==============================================
            RIGHT: TICKET DETAIL
        ============================================== */}

        <section
          className={`${
            mobileDetail ? "block" : "hidden xl:block"
          } min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
        >
          {/* No selection */}

          {!selectedTicket ? (
            <div className="flex min-h-[550px] flex-col items-center justify-center p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f5eb] text-[#63854a]">
                <Headset size={29} />
              </div>

              <h3 className="mt-4 text-base font-extrabold text-slate-800">
                Select a support ticket
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-6 text-slate-400">
                Select a ticket from the left panel to view its conversation,
                activity history and manage its status.
              </p>
            </div>
          ) : detailLoading ? (
            <div className="space-y-4 p-5">
              <div className="h-8 w-2/3 animate-pulse rounded-lg bg-slate-100" />
              <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-32 animate-pulse rounded-xl bg-slate-100" />
            </div>
          ) : (
            <>
              {/* ======================================
                  TICKET HEADER
              ====================================== */}

              <div className="border-b border-slate-100 p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileDetail(false)}
                    className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#63854a] xl:hidden"
                  >
                    <ArrowLeft size={15} />
                    Back to tickets
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#f0f5eb] px-3 py-1.5 text-[11px] font-extrabold text-[#63854a]">
                      {selectedTicket.caseId}
                    </span>

                    <button
                      type="button"
                      onClick={() => fetchTicketDetails(selectedTicket._id)}
                      className="rounded-lg border border-slate-200 p-2 text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"
                      title="Refresh ticket"
                    >
                      <RefreshCw size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={clearSelection}
                      className="rounded-lg border border-slate-200 p-2 text-slate-400 transition hover:bg-slate-50 hover:text-rose-600"
                      title="Close ticket details"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Support request
                    </p>

                    <h2 className="mt-1 break-words text-lg font-extrabold text-slate-900 sm:text-xl">
                      {selectedTicket.subject || "Support request"}
                    </h2>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <StatusBadge status={selectedTicket.status} />
                      <PriorityBadge priority={selectedTicket.priority} />

                      <span className="text-[10px] text-slate-400">
                        Created {formatDate(selectedTicket.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {selectedTicket.status === "resolved" && (
                      <button
                        type="button"
                        disabled={actionLoading}
                        onClick={reopenTicket}
                        className="flex h-9 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 text-[11px] font-bold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
                      >
                        <RotateCcw size={14} />
                        Reopen
                      </button>
                    )}

                    {[
                      "open",
                      "assigned",
                      "in_progress",
                      "waiting_customer",
                    ].includes(selectedTicket.status) && (
                      <button
                        type="button"
                        disabled={actionLoading}
                        onClick={resolveTicket}
                        className="flex h-9 items-center gap-2 rounded-xl bg-emerald-600 px-3 text-[11px] font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                      >
                        <CheckCircle2 size={14} />
                        Resolve
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* ======================================
                  CUSTOMER INFORMATION
              ====================================== */}

              <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
                    <UserRound size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Customer
                    </p>

                    <p className="truncate text-xs font-bold text-slate-700">
                      {getTicketCustomerName(selectedTicket)}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
                    <Building2 size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Store / Company
                    </p>

                    <p className="truncate text-xs font-bold text-slate-700">
                      {getTicketStoreName(selectedTicket)}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
                    <Tag size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Category
                    </p>

                    <p className="truncate text-xs font-bold capitalize text-slate-700">
                      {(selectedTicket.category || "other").replace(/_/g, " ")}
                    </p>
                  </div>
                </div>

                {selectedTicket.customer?.email && (
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail size={15} className="shrink-0 text-slate-400" />
                    <p className="truncate text-xs text-slate-600">
                      {selectedTicket.customer.email}
                    </p>
                  </div>
                )}

                {selectedTicket.customer?.phone && (
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone size={15} className="shrink-0 text-slate-400" />
                    <p className="truncate text-xs text-slate-600">
                      {selectedTicket.customer.phone}
                    </p>
                  </div>
                )}

                <div className="flex min-w-0 items-center gap-3">
                  <CalendarDays size={15} className="shrink-0 text-slate-400" />
                  <p className="text-xs text-slate-600">
                    Last activity:{" "}
                    {formatDate(
                      selectedTicket.lastActivityAt || selectedTicket.updatedAt,
                    )}
                  </p>
                </div>
              </div>

              {/* ======================================
                  STATUS AND PRIORITY MANAGEMENT
              ====================================== */}

              <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <label className="block">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Ticket status
                  </span>

                  <select
                    value={newStatus}
                    onChange={(event) => setNewStatus(event.target.value)}
                    className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#63854a]"
                  >
                    {STATUS.filter((status) => status !== "all").map(
                      (status) => (
                        <option key={status} value={status}>
                          {STATUS_LABELS[status]}
                        </option>
                      ),
                    )}
                  </select>
                </label>

                <label className="block">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Priority
                  </span>

                  <select
                    value={newPriority}
                    onChange={(event) => setNewPriority(event.target.value)}
                    className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#63854a]"
                  >
                    {PRIORITIES.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  disabled={
                    actionLoading ||
                    (newStatus === selectedTicket.status &&
                      newPriority === selectedTicket.priority)
                  }
                  onClick={() =>
                    updateTicket({
                      status: newStatus,
                      priority: newPriority,
                    })
                  }
                  className="h-10 rounded-xl bg-[#63854a] px-5 text-xs font-bold text-white transition hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {actionLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>

              {/* ======================================
                  ORIGINAL CUSTOMER QUERY
              ====================================== */}

              <div className="border-b border-slate-100 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <MessageCircle size={15} className="text-[#63854a]" />

                  <h3 className="text-xs font-extrabold text-slate-800">
                    Original Customer Query
                  </h3>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="whitespace-pre-wrap text-xs leading-6 text-slate-700">
                    {selectedTicket.description || "No description provided."}
                  </p>
                </div>
              </div>

              {/* ======================================
                  TABS
              ====================================== */}

              <div className="border-b border-slate-100 px-4 pt-4 sm:px-5">
                <div className="flex gap-5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("conversation")}
                    className={`relative flex items-center gap-2 pb-3 text-xs font-extrabold transition ${
                      activeTab === "conversation"
                        ? "text-[#63854a]"
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    <MessageSquare size={15} />
                    Conversation
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px]">
                      {customerActivities.length}
                    </span>
                    {activeTab === "conversation" && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#63854a]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("activity")}
                    className={`relative flex items-center gap-2 pb-3 text-xs font-extrabold transition ${
                      activeTab === "activity"
                        ? "text-[#63854a]"
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    <Activity size={15} />
                    Activity Timeline
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px]">
                      {activities.length}
                    </span>
                    {activeTab === "activity" && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#63854a]" />
                    )}
                  </button>
                </div>
              </div>

              {/* ======================================
                  CONVERSATION TAB
              ====================================== */}

              {activeTab === "conversation" && (
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        Customer Messages
                      </h3>

                      <p className="mt-1 text-[10px] text-slate-400">
                        Only customer-visible messages appear here.
                      </p>
                    </div>

                    <Badge className="bg-emerald-50 text-emerald-700 ring-emerald-100">
                      <ShieldCheck size={10} className="mr-1" />
                      Customer visible
                    </Badge>
                  </div>

                  {/* Message list */}

                  <div className="mb-5 max-h-[440px] min-h-[150px] space-y-4 overflow-y-auto rounded-xl bg-slate-50/70 p-3 sm:p-4">
                    {customerActivities.length === 0 ? (
                      <EmptyState
                        icon={MessageSquare}
                        title="No messages yet"
                        description="The conversation will appear here when the customer or support team sends a message."
                      />
                    ) : (
                      customerActivities.map((activity) => {
                        const isAdmin =
                          activity.actorRole === "super-admin" ||
                          activity.actorRole === "admin";

                        return (
                          <div
                            key={activity._id}
                            className={`flex ${
                              isAdmin ? "justify-end" : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[92%] rounded-2xl p-3 sm:max-w-[82%] ${
                                isAdmin
                                  ? "rounded-br-sm bg-[#63854a] text-white"
                                  : "rounded-bl-sm border border-slate-200 bg-white text-slate-800 shadow-sm"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <div
                                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-extrabold ${
                                      isAdmin
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-600"
                                    }`}
                                  >
                                    {getInitials(
                                      activity.actorName || "Support",
                                    )}
                                  </div>

                                  <p
                                    className={`text-[10px] font-extrabold ${
                                      isAdmin ? "text-white" : "text-slate-700"
                                    }`}
                                  >
                                    {activity.actorName || "Support Team"}
                                  </p>
                                </div>

                                <span
                                  className={`text-[9px] ${
                                    isAdmin ? "text-white/70" : "text-slate-400"
                                  }`}
                                >
                                  {formatDate(activity.createdAt)}
                                </span>
                              </div>

                              <p className="mt-3 whitespace-pre-wrap text-xs leading-6">
                                {activity.message}
                              </p>

                              <p
                                className={`mt-2 text-[9px] capitalize ${
                                  isAdmin ? "text-white/60" : "text-slate-400"
                                }`}
                              >
                                {(activity.actorRole || "customer").replace(
                                  /_/g,
                                  " ",
                                )}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Reply form */}

                  {selectedTicket.status === "closed" ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                      <p className="text-xs font-bold text-slate-600">
                        This ticket is closed.
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        Reopen the ticket before sending another reply.
                      </p>

                      <button
                        type="button"
                        onClick={reopenTicket}
                        disabled={actionLoading}
                        className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg bg-[#63854a] px-4 text-xs font-bold text-white disabled:opacity-50"
                      >
                        <RotateCcw size={13} />
                        Reopen Ticket
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={sendReply}
                      className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
                    >
                      {selectedTicket.status === "resolved" && (
                        <div className="mb-3 rounded-lg border border-amber-100 bg-amber-50 p-3">
                          <p className="text-[10px] font-bold text-amber-800">
                            This ticket is resolved.
                          </p>

                          <p className="mt-1 text-[10px] text-amber-700">
                            Your CRM reply endpoint should reopen the ticket
                            when a Super Admin sends a reply.
                          </p>
                        </div>
                      )}

                      <label className="mb-2 block text-xs font-extrabold text-slate-800">
                        Write a reply
                      </label>

                      <textarea
                        rows={4}
                        value={reply}
                        onChange={(event) => setReply(event.target.value)}
                        placeholder="Write a clear and helpful response to the customer..."
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#63854a] focus:bg-white"
                      />

                      <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <p className="text-[10px] text-slate-400">
                          This reply will be visible to the customer.
                        </p>

                        <button
                          type="submit"
                          disabled={actionLoading || !reply.trim()}
                          className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#63854a] px-5 text-xs font-bold text-white transition hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {actionLoading ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Send size={14} />
                          )}

                          {actionLoading ? "Sending..." : "Send Reply"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* ======================================
                  ACTIVITY TIMELINE TAB
              ====================================== */}

              {activeTab === "activity" && (
                <div className="p-4 sm:p-5">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        Complete Ticket History
                      </h3>

                      <p className="mt-1 text-[10px] text-slate-400">
                        Customer messages and internal events for this ticket.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Badge className="bg-slate-100 text-slate-600 ring-slate-200">
                        {activities.length} Total
                      </Badge>

                      <Badge className="bg-violet-50 text-violet-700 ring-violet-100">
                        {internalActivities.length} Internal
                      </Badge>
                    </div>
                  </div>

                  {activities.length === 0 ? (
                    <EmptyState
                      icon={Activity}
                      title="No activity recorded"
                      description="Ticket creation, replies, status changes and other events will appear here."
                    />
                  ) : (
                    <div className="relative ml-2 space-y-5 border-l-2 border-slate-100 pl-6">
                      {activities.map((activity) => {
                        const isCustomerVisible =
                          activity.visibility === "customer";

                        return (
                          <div key={activity._id} className="relative">
                            <div
                              className={`absolute -left-[32px] top-3 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-white shadow-sm ${
                                isCustomerVisible
                                  ? "bg-emerald-500"
                                  : "bg-violet-500"
                              }`}
                            />

                            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md sm:p-4">
                              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                <div className="flex min-w-0 flex-wrap items-center gap-2">
                                  <Badge
                                    className={`ring-0 ${
                                      ACTIVITY_STYLES[activity.type] ||
                                      "bg-slate-100 text-slate-600"
                                    }`}
                                  >
                                    {getActivityLabel(activity)}
                                  </Badge>

                                  <Badge
                                    className={
                                      isCustomerVisible
                                        ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
                                        : "bg-violet-50 text-violet-700 ring-violet-100"
                                    }
                                  >
                                    {isCustomerVisible
                                      ? "Customer visible"
                                      : "Internal"}
                                  </Badge>
                                </div>

                                <span className="shrink-0 text-[10px] text-slate-400">
                                  {formatDate(activity.createdAt)}
                                </span>
                              </div>

                              <div className="mt-3 flex items-center gap-2">
                                <div
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold ${
                                    isCustomerVisible
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-violet-50 text-violet-700"
                                  }`}
                                >
                                  {getInitials(activity.actorName || "System")}
                                </div>

                                <div className="min-w-0">
                                  <p className="truncate text-xs font-extrabold text-slate-800">
                                    {activity.actorName || "System"}
                                  </p>

                                  <p className="text-[10px] capitalize text-slate-400">
                                    {(activity.actorRole || "system").replace(
                                      /_/g,
                                      " ",
                                    )}
                                  </p>
                                </div>
                              </div>

                              <p className="mt-3 whitespace-pre-wrap text-xs leading-6 text-slate-600">
                                {getActivityMessage(activity)}
                              </p>

                              {activity.metadata &&
                                Object.keys(activity.metadata).length > 0 && (
                                  <details className="mt-3 rounded-lg bg-slate-50 p-3">
                                    <summary className="cursor-pointer text-[10px] font-bold text-slate-500">
                                      View event details
                                    </summary>

                                    <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words text-[10px] leading-5 text-slate-500">
                                      {JSON.stringify(
                                        activity.metadata,
                                        null,
                                        2,
                                      )}
                                    </pre>
                                  </details>
                                )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default SupportTicketsPage;
