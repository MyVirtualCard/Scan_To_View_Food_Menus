// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   CheckCircle2,
//   Clock3,
//   Headphones,
//   MessageCircle,
//   RefreshCw,
//   Send,
//   ShieldCheck,
//   Ticket,
//   UserRound,
//   Activity,
//   AlertCircle,
//   CalendarDays,
//   Tag,
// } from "lucide-react";

// import supportApi from "../../../../../services/clientSupportApi";
// import {
//   ErrorNotice,
//   LoadingState,
//   StatusPill,
//   SupportShell,
//   formatDate,
// } from "../../../../../Components/ClientSupportUI";

// const statusStyles = {
//   open: "bg-blue-50 text-blue-700 ring-blue-200",
//   assigned: "bg-violet-50 text-violet-700 ring-violet-200",
//   in_progress: "bg-indigo-50 text-indigo-700 ring-indigo-200",
//   waiting_customer: "bg-amber-50 text-amber-700 ring-amber-200",
//   resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//   closed: "bg-slate-100 text-slate-600 ring-slate-200",
// };

// const priorityStyles = {
//   low: "bg-slate-100 text-slate-600",
//   medium: "bg-sky-50 text-sky-700",
//   high: "bg-orange-50 text-orange-700",
//   urgent: "bg-rose-50 text-rose-700",
// };

// const readable = (value = "") =>
//   String(value)
//     .replaceAll("_", " ")
//     .replace(/\b\w/g, (char) => char.toUpperCase());

// const isCustomerMessage = (activity) =>
//   activity.type === "customer_reply" && activity.actorRole === "customer";

// const isSupportMessage = (activity) =>
//   activity.type === "customer_reply" && activity.actorRole !== "customer";

// const isMessage = (activity) => activity.type === "customer_reply";

// const eventIcon = (type) => {
//   switch (type) {
//     case "created":
//       return Ticket;
//     case "resolved":
//     case "closed":
//       return CheckCircle2;
//     case "reopened":
//       return RefreshCw;
//     case "assigned":
//       return UserRound;
//     case "status_changed":
//       return Activity;
//     default:
//       return Clock3;
//   }
// };

// const eventLabel = (activity) => {
//   const labels = {
//     created: "Ticket created",
//     assigned: "Support team assignment updated",
//     status_changed: "Ticket status updated",
//     priority_changed: "Priority updated",
//     updated: "Ticket details updated",
//     resolved: "Ticket resolved",
//     closed: "Ticket closed",
//     reopened: "Ticket reopened",
//     email_sent: "Email notification sent",
//     email_failed: "Email notification failed",
//   };

//   return labels[activity.type] || readable(activity.type || "Ticket update");
// };

// function MessageBubble({ activity }) {
//   const customer = isCustomerMessage(activity);

//   return (
//     <div className={`flex ${customer ? "justify-end" : "justify-start"}`}>
//       <div
//         className={`flex max-w-[88%] gap-2.5 sm:max-w-[78%] ${customer ? "flex-row-reverse" : ""}`}
//       >
//         <div
//           className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
//             customer
//               ? "bg-indigo-100 text-indigo-700"
//               : "bg-emerald-100 text-emerald-700"
//           }`}
//         >
//           {customer ? <UserRound size={15} /> : <Headphones size={15} />}
//         </div>

//         <div className={`min-w-0 ${customer ? "text-right" : ""}`}>
//           <div
//             className={`mb-1 flex flex-wrap items-center gap-2 ${customer ? "justify-end" : ""}`}
//           >
//             <span className="text-xs font-bold text-slate-800">
//               {customer ? "You" : activity.actorName || "OnlineShop4U Support"}
//             </span>
//             <time className="text-[10px] text-slate-400">
//               {formatDate(activity.createdAt)}
//             </time>
//           </div>

//           <div
//             className={`rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
//               customer
//                 ? "rounded-tr-sm bg-indigo-600 text-white"
//                 : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
//             }`}
//           >
//             <p className="whitespace-pre-wrap break-words">
//               {activity.message}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function ActivityEvent({ activity }) {
//   const Icon = eventIcon(activity.type);

//   return (
//     <div className="relative flex gap-3 pb-5 last:pb-0">
//       <div className="absolute bottom-0 left-[15px] top-8 w-px bg-slate-200 last:hidden" />
//       <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
//         <Icon size={14} />
//       </div>

