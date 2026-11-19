// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { ArrowRight, Search, Ticket } from "lucide-react";
// import supportApi from "../../../../../services/clientSupportApi";
// import {
//   EmptyState,
//   ErrorNotice,
//   LoadingState,
//   StatusPill,
//   SupportShell,
//   formatDate,
// } from "../../../../../Components/ClientSupportUI";

// export default function MySupportTickets() {
//   const [tickets, setTickets] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("");
//   useEffect(() => {
//     let alive = true;
//     setLoading(true);
//     supportApi
//       .list({
//         page: 1,
//         limit: 50,
//         ...(status && { status }),
//         ...(search.trim() && { search: search.trim() }),
//       })
//       .then((data) => {
//         if (alive) setTickets(data.tickets || []);
//       })
//       .catch((err) => {
//         if (alive)
//           setError(
//             err.response?.data?.message || "Unable to load your tickets.",
//           );
//       })
//       .finally(() => {
//         if (alive) setLoading(false);
//       });
//     return () => {
//       alive = false;
//     };
//   }, [status, search]);

//   return (
//     <SupportShell
//       title="My support tickets"
//       description="See every request you have submitted, check the latest status and continue the conversation."
//     >
//       <div className="overflow-hidden rounded-2xl border border-[#f0dce9] bg-white shadow-sm">
//         <div className="flex flex-col gap-3 border-b border-[#f4edf3] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
//           <div>
//             <h2 className="text-sm font-extrabold text-[#49334b]">
//               Your cases
//             </h2>
//             <p className="mt-1 text-[10px] text-[#a092a4]">
//               Case ID is your reference when contacting support.
//             </p>
//           </div>
//           <div className="flex flex-wrap gap-2">
//             <div className="relative min-w-0 flex-1 sm:w-52 sm:flex-none">
//               <Search
//                 size={14}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aa9aac]"
//               />
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search case or subject"
//                 className="h-9 w-full rounded-lg border border-[#eadce9] pl-9 pr-3 text-[11px] outline-none focus:border-[#d83291]"
//               />
//             </div>
//             <select
//               value={status}
//               onChange={(e) => setStatus(e.target.value)}
//               className="h-9 rounded-lg border border-[#eadce9] bg-white px-3 text-[11px] text-[#6f5e75] outline-none"
//             >
//               <option value="">All statuses</option>
//               <option value="open">Open</option>
//               <option value="assigned">Assigned</option>
//               <option value="in_progress">In progress</option>
//               <option value="waiting_customer">Waiting for you</option>
//               <option value="resolved">Resolved</option>
//               <option value="closed">Closed</option>
//             </select>
//           </div>
//         </div>
//         {error ? (
//           <div className="p-4">
//             <ErrorNotice>{error}</ErrorNotice>
//           </div>
//         ) : loading ? (
//           <LoadingState />
//         ) : tickets.length === 0 ? (
//           <div className="p-4">
//             <EmptyState
//               title="No matching tickets"
//               description="Try another filter or raise a new support request."
//               action="Raise a ticket"
//               to="/client/support/raise-ticket"
//             />
//           </div>
//         ) : (
//           <div className="divide-y divide-[#f4edf3]">
//             {tickets.map((ticket) => (
//               <Link
//                 key={ticket._id}
//                 to={`/client/support/tickets/${ticket._id}`}
//                 className="flex flex-col gap-3 p-4 transition hover:bg-[#fffafd] sm:flex-row sm:items-center sm:justify-between sm:px-5"
//               >
//                 <div className="min-w-0 flex-1">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <span className="text-[10px] font-black tracking-wide text-[#c13d91]">
//                       {ticket.caseId}
//                     </span>
//                     <StatusPill status={ticket.status} />
//                   </div>
//                   <h3 className="mt-1 truncate text-xs font-extrabold text-[#49334b]">
//                     {ticket.subject}
//                   </h3>
//                   <p className="mt-1 text-[10px] text-[#a092a4]">
//                     Created {formatDate(ticket.createdAt)} · Updated{" "}
//                     {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
//                   </p>
//                 </div>
//                 <span className="inline-flex items-center gap-2 text-[10px] font-extrabold text-[#c13d91]">
//                   View conversation <ArrowRight size={13} />
//                 </span>
//               </Link>
//             ))}
//           </div>
//         )}
//         <div className="flex items-center justify-between border-t border-[#f4edf3] bg-[#fdfafd] px-4 py-3">
//           <span className="text-[10px] text-[#a092a4]">
//             {tickets.length} ticket(s) shown
//           </span>
//           <Link
//             to="/client/support/raise-ticket"
//             className="text-[10px] font-extrabold text-[#c13d91]"
//           >
//             + New ticket
//           </Link>
//         </div>
//       </div>
//     </SupportShell>
//   );
// }

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FilePlus2,
  Headphones,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Ticket,
  X,
  AlertCircle,
} from "lucide-react";

