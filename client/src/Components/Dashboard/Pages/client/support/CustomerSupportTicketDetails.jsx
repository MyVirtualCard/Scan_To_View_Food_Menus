// import React, { useCallback, useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   CheckCircle2,
//   MessageCircle,
//   Send,
//   ShieldCheck,
// } from "lucide-react";
// import supportApi from "../../../../../services/clientSupportApi";
// import {
//   ErrorNotice,
//   LoadingState,
//   StatusPill,
//   SupportShell,
//   formatDate,
// } from "../../../../../Components/ClientSupportUI";

// export default function CustomerSupportTicketDetails() {
//   const { id } = useParams();
//   const [ticket, setTicket] = useState(null);
//   const [activities, setActivities] = useState([]);
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState("");

//   const load = useCallback(async () => {
//     try {
//       const data = await supportApi.get(id);
//       setTicket(data.ticket || data);
//       setActivities(data.activities || []);
//       setError("");
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Unable to find this support ticket.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [id]);
//   useEffect(() => {
//     load();
//   }, [load]);

//   const sendReply = async (e) => {
//     e.preventDefault();
//     if (!message.trim()) return;
//     setSending(true);
//     setError("");
//     try {
//       await supportApi.reply(id, message.trim());
//       setMessage("");
//       await load();
//     } catch (err) {
//       setError(err.response?.data?.message || "Unable to send your reply.");
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <SupportShell
//       title="Ticket details"
//       description="Follow the updates and reply to your OnlineShop4U support team."
//     >
//       <Link
//         to="/client/support/tickets"
//         className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold text-[#927f97] hover:text-[#c13d91]"
//       >
//         <ArrowLeft size={14} /> Back to my tickets
//       </Link>
//       {loading ? (
//         <LoadingState />
//       ) : error && !ticket ? (
//         <ErrorNotice>{error}</ErrorNotice>
//       ) : (
//         ticket && (
//           <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
//             <section className="overflow-hidden rounded-2xl border border-[#f0dce9] bg-white shadow-sm">
//               <div className="border-b border-[#f4edf3] p-5 sm:p-6">
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="text-[10px] font-black tracking-wide text-[#c13d91]">
//                     {ticket.caseId}
//                   </span>
//                   <StatusPill status={ticket.status} />
//                 </div>
//                 <h2 className="mt-2 text-lg font-black text-[#49334b]">
//                   {ticket.subject}
//                 </h2>
//                 <p className="mt-1 text-[10px] text-[#a092a4]">
//                   Submitted {formatDate(ticket.createdAt)}
//                 </p>
//                 <p className="mt-4 whitespace-pre-wrap rounded-xl bg-[#fbf8fb] p-4 text-xs leading-6 text-[#77677d]">
//                   {ticket.description}
//                 </p>
//               </div>
//               <div className="p-5 sm:p-6">
//                 <div className="mb-4 flex items-center gap-2">
//                   <MessageCircle size={16} className="text-[#d83291]" />
//                   <h3 className="text-sm font-extrabold text-[#49334b]">
//                     Conversation & updates
//                   </h3>
//                 </div>
//                 <div className="space-y-3">
//                   {activities.length === 0 ? (
//                     <p className="rounded-xl bg-[#fbf8fb] p-4 text-xs text-[#a092a4]">
//                       No customer-visible updates yet. Our team will post
//                       updates here.
//                     </p>
//                   ) : (
//                     activities
//                       .filter((a) => a.visibility === "customer")
//                       .map((activity) => (
//                         <div
//                           key={activity._id}
//                           className="rounded-xl border border-[#f0e8f0] p-3.5"
//                         >
//                           <div className="flex flex-wrap items-center justify-between gap-2">
//                             <p className="text-[11px] font-extrabold text-[#49334b]">
//                               {activity.actorName || "OnlineShop4U Support"}
//                             </p>
//                             <time className="text-[9px] text-[#a092a4]">
//                               {formatDate(activity.createdAt)}
//                             </time>
//                           </div>
//                           <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-[#77677d]">
//                             {activity.message}
//                           </p>
//                         </div>
//                       ))
//                   )}
//                   {ticket.resolution?.summary && (
//                     <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
//                       <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
//                         <CheckCircle2 size={15} /> Resolution summary
//                       </div>
//                       <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-emerald-800">
//                         {ticket.resolution.summary}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//                 {ticket.status !== "closed" ? (
//                   <form
//                     onSubmit={sendReply}
//                     className="mt-5 border-t border-[#f4edf3] pt-5"
//                   >
//                     <label className="mb-2 block text-[11px] font-extrabold text-[#6f5e75]">
//                       Reply to support
//                     </label>
//                     <textarea
//                       rows={4}
//                       value={message}
//                       onChange={(e) => setMessage(e.target.value)}
//                       maxLength={5000}
//                       placeholder="Add details or answer the support team's question..."
//                       className="w-full resize-y rounded-xl border border-[#e9dce9] p-3 text-xs outline-none focus:border-[#d83291] focus:ring-4 focus:ring-pink-100"
//                     />
//                     {error && (
//                       <div className="mt-2">
//                         <ErrorNotice>{error}</ErrorNotice>
//                       </div>
//                     )}
//                     <div className="mt-3 flex justify-end">
//                       <button
//                         disabled={!message.trim() || sending}
//                         className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-4 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
//                       >
//                         <Send size={13} />
//                         {sending ? "Sending..." : "Send reply"}
//                       </button>
//                     </div>
//                   </form>
//                 ) : (
//                   <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
//                     This case is closed. If the issue continues, please raise a
//                     new ticket.
//                   </div>
//                 )}
//               </div>
//             </section>
//             <aside className="space-y-3">
//               <div className="rounded-2xl border border-[#f0dce9] bg-white p-4 shadow-sm">
//                 <p className="text-[9px] font-black uppercase tracking-wider text-[#a092a4]">
//                   Case information
//                 </p>
//                 <div className="mt-3 space-y-3">
//                   <div>
//                     <p className="text-[9px] text-[#a092a4]">Case ID</p>
//                     <p className="mt-1 break-all text-xs font-black text-[#c13d91]">
//                       {ticket.caseId}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-[9px] text-[#a092a4]">Status</p>
//                     <div className="mt-1">
//                       <StatusPill status={ticket.status} />
//                     </div>
//                   </div>
//                   <div>
//                     <p className="text-[9px] text-[#a092a4]">Category</p>
//                     <p className="mt-1 text-xs font-bold capitalize text-[#49334b]">
//                       {ticket.category?.replaceAll("_", " ")}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-[9px] text-[#a092a4]">Priority</p>
//                     <p className="mt-1 text-xs font-bold capitalize text-[#49334b]">
//                       {ticket.priority}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-[9px] text-[#a092a4]">Last updated</p>
//                     <p className="mt-1 text-xs font-bold text-[#49334b]">
//                       {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//               <div className="rounded-2xl border border-[#eee3ef] bg-gradient-to-br from-white to-[#fff5fa] p-4">
//                 <ShieldCheck size={18} className="text-[#c13d91]" />
//                 <p className="mt-2 text-xs font-extrabold text-[#49334b]">
//                   Your account is protected
//                 </p>
//                 <p className="mt-1 text-[10px] leading-5 text-[#9b8da0]">
//                   Only tickets linked to your signed-in store account should be
//                   visible here. Never share passwords or OTPs in replies.
//                 </p>
//               </div>
//             </aside>
//           </div>
//         )
//       )}
//     </SupportShell>
//   );
// }

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Headphones,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
  Ticket,
  UserRound,
  Activity,
  AlertCircle,
  CalendarDays,
  Tag,
} from "lucide-react";