//       <div className="min-w-0 flex-1 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-3">
//         <div className="flex flex-wrap items-center justify-between gap-2">
//           <p className="text-xs font-bold text-slate-700">
//             {eventLabel(activity)}
//           </p>
//           <time className="text-[10px] text-slate-400">
//             {formatDate(activity.createdAt)}
//           </time>
//         </div>

//         {activity.message && (
//           <p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-slate-600">
//             {activity.message}
//           </p>
//         )}

//         {activity.metadata?.oldStatus && activity.metadata?.newStatus && (
//           <p className="mt-1 text-[11px] text-slate-500">
//             {readable(activity.metadata.oldStatus)}{" "}
//             <span className="px-1 text-slate-300">→</span>
//             <span className="font-semibold text-slate-700">
//               {readable(activity.metadata.newStatus)}
//             </span>
//           </p>
//         )}

//         {activity.metadata?.oldPriority && activity.metadata?.newPriority && (
//           <p className="mt-1 text-[11px] text-slate-500">
//             {readable(activity.metadata.oldPriority)}{" "}
//             <span className="px-1 text-slate-300">→</span>
//             <span className="font-semibold text-slate-700">
//               {readable(activity.metadata.newPriority)}
//             </span>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default function CustomerSupportTicketDetails() {
//   const { id } = useParams();

//   const [ticket, setTicket] = useState(null);
//   const [activities, setActivities] = useState([]);
//   const [message, setMessage] = useState("");
//   const [activeTab, setActiveTab] = useState("conversation");
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");

//   const messageRef = useRef(null);

//   const load = useCallback(
//     async (silent = false) => {
//       try {
//         if (silent) setRefreshing(true);
//         else setLoading(true);

//         const data = await supportApi.get(id);
//         setTicket(data.ticket || data);
//         setActivities(Array.isArray(data.activities) ? data.activities : []);
//         setError("");
//       } catch (err) {
//         setError(
//           err.response?.data?.message ||
//             "Unable to load this support ticket. Please try again.",
//         );
//       } finally {
//         setLoading(false);
//         setRefreshing(false);
//       }
//     },
//     [id],
//   );

//   useEffect(() => {
//     load();
//   }, [load]);

//   // The customer portal must never display internal-only activities.
//   const visibleActivities = useMemo(
//     () =>
//       activities
//         .filter((activity) => activity.visibility === "customer")
//         .sort(
//           (a, b) =>
//             new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
//         ),
//     [activities],
//   );

//   const messages = useMemo(
//     () => visibleActivities.filter(isMessage),
//     [visibleActivities],
//   );

//   const events = useMemo(
//     () => visibleActivities.filter((activity) => !isMessage(activity)),
//     [visibleActivities],
//   );

//   const closed = ticket?.status === "closed";
//   const resolved = ticket?.status === "resolved";

//   const sendReply = async (event) => {
//     event.preventDefault();

//     const trimmedMessage = message.trim();
//     if (!trimmedMessage || sending || closed) return;

//     try {
//       setSending(true);
//       setError("");

//       await supportApi.reply(id, trimmedMessage);
//       setMessage("");
//       await load(true);
//       setActiveTab("conversation");
//     } catch (err) {
//       setError(err.response?.data?.message || "Unable to send your reply.");
//     } finally {
//       setSending(false);
//     }
//   };

//   if (loading) {
//     return (
//       <SupportShell
//         title="Ticket details"
//         description="View your support conversation and ticket progress."
//       >
//         <LoadingState />
//       </SupportShell>
//     );
//   }

//   if (!ticket) {
//     return (
//       <SupportShell
//         title="Ticket details"
//         description="Your support request could not be loaded."
//       >
//         <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
//           <ErrorNotice>{error || "Ticket not found."}</ErrorNotice>
//           <Link
//             to="/client/support/tickets"
//             className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-rose-700"
//           >
//             <ArrowLeft size={15} /> Back to tickets
//           </Link>
//         </div>
//       </SupportShell>
//     );
//   }

//   return (
//     <SupportShell
//       title="Support conversation"
//       description="Track your request, view updates and communicate with our support team."
//     >
//       <div className="space-y-5">
//         <Link
//           to="/client/support/tickets"
//           className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-indigo-600"
//         >
//           <ArrowLeft size={15} />
//           Back to my tickets
//         </Link>