import supportApi from "../../../../../services/clientSupportApi";
import {
  EmptyState,
  ErrorNotice,
  LoadingState,
  StatusPill,
  SupportShell,
  formatDate,
} from "../../../../../Components/ClientSupportUI";

const statusConfig = {
  open: {
    label: "Open",
    dot: "bg-blue-500",
    color: "bg-blue-50 text-blue-700 ring-blue-200",
  },
  assigned: {
    label: "Assigned",
    dot: "bg-violet-500",
    color: "bg-violet-50 text-violet-700 ring-violet-200",
  },
  in_progress: {
    label: "In progress",
    dot: "bg-indigo-500",
    color: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  },
  waiting_customer: {
    label: "Waiting for you",
    dot: "bg-amber-500",
    color: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  resolved: {
    label: "Resolved",
    dot: "bg-emerald-500",
    color: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  closed: {
    label: "Closed",
    dot: "bg-slate-400",
    color: "bg-slate-100 text-slate-600 ring-slate-200",
  },
};

const priorityConfig = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-sky-50 text-sky-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-rose-50 text-rose-700",
};

const readable = (value = "") =>
  String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const filters = [
  { label: "All tickets", value: "" },
  { label: "Open", value: "open" },
  { label: "Assigned", value: "assigned" },
  { label: "In progress", value: "in_progress" },
  { label: "Waiting for you", value: "waiting_customer" },
  { label: "Resolved", value: "resolved" },
  { label: "Closed", value: "closed" },
];

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}
        >
          <Icon size={19} />
        </div>
        <span className="text-2xl font-black tracking-tight text-slate-900">
          {value}
        </span>
      </div>
      <p className="mt-3 text-[11px] font-semibold text-slate-500">{label}</p>
    </div>
  );
}