import supportApi from "../../../../../services/clientSupportApi";
import {
  ErrorNotice,
  LoadingState,
  StatusPill,
  SupportShell,
  formatDate,
} from "../../../../../Components/ClientSupportUI";

const statusStyles = {
  open: "bg-blue-50 text-blue-700 ring-blue-200",
  assigned: "bg-violet-50 text-violet-700 ring-violet-200",
  in_progress: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  waiting_customer: "bg-amber-50 text-amber-700 ring-amber-200",
  resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  closed: "bg-slate-100 text-slate-600 ring-slate-200",
};

const priorityStyles = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-sky-50 text-sky-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-rose-50 text-rose-700",
};

const readable = (value = "") =>
  String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const isCustomerMessage = (activity) =>
  activity.type === "customer_reply" && activity.actorRole === "customer";

const isSupportMessage = (activity) =>
  activity.type === "customer_reply" && activity.actorRole !== "customer";

const isMessage = (activity) => activity.type === "customer_reply";

const eventIcon = (type) => {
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
      return Activity;
    default:
      return Clock3;
  }
};

const eventLabel = (activity) => {
  const labels = {
    created: "Ticket created",
    assigned: "Support team assignment updated",
    status_changed: "Ticket status updated",
    priority_changed: "Priority updated",
    updated: "Ticket details updated",
    resolved: "Ticket resolved",
    closed: "Ticket closed",
    reopened: "Ticket reopened",
    email_sent: "Email notification sent",
    email_failed: "Email notification failed",
  };

  return labels[activity.type] || readable(activity.type || "Ticket update");
};