//         {/* Ticket heading */}
//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 px-5 py-6 text-white sm:px-7">
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <div className="flex items-center gap-2 text-xs font-bold text-indigo-200">
//                 <Ticket size={15} />
//                 {ticket.caseId || "Support ticket"}
//               </div>

//               <span
//                 className={`rounded-full px-3 py-1 text-[10px] font-extrabold ring-1 ${
//                   statusStyles[ticket.status] || statusStyles.open
//                 }`}
//               >
//                 {readable(ticket.status)}
//               </span>
//             </div>

//             <h2 className="mt-4 max-w-3xl text-xl font-extrabold tracking-tight sm:text-2xl">
//               {ticket.subject}
//             </h2>

//             <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-indigo-200">
//               <span className="inline-flex items-center gap-1.5">
//                 <CalendarDays size={13} />
//                 Created {formatDate(ticket.createdAt)}
//               </span>
//               <span className="inline-flex items-center gap-1.5">
//                 <MessageCircle size={13} />
//                 {messages.length} replies
//               </span>
//             </div>
//           </div>

//           <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
//             <div className="min-w-0">
//               <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
//                 Your original request
//               </p>
//               <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
//                 {ticket.description || "No description provided."}
//               </p>
//             </div>

//             <div className="flex flex-wrap content-start gap-2 sm:justify-end">
//               <span
//                 className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-bold ${
//                   priorityStyles[ticket.priority] || priorityStyles.medium
//                 }`}
//               >
//                 <AlertCircle size={13} />
//                 {readable(ticket.priority || "medium")} priority
//               </span>

//               <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-[11px] font-bold text-slate-600">
//                 <Tag size={13} />
//                 {readable(ticket.category || "Other")}
//               </span>
//             </div>
//           </div>
//         </section>

//         {error && (
//           <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
//             <ErrorNotice>{error}</ErrorNotice>
//           </div>
//         )}

//         <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_285px]">
//           {/* Conversation and activity */}
//           <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//             <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
//               <div>
//                 <h3 className="text-sm font-extrabold text-slate-900">
//                   Ticket updates
//                 </h3>
//                 <p className="mt-1 text-[11px] text-slate-400">
//                   Messages and progress shared with you
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => load(true)}
//                 disabled={refreshing}
//                 className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
//               >
//                 <RefreshCw
//                   size={13}
//                   className={refreshing ? "animate-spin" : ""}
//                 />
//                 Refresh
//               </button>
//             </div>

//             <div className="flex gap-1 border-b border-slate-100 px-4 pt-3 sm:px-5">
//               <button
//                 type="button"
//                 onClick={() => setActiveTab("conversation")}
//                 className={`rounded-t-lg border-b-2 px-3 py-2.5 text-xs font-bold transition ${
//                   activeTab === "conversation"
//                     ? "border-indigo-600 text-indigo-700"
//                     : "border-transparent text-slate-400 hover:text-slate-700"
//                 }`}
//               >
//                 <span className="inline-flex items-center gap-2">
//                   <MessageCircle size={14} />
//                   Conversation ({messages.length})
//                 </span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setActiveTab("activity")}
//                 className={`rounded-t-lg border-b-2 px-3 py-2.5 text-xs font-bold transition ${
//                   activeTab === "activity"
//                     ? "border-indigo-600 text-indigo-700"
//                     : "border-transparent text-slate-400 hover:text-slate-700"
//                 }`}
//               >
//                 <span className="inline-flex items-center gap-2">
//                   <Activity size={14} />
//                   Activity ({events.length})
//                 </span>
//               </button>
//             </div>

//             {activeTab === "conversation" ? (
//               <div className="space-y-5 p-4 sm:p-6">
//                 {messages.length === 0 ? (
//                   <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
//                     <MessageCircle
//                       className="mx-auto text-slate-300"
//                       size={25}
//                     />
//                     <p className="mt-3 text-sm font-bold text-slate-700">
//                       No replies yet
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       Our support team will respond to your request here.
//                     </p>
//                   </div>
//                 ) : (
//                   messages.map((activity) => (
//                     <MessageBubble key={activity._id} activity={activity} />
//                   ))
//                 )}