function TicketCard({ ticket }) {
  const status = statusConfig[ticket.status] || statusConfig.open;
  const priority = priorityConfig[ticket.priority] || priorityConfig.medium;

  return (
    <Link
      to={`/client/support/tickets/${ticket._id}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[10px] font-black tracking-wide text-indigo-700">
            {ticket.caseId || "Support case"}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ${status.color}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        <span
          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold ${priority}`}
        >
          {readable(ticket.priority || "medium")}
        </span>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition group-hover:bg-indigo-100 group-hover:text-indigo-700">
          <Ticket size={18} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-extrabold text-slate-900 transition group-hover:text-indigo-700">
            {ticket.subject || "Untitled support request"}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
            {ticket.description || "No additional description provided."}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={12} />
            {formatDate(ticket.createdAt)}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Activity size={12} />
            Updated {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-600 transition group-hover:gap-2.5">
          View conversation
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export default function MySupportTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const fetchTickets = useCallback(
    async (silent = false) => {
      try {
        if (silent) setRefreshing(true);
        else setLoading(true);

        setError("");

        const data = await supportApi.list({
          page: 1,
          limit: 50,
          ...(status && { status }),
          ...(search.trim() && { search: search.trim() }),
        });

        setTickets(Array.isArray(data.tickets) ? data.tickets : []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your support tickets.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [status, search],
  );

  // Debounce search so the API is not called for every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      active: tickets.filter((ticket) =>
        ["open", "assigned", "in_progress"].includes(ticket.status),
      ).length,
      waiting: tickets.filter((ticket) => ticket.status === "waiting_customer")
        .length,
      resolved: tickets.filter((ticket) =>
        ["resolved", "closed"].includes(ticket.status),
      ).length,
    };
  }, [tickets]);

  const hasFilters = Boolean(searchInput || status);

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setStatus("");
  };

  return (
    <SupportShell
      title="My support tickets"
      description="Manage your requests, follow support progress and continue conversations with our team."
    >
      <div className="space-y-5">
        {/* Page heading */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 p-5 text-white shadow-lg shadow-indigo-950/10 sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-1/3 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-indigo-100">
                <Headphones size={13} />
                CUSTOMER SUPPORT CENTER
              </div>

              <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                We're here to help.
              </h2>

              <p className="mt-2 max-w-lg text-xs leading-6 text-indigo-100/80 sm:text-sm">
                Track every support request in one place. Check updates, reply
                to our team and stay informed until your issue is resolved.
              </p>
            </div>

            <Link
              to="/client/support/raise-ticket"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-indigo-800 shadow-lg transition hover:bg-indigo-50"
            >
              <FilePlus2 size={16} />
              Create new ticket
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <StatCard
            icon={Ticket}
            label="Tickets shown"
            value={stats.total}
            color="bg-indigo-50 text-indigo-700"
          />
          <StatCard
            icon={Activity}
            label="Active requests"
            value={stats.active}
            color="bg-blue-50 text-blue-700"
          />
          <StatCard
            icon={Clock3}
            label="Waiting for your reply"
            value={stats.waiting}
            color="bg-amber-50 text-amber-700"
          />
          <StatCard
            icon={CheckCircle2}
            label="Resolved / closed"
            value={stats.resolved}
            color="bg-emerald-50 text-emerald-700"
          />
        </section>

        {/* Ticket collection */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <Ticket size={17} className="text-indigo-600" />
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Your support cases
                  </h2>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">
                  Use your case ID as a reference when contacting support.
                </p>
              </div>

              <button
                type="button"
                onClick={() => fetchTickets(true)}
                disabled={loading || refreshing}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            {/* Search */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search by case ID or subject..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
                />

                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            {/* Status filters */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {filters.map((filter) => {
                const active = status === filter.value;

                return (
                  <button
                    key={filter.value || "all"}
                    type="button"
                    onClick={() => setStatus(filter.value)}
                    className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold transition ${
                      active
                        ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                        : "border border-slate-200 bg-white text-slate-500 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results */}
          <div className="min-h-[220px] bg-slate-50/50 p-4 sm:p-5">
            {error ? (
              <div className="rounded-xl border border-rose-200 bg-white p-4">
                <ErrorNotice>{error}</ErrorNotice>

                <button
                  type="button"
                  onClick={() => fetchTickets()}
                  className="mt-3 text-xs font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Try again
                </button>
              </div>
            ) : loading ? (
              <LoadingState />
            ) : tickets.length === 0 ? (
              hasFilters ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <Search size={21} />
                  </div>

                  <h3 className="mt-4 text-sm font-extrabold text-slate-800">
                    No matching tickets
                  </h3>

                  <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
                    We couldn't find tickets matching your current search or
                    status filter.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
                  >
                    <X size={13} />
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white px-5 py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <MessageCircle size={22} />
                  </div>

                  <h3 className="mt-4 text-sm font-extrabold text-slate-800">
                    No support tickets yet
                  </h3>

                  <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
                    If you need help with your store, create a support request.
                    Our team will follow up here.
                  </p>

                  <Link
                    to="/client/support/raise-ticket"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                  >
                    <FilePlus2 size={14} />
                    Raise your first ticket
                  </Link>
                </div>
              )
            ) : (
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <TicketCard key={ticket._id} ticket={ticket} />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3.5 sm:px-5">
            <span className="text-[10px] font-medium text-slate-400">
              {loading
                ? "Loading tickets..."
                : `${tickets.length} ticket(s) shown`}
            </span>

            <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
              <ShieldCheck size={13} className="text-emerald-600" />
              Your support requests are private
            </div>
          </div>
        </section>
      </div>
    </SupportShell>
  );
}