function MessageBubble({ activity }) {
  const customer = isCustomerMessage(activity);

  return (
    <div className={`flex ${customer ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[88%] gap-2.5 sm:max-w-[78%] ${customer ? "flex-row-reverse" : ""}`}
      >
        <div
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
            customer
              ? "bg-indigo-100 text-indigo-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {customer ? <UserRound size={15} /> : <Headphones size={15} />}
        </div>

        <div className={`min-w-0 ${customer ? "text-right" : ""}`}>
          <div
            className={`mb-1 flex flex-wrap items-center gap-2 ${customer ? "justify-end" : ""}`}
          >
            <span className="text-xs font-bold text-slate-800">
              {customer ? "You" : activity.actorName || "OnlineShop4U Support"}
            </span>
            <time className="text-[10px] text-slate-400">
              {formatDate(activity.createdAt)}
            </time>
          </div>

          <div
            className={`rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
              customer
                ? "rounded-tr-sm bg-indigo-600 text-white"
                : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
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

function ActivityEvent({ activity }) {
  const Icon = eventIcon(activity.type);

  return (
    <div className="relative flex gap-3 pb-5 last:pb-0">
      <div className="absolute bottom-0 left-[15px] top-8 w-px bg-slate-200 last:hidden" />
      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
        <Icon size={14} />
      </div>

      <div className="min-w-0 flex-1 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-slate-700">
            {eventLabel(activity)}
          </p>
          <time className="text-[10px] text-slate-400">
            {formatDate(activity.createdAt)}
          </time>
        </div>

        {activity.message && (
          <p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-slate-600">
            {activity.message}
          </p>
        )}

        {activity.metadata?.oldStatus && activity.metadata?.newStatus && (
          <p className="mt-1 text-[11px] text-slate-500">
            {readable(activity.metadata.oldStatus)}{" "}
            <span className="px-1 text-slate-300">→</span>
            <span className="font-semibold text-slate-700">
              {readable(activity.metadata.newStatus)}
            </span>
          </p>
        )}

        {activity.metadata?.oldPriority && activity.metadata?.newPriority && (
          <p className="mt-1 text-[11px] text-slate-500">
            {readable(activity.metadata.oldPriority)}{" "}
            <span className="px-1 text-slate-300">→</span>
            <span className="font-semibold text-slate-700">
              {readable(activity.metadata.newPriority)}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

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

  const messageRef = useRef(null);

  const load = useCallback(
    async (silent = false) => {
      try {
        if (silent) setRefreshing(true);
        else setLoading(true);

        const data = await supportApi.get(id);
        setTicket(data.ticket || data);
        setActivities(Array.isArray(data.activities) ? data.activities : []);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load this support ticket. Please try again.",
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

  // The customer portal must never display internal-only activities.
  const visibleActivities = useMemo(
    () =>
      activities
        .filter((activity) => activity.visibility === "customer")
        .sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        ),
    [activities],
  );

  const messages = useMemo(
    () => visibleActivities.filter(isMessage),
    [visibleActivities],
  );

  const events = useMemo(
    () => visibleActivities.filter((activity) => !isMessage(activity)),
    [visibleActivities],
  );

  const closed = ticket?.status === "closed";
  const resolved = ticket?.status === "resolved";

  const sendReply = async (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();
    if (!trimmedMessage || sending || closed) return;

    try {
      setSending(true);
      setError("");

      await supportApi.reply(id, trimmedMessage);
      setMessage("");
      await load(true);
      setActiveTab("conversation");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send your reply.");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <SupportShell
        title="Ticket details"
        description="View your support conversation and ticket progress."
      >
        <LoadingState />
      </SupportShell>
    );
  }

  if (!ticket) {
    return (
      <SupportShell
        title="Ticket details"
        description="Your support request could not be loaded."
      >
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <ErrorNotice>{error || "Ticket not found."}</ErrorNotice>
          <Link
            to="/client/support/tickets"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-rose-700"
          >
            <ArrowLeft size={15} /> Back to tickets
          </Link>
        </div>
      </SupportShell>
    );
  }

  return (
    <SupportShell
      title="Support conversation"
      description="Track your request, view updates and communicate with our support team."
    >
      <div className="space-y-5">
        <Link
          to="/client/support/tickets"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-indigo-600"
        >
          <ArrowLeft size={15} />
          Back to my tickets
        </Link>

        {/* Ticket heading */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 px-5 py-6 text-white sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-200">
                <Ticket size={15} />
                {ticket.caseId || "Support ticket"}
              </div>

              <span
                className={`rounded-full px-3 py-1 text-[10px] font-extrabold ring-1 ${
                  statusStyles[ticket.status] || statusStyles.open
                }`}
              >
                {readable(ticket.status)}
              </span>
            </div>

            <h2 className="mt-4 max-w-3xl text-xl font-extrabold tracking-tight sm:text-2xl">
              {ticket.subject}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-indigo-200">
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

          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Your original request
              </p>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                {ticket.description || "No description provided."}
              </p>
            </div>

            <div className="flex flex-wrap content-start gap-2 sm:justify-end">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-bold ${
                  priorityStyles[ticket.priority] || priorityStyles.medium
                }`}
              >
                <AlertCircle size={13} />
                {readable(ticket.priority || "medium")} priority
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-[11px] font-bold text-slate-600">
                <Tag size={13} />
                {readable(ticket.category || "Other")}
              </span>
            </div>
          </div>
        </section>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
            <ErrorNotice>{error}</ErrorNotice>
          </div>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_285px]">
          {/* Conversation and activity */}
          <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Ticket updates
                </h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  Messages and progress shared with you
                </p>
              </div>

              <button
                type="button"
                onClick={() => load(true)}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            <div className="flex gap-1 border-b border-slate-100 px-4 pt-3 sm:px-5">
              <button
                type="button"
                onClick={() => setActiveTab("conversation")}
                className={`rounded-t-lg border-b-2 px-3 py-2.5 text-xs font-bold transition ${
                  activeTab === "conversation"
                    ? "border-indigo-600 text-indigo-700"
                    : "border-transparent text-slate-400 hover:text-slate-700"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={14} />
                  Conversation ({messages.length})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("activity")}
                className={`rounded-t-lg border-b-2 px-3 py-2.5 text-xs font-bold transition ${
                  activeTab === "activity"
                    ? "border-indigo-600 text-indigo-700"
                    : "border-transparent text-slate-400 hover:text-slate-700"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Activity size={14} />
                  Activity ({events.length})
                </span>
              </button>
            </div>

            {activeTab === "conversation" ? (
              <div className="space-y-5 p-4 sm:p-6">
                {messages.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
                    <MessageCircle
                      className="mx-auto text-slate-300"
                      size={25}
                    />
                    <p className="mt-3 text-sm font-bold text-slate-700">
                      No replies yet
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Our support team will respond to your request here.
                    </p>
                  </div>
                ) : (
                  messages.map((activity) => (
                    <MessageBubble key={activity._id} activity={activity} />
                  ))
                )}

                {ticket.resolution?.summary && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
                      <CheckCircle2 size={16} />
                      Resolution summary
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-emerald-800">
                      {ticket.resolution.summary}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 sm:p-6">
                {events.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
                    <Activity className="mx-auto text-slate-300" size={25} />
                    <p className="mt-3 text-sm font-bold text-slate-700">
                      No activity updates
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Ticket progress updates will appear here.
                    </p>
                  </div>
                ) : (
                  <div>
                    {events.map((activity) => (
                      <ActivityEvent key={activity._id} activity={activity} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Reply composer */}
            <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              {closed ? (
                <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <ShieldCheck className="mt-0.5 text-slate-400" size={18} />
                  <div>
                    <p className="text-xs font-extrabold text-slate-700">
                      This ticket is closed
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Replies are disabled for closed tickets. Please create a
                      new support ticket if you need further assistance.
                    </p>
                    <Link
                      to="/client/support/raise-ticket"
                      className="mt-3 inline-flex text-xs font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      Raise a new ticket →
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={sendReply}>
                  <label
                    htmlFor="support-reply"
                    className="mb-2 block text-xs font-extrabold text-slate-800"
                  >
                    {resolved ? "Continue this conversation" : "Write a reply"}
                  </label>

                  <textarea
                    ref={messageRef}
                    id="support-reply"
                    rows={4}
                    maxLength={5000}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Describe your update or answer the support team's question..."
                    className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
                  />

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[10px] text-slate-400">
                      Do not share passwords, OTPs or sensitive account
                      credentials.
                    </p>

                    <span className="text-[10px] tabular-nums text-slate-400">
                      {message.length}/5000
                    </span>
                  </div>

                  <div className="mt-3 flex justify-end">
                    <button
                      type="submit"
                      disabled={!message.trim() || sending}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send size={14} />
                      {sending ? "Sending reply..." : "Send reply"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>

          {/* Ticket information */}
          <aside className="space-y-4">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900">
                Case information
              </h3>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Case ID
                  </p>
                  <p className="mt-1 break-all text-sm font-extrabold text-indigo-700">
                    {ticket.caseId || "—"}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Current status
                  </p>
                  <div className="mt-2">
                    <StatusPill status={ticket.status} />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Priority
                  </p>
                  <span
                    className={`mt-2 inline-flex rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${
                      priorityStyles[ticket.priority] || priorityStyles.medium
                    }`}
                  >
                    {readable(ticket.priority || "medium")}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Category
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {readable(ticket.category || "Other")}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Created
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(ticket.createdAt)}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Last updated
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <ShieldCheck size={19} />
              </div>
              <h3 className="mt-3 text-sm font-extrabold text-slate-900">
                Secure support
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Your support conversation is linked to your signed-in account.
                Never share passwords or OTPs with anyone.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </SupportShell>
  );
}