//                 {ticket.resolution?.summary && (
//                   <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
//                     <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
//                       <CheckCircle2 size={16} />
//                       Resolution summary
//                     </div>
//                     <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-emerald-800">
//                       {ticket.resolution.summary}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <div className="p-4 sm:p-6">
//                 {events.length === 0 ? (
//                   <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
//                     <Activity className="mx-auto text-slate-300" size={25} />
//                     <p className="mt-3 text-sm font-bold text-slate-700">
//                       No activity updates
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       Ticket progress updates will appear here.
//                     </p>
//                   </div>
//                 ) : (
//                   <div>
//                     {events.map((activity) => (
//                       <ActivityEvent key={activity._id} activity={activity} />
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Reply composer */}
//             <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:p-5">
//               {closed ? (
//                 <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
//                   <ShieldCheck className="mt-0.5 text-slate-400" size={18} />
//                   <div>
//                     <p className="text-xs font-extrabold text-slate-700">
//                       This ticket is closed
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-slate-500">
//                       Replies are disabled for closed tickets. Please create a
//                       new support ticket if you need further assistance.
//                     </p>
//                     <Link
//                       to="/client/support/raise-ticket"
//                       className="mt-3 inline-flex text-xs font-bold text-indigo-600 hover:text-indigo-800"
//                     >
//                       Raise a new ticket →
//                     </Link>
//                   </div>
//                 </div>
//               ) : (
//                 <form onSubmit={sendReply}>
//                   <label
//                     htmlFor="support-reply"
//                     className="mb-2 block text-xs font-extrabold text-slate-800"
//                   >
//                     {resolved ? "Continue this conversation" : "Write a reply"}
//                   </label>

//                   <textarea
//                     ref={messageRef}
//                     id="support-reply"
//                     rows={4}
//                     maxLength={5000}
//                     value={message}
//                     onChange={(event) => setMessage(event.target.value)}
//                     placeholder="Describe your update or answer the support team's question..."
//                     className="w-full resize-y rounded-md border border-slate-300 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
//                   />

//                   <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
//                     <p className="text-[10px] text-slate-400">
//                       Do not share passwords, OTPs or sensitive account
//                       credentials.
//                     </p>

//                     <span className="text-[10px] tabular-nums text-slate-400">
//                       {message.length}/5000
//                     </span>
//                   </div>

//                   <div className="mt-3 flex justify-end">
//                     <button
//                       type="submit"
//                       disabled={!message.trim() || sending}
//                       className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       <Send size={14} />
//                       {sending ? "Sending reply..." : "Send reply"}
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </div>
//           </section>

//           {/* Ticket information */}
//           <aside className="space-y-4">
//             <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <h3 className="text-sm font-extrabold text-slate-900">
//                 Case information
//               </h3>

//               <div className="mt-4 space-y-4">
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Case ID
//                   </p>
//                   <p className="mt-1 break-all text-sm font-extrabold text-indigo-700">
//                     {ticket.caseId || "—"}
//                   </p>
//                 </div>

//                 <div className="border-t border-slate-100 pt-3">
//                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Current status
//                   </p>
//                   <div className="mt-2">
//                     <StatusPill status={ticket.status} />
//                   </div>
//                 </div>

//                 <div className="border-t border-slate-100 pt-3">
//                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Priority
//                   </p>
//                   <span
//                     className={`mt-2 inline-flex rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${
//                       priorityStyles[ticket.priority] || priorityStyles.medium
//                     }`}
//                   >
//                     {readable(ticket.priority || "medium")}
//                   </span>
//                 </div>

//                 <div className="border-t border-slate-100 pt-3">
//                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Category
//                   </p>
//                   <p className="mt-1 text-sm font-semibold text-slate-700">
//                     {readable(ticket.category || "Other")}
//                   </p>
//                 </div>

//                 <div className="border-t border-slate-100 pt-3">
//                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Created
//                   </p>
//                   <p className="mt-1 text-xs font-semibold text-slate-700">
//                     {formatDate(ticket.createdAt)}
//                   </p>
//                 </div>

//                 <div className="border-t border-slate-100 pt-3">
//                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                     Last updated
//                   </p>
//                   <p className="mt-1 text-xs font-semibold text-slate-700">
//                     {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
//                   </p>
//                 </div>
//               </div>
//             </section>

//             <section className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
//                 <ShieldCheck size={19} />
//               </div>
//               <h3 className="mt-3 text-sm font-extrabold text-slate-900">
//                 Secure support
//               </h3>
//               <p className="mt-1 text-xs leading-5 text-slate-500">
//                 Your support conversation is linked to your signed-in account.
//                 Never share passwords or OTPs with anyone.
//               </p>
//             </section>
//           </aside>
//         </div>
//       </div>
//     </SupportShell>
//   );
// }

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Activity,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Headphones,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
  Ticket,
  UserRound,
  Tag,
  Paperclip,
  X,
} from "lucide-react";

import supportApi from "../../../../../services/clientSupportApi";
import {
  ErrorNotice,
  LoadingState,
  StatusPill,
  SupportShell,
  formatDate,
} from "../../../../../Components/ClientSupportUI";

/* ----------------------------------
   CONSTANTS
---------------------------------- */

const STATUS = {
  open: "bg-blue-50 text-blue-800 border-blue-200",
  assigned: "bg-violet-50 text-violet-800 border-violet-200",
  in_progress: "bg-indigo-50 text-indigo-800 border-indigo-200",
  waiting_customer: "bg-amber-50 text-amber-800 border-amber-200",
  resolved: "bg-emerald-50 text-emerald-800 border-emerald-200",
  closed: "bg-slate-100 text-slate-700 border-slate-300",
};

const PRIORITY = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-sky-100 text-sky-800",
  high: "bg-orange-100 text-orange-800",
  urgent: "bg-rose-100 text-rose-800",
};

const readable = (value = "") =>
  String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

// const isCustomerMessage = (activity) => activity.actorRole === "customer";
const isCustomerMessage = (activity) => {
  const role = String(activity.actorRole || "").toLowerCase();

  return role === "customer";
};
const isReply = (activity) => activity.type === "customer_reply";

const activityLabels = {
  created: "Ticket created",
  assigned: "Support team assignment updated",
  status_changed: "Ticket status changed",
  priority_changed: "Ticket priority changed",
  updated: "Ticket details updated",
  resolved: "Ticket resolved",
  closed: "Ticket closed",
  reopened: "Ticket reopened",
  email_sent: "Email notification sent",
  email_failed: "Email notification failed",
};

const getActivityIcon = (type) => {
  switch (type) {
    case "created":
      return Ticket;
    case "resolved":
    case "closed":
      return CheckCircle2;
    case "reopened":
      return RefreshCw;
    case "assigned":
      return UserRound;
    case "status_changed":
    case "priority_changed":
      return Activity;
    default:
      return Clock3;
  }
};

/* ----------------------------------
   MESSAGE BUBBLE
---------------------------------- */

function MessageBubble({ activity }) {
  const customer = isCustomerMessage(activity);

  return (
    <div
      className={`flex w-full ${customer ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`flex max-w-[92%] items-end gap-2.5 sm:max-w-[80%] ${
          customer ? "flex-row-reverse" : ""
        }`}
      >
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
            customer
              ? "bg-indigo-100 text-indigo-800"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {customer ? <UserRound size={17} /> : <Headphones size={17} />}
        </div>

        <div className={`min-w-0 ${customer ? "text-right" : "text-left"}`}>
          <div
            className={`mb-1.5 flex flex-wrap items-center gap-2 ${
              customer ? "justify-end" : ""
            }`}
          >
            <span className="text-xs font-extrabold text-slate-900">
              {customer ? "You" : activity.actorName || "OnlineShop4U Support"}
            </span>

            <time className="text-[10px] font-medium text-slate-500">
              {formatDate(activity.createdAt)}
            </time>
          </div>

          <div
            className={`rounded-2xl px-4 py-3.5 text-sm leading-7 shadow-sm ${
              customer
                ? "rounded-tr-sm bg-indigo-700 text-white"
                : "rounded-tl-sm border border-slate-300 bg-white text-slate-800"
            }`}
          >
            <p className="whitespace-pre-wrap break-words">
              {activity.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------
   ACTIVITY TIMELINE
---------------------------------- */

function ActivityItem({ activity }) {
  const Icon = getActivityIcon(activity.type);

  return (
    <div className="relative flex gap-3 pb-5 last:pb-0">
      <div className="absolute bottom-0 left-4 top-9 w-px bg-slate-200" />

      <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-indigo-700 shadow-sm">
        <Icon size={15} />
      </div>

      <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-slate-900">
            {activityLabels[activity.type] ||
              readable(activity.type || "Ticket update")}
          </p>

          <time className="text-[10px] font-medium text-slate-500">
            {formatDate(activity.createdAt)}
          </time>
        </div>

        {activity.message && (
          <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-700">
            {activity.message}
          </p>
        )}

        {activity.metadata?.oldStatus && activity.metadata?.newStatus && (
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-md bg-slate-100 px-2 py-1 font-semibold text-slate-600">
              {readable(activity.metadata.oldStatus)}
            </span>
            <span className="text-slate-400">→</span>
            <span className="rounded-md bg-indigo-50 px-2 py-1 font-bold text-indigo-800">
              {readable(activity.metadata.newStatus)}
            </span>
          </div>
        )}

        {activity.metadata?.oldPriority && activity.metadata?.newPriority && (
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-md bg-slate-100 px-2 py-1 font-semibold text-slate-600">
              {readable(activity.metadata.oldPriority)}
            </span>
            <span className="text-slate-400">→</span>
            <span className="rounded-md bg-indigo-50 px-2 py-1 font-bold text-indigo-800">
              {readable(activity.metadata.newPriority)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------
   INFORMATION ROW
---------------------------------- */

function InfoRow({ label, children }) {
  return (
    <div className="border-b border-slate-200 py-3 last:border-0 last:pb-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <div className="mt-1.5 text-sm font-bold text-slate-800">{children}</div>
    </div>
  );
}

/* ----------------------------------
   MAIN COMPONENT
---------------------------------- */

export default function CustomerSupportTicketDetails() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [activities, setActivities] = useState([]);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("conversation");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(
    async (silent = false) => {
      try {
        if (silent) setRefreshing(true);
        else setLoading(true);

        const data = await supportApi.get(id);
        console.log("SUPPORT TICKET:", data.ticket || data);
        console.table(
          (data.activities || []).map((activity) => ({
            id: activity._id,
            type: activity.type,
            actorRole: activity.actorRole,
            actorName: activity.actorName,
            visibility: activity.visibility,
            message: activity.message,
            createdAt: activity.createdAt,
          })),
        );
        setTicket(data.ticket || data);
        setActivities(Array.isArray(data.activities) ? data.activities : []);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your support conversation.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [id],
  );

  useEffect(() => {
    load();
  }, [load]);

  /* ----------------------------------
     CUSTOMER-VISIBLE ACTIVITIES
  ---------------------------------- */

  const visibleActivities = useMemo(() => {
    return activities
      .filter((activity) => {
        const visibility = String(activity.visibility || "").toLowerCase();

        return ["customer", "public"].includes(visibility);
      })
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
  }, [activities]);

  const messages = useMemo(() => {
    return visibleActivities.filter((activity) => {
      const type = String(activity.type || "").toLowerCase();

      return [
        "customer_reply",
        "admin_reply",
        "support_reply",
        "super_admin_reply",
        "reply",
      ].includes(type);
    });
  }, [visibleActivities]);

  const events = useMemo(
    () => visibleActivities.filter((activity) => !messages.includes(activity)),
    [visibleActivities, messages],
  );

  // const messages = useMemo(
  //   () => visibleActivities.filter(isReply),
  //   [visibleActivities],
  // );

  // const events = useMemo(
  //   () => visibleActivities.filter((activity) => !isReply(activity)),
  //   [visibleActivities],
  // );

  const closed = ticket?.status === "closed";
  const resolved = ticket?.status === "resolved";

  /* ----------------------------------
     SEND REPLY
  ---------------------------------- */

  const sendReply = async (event) => {
    event.preventDefault();

    const trimmed = message.trim();

    if (!trimmed || sending || closed) return;

    try {
      setSending(true);
      setError("");

      await supportApi.reply(id, trimmed);

      setMessage("");
      setActiveTab("conversation");

      await load(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send your reply. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  /* ----------------------------------
     LOADING
  ---------------------------------- */

  if (loading) {
    return (
      <SupportShell
        title="Support conversation"
        description="View your support request and updates."
      >
        <LoadingState />
      </SupportShell>
    );
  }

  /* ----------------------------------
     ERROR
  ---------------------------------- */

  if (!ticket) {
    return (
      <SupportShell
        title="Support conversation"
        description="Unable to open your support request."
      >
        <div className="rounded-2xl border border-rose-300 bg-white p-6 shadow-sm">
          <ErrorNotice>{error || "Support ticket not found."}</ErrorNotice>

          <Link
            to="/client/support/tickets"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-800"
          >
            <ArrowLeft size={14} />
            Back to tickets
          </Link>
        </div>
      </SupportShell>
    );
  }

  /* ----------------------------------
     PAGE UI
  ---------------------------------- */

  return (
    <SupportShell
      title="Support conversation"
      description="Communicate with our support team and follow your ticket progress."
    >
      <div className="space-y-5">
        {/* BACK NAVIGATION */}

        <Link
          to="/client/support/tickets"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 transition hover:text-indigo-700"
        >
          <ArrowLeft size={15} />
          Back to my tickets
        </Link>

        {/* TICKET HEADER */}

        <section className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 px-5 py-6 sm:px-7 sm:py-7">
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl" />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-100">
                  <Ticket size={16} />
                  {ticket.caseId || "Support ticket"}
                </div>

                <span
                  className={`rounded-full border px-3 py-1.5 text-[10px] font-extrabold ${
                    STATUS[ticket.status] || STATUS.open
                  }`}
                >
                  {readable(ticket.status)}
                </span>
              </div>

              <h2 className="mt-5 max-w-3xl text-xl font-black leading-snug tracking-tight text-white sm:text-2xl">
                {ticket.subject}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-indigo-100">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={13} />
                  Created {formatDate(ticket.createdAt)}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle size={13} />
                  {messages.length} replies
                </span>
              </div>
            </div>
          </div>

          {/* ORIGINAL REQUEST */}

          <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:p-6">
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Original request
              </p>

              <p className="mt-2 whitespace-pre-wrap break-words text-sm font-medium leading-7 text-slate-800">
                {ticket.description || "No description provided."}
              </p>
            </div>

            <div className="flex flex-wrap content-start gap-2 sm:max-w-[200px] sm:justify-end">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-bold ${
                  PRIORITY[ticket.priority] || PRIORITY.medium
                }`}
              >
                <AlertCircle size={14} />
                {readable(ticket.priority || "medium")}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-[11px] font-bold text-slate-700">
                <Tag size={14} />
                {readable(ticket.category || "Other")}
              </span>
            </div>
          </div>
        </section>

        {/* ERROR NOTICE */}

        {error && (
          <div className="rounded-xl border border-rose-300 bg-rose-50 p-3.5">
            <ErrorNotice>{error}</ErrorNotice>
          </div>
        )}

        {/* MAIN CONTENT */}

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
          {/* CONVERSATION PANEL */}

          <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
            {/* PANEL HEADER */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-5">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-800">
                    <MessageCircle size={17} />
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Support messages
                    </h3>
                    <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                      Your conversation history
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => load(true)}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-[11px] font-bold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-800 disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            {/* TABS */}

            <div className="flex gap-2 border-b border-slate-200 px-4 pt-3 sm:px-5">
              <button
                type="button"
                onClick={() => setActiveTab("conversation")}
                className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-xs font-extrabold transition ${
                  activeTab === "conversation"
                    ? "border-indigo-700 text-indigo-800"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <MessageCircle size={14} />
                Conversation
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">
                  {messages.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("activity")}
                className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-xs font-extrabold transition ${
                  activeTab === "activity"
                    ? "border-indigo-700 text-indigo-800"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Activity size={14} />
                Activity
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">
                  {events.length}
                </span>
              </button>
            </div>

            {/* CONVERSATION CONTENT */}

            {activeTab === "conversation" ? (
              <div className="min-h-[300px] space-y-6 bg-slate-50/70 p-4 sm:p-6">
                {messages.length === 0 ? (
                  <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                      <MessageCircle size={25} />
                    </div>

                    <h4 className="mt-4 text-sm font-extrabold text-slate-900">
                      No replies yet
                    </h4>

                    <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-600">
                      Your support conversation will appear here when you or our
                      support team sends a message.
                    </p>
                  </div>
                ) : (
                  messages.map((activity) => (
                    <MessageBubble key={activity._id} activity={activity} />
                  ))
                )}

                {ticket.resolution?.summary && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900">
                      <CheckCircle2 size={17} />
                      Resolution summary
                    </div>

                    <p className="mt-2 whitespace-pre-wrap text-xs font-medium leading-6 text-emerald-900">
                      {ticket.resolution.summary}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="min-h-[300px] bg-slate-50/70 p-4 sm:p-6">
                {events.length === 0 ? (
                  <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                    <Activity className="mx-auto text-slate-400" size={26} />
                    <p className="mt-3 text-sm font-extrabold text-slate-900">
                      No activity available
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Customer-visible ticket updates will appear here.
                    </p>
                  </div>
                ) : (
                  events.map((activity) => (
                    <ActivityItem key={activity._id} activity={activity} />
                  ))
                )}
              </div>
            )}

            {/* REPLY INPUT */}

            <div className="border-t border-slate-200 bg-white p-4 sm:p-5">
              {closed ? (
                <div className="flex items-start gap-3 rounded-xl border border-slate-300 bg-slate-50 p-4">
                  <ShieldCheck size={19} className="mt-0.5 text-slate-500" />

                  <div>
                    <p className="text-xs font-extrabold text-slate-900">
                      This ticket is closed
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Replies are disabled for this ticket. Create a new support
                      request if you need additional assistance.
                    </p>

                    <Link
                      to="/client/support/raise-ticket"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-indigo-700 hover:text-indigo-900"
                    >
                      Create new ticket
                      <ArrowLeft className="rotate-180" size={13} />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={sendReply}>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <label
                      htmlFor="support-message"
                      className="text-sm font-extrabold text-slate-900"
                    >
                      {resolved ? "Continue conversation" : "Write a reply"}
                    </label>

                    <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600">
                      {message.length}/5000
                    </span>
                  </div>

                  <div className="rounded-xl border-2 border-slate-300 bg-white transition focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-100">
                    <textarea
                      id="support-message"
                      rows={5}
                      maxLength={5000}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Type your message here. Explain your issue or share an update..."
                      className="block w-full resize-y rounded-xl border-0 bg-transparent px-4 py-4 text-sm font-medium leading-7 text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-500 focus:ring-0"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-3 py-2.5">
                      <div className="flex items-center gap-2 text-[10px] font-medium text-slate-600">
                        <ShieldCheck size={14} className="text-emerald-700" />
                        Never share passwords or OTPs.
                      </div>

                      <button
                        type="button"
                        onClick={() => setMessage("")}
                        disabled={!message || sending}
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-rose-700 disabled:opacity-40"
                      >
                        <X size={12} />
                        Clear
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[10px] font-medium text-slate-500">
                      Your reply will be added to this support conversation.
                    </p>

                    <button
                      type="submit"
                      disabled={!message.trim() || sending}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-xs font-extrabold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"
                    >
                      <Send size={14} />
                      {sending ? "Sending..." : "Send message"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>

          {/* SIDEBAR */}

          <aside className="space-y-4">
            <section className="rounded-2xl border border-slate-300 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-800">
                  <Ticket size={17} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Case information
                  </h3>
                  <p className="text-[10px] font-medium text-slate-500">
                    Ticket details
                  </p>
                </div>
              </div>

              <div className="mt-2">
                <InfoRow label="Case ID">
                  <span className="break-all text-indigo-800">
                    {ticket.caseId || "—"}
                  </span>
                </InfoRow>

                <InfoRow label="Status">
                  <StatusPill status={ticket.status} />
                </InfoRow>

                <InfoRow label="Priority">
                  <span
                    className={`inline-flex rounded-lg px-2.5 py-1.5 text-[11px] ${PRIORITY[ticket.priority] || PRIORITY.medium}`}
                  >
                    {readable(ticket.priority || "medium")}
                  </span>
                </InfoRow>

                <InfoRow label="Category">
                  {readable(ticket.category || "Other")}
                </InfoRow>

                <InfoRow label="Created date">
                  {formatDate(ticket.createdAt)}
                </InfoRow>

                <InfoRow label="Last updated">
                  {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
                </InfoRow>
              </div>
            </section>

            {/* SUPPORT HELP CARD */}

            <section className="overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 p-4 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Headphones size={20} />
                </div>

                <h3 className="mt-3 text-sm font-extrabold">
                  Need more assistance?
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-indigo-100">
                  Our support team is here to help you with your store.
                </p>
              </div>

              <div className="p-4">
                <Link
                  to="/client/support/raise-ticket"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-3 py-2.5 text-xs font-extrabold text-indigo-800 transition hover:bg-indigo-100"
                >
                  <Ticket size={14} />
                  Raise another ticket
                </Link>
              </div>
            </section>

            {/* SECURITY CARD */}

            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-900">
                <ShieldCheck size={19} />
                <h3 className="text-xs font-extrabold">Secure communication</h3>
              </div>

              <p className="mt-2 text-[11px] font-medium leading-6 text-emerald-900">
                Your support messages are linked to your account. Never disclose
                passwords, OTPs or confidential payment details.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </SupportShell>
  );
}
