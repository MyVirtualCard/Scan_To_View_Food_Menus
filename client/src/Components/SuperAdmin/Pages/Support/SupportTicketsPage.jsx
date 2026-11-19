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
} from "lucide-react";
import { AppContext } from "../../../../../Context/Global_Context";

const STATUS = [
  "all",
  "open",
  "assigned",
  "in_progress",
  "waiting_customer",
  "resolved",
  "closed",
];

const statusLabels = {
  open: "Open",
  assigned: "Assigned",
  in_progress: "In Progress",
  waiting_customer: "Waiting Customer",
  resolved: "Resolved",
  closed: "Closed",
};

const statusStyle = {
  open: "bg-blue-50 text-blue-700",
  assigned: "bg-violet-50 text-violet-700",
  in_progress: "bg-amber-50 text-amber-700",
  waiting_customer: "bg-orange-50 text-orange-700",
  resolved: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-600",
};

const priorityStyle = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-rose-50 text-rose-700",
};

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

const Badge = ({ value, styles, labels }) => (
  <span
    className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${styles?.[value] || "bg-slate-100 text-slate-600"}`}
  >
    {labels?.[value] || value || "—"}
  </span>
);

const SupportTicketsPage = () => {
  const { backendUrl } = useContext(AppContext);

  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [activities, setActivities] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [reply, setReply] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [newPriority, setNewPriority] = useState("");
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [mobileDetail, setMobileDetail] = useState(false);

  const api = `${backendUrl}/api/super-admin/support/tickets`;

  const fetchTickets = useCallback(async () => {
    if (!backendUrl) return;

    setLoading(true);
    try {
      const response = await axios.get(api, {
        params: {
          status: statusFilter === "all" ? undefined : statusFilter,
          search: search.trim() || undefined,
        },
        withCredentials: true,
      });

      const list = response.data?.tickets || response.data?.data?.tickets || [];
      setTickets(Array.isArray(list) ? list : []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load support tickets.",
      );
    } finally {
      setLoading(false);
    }
  }, [api, backendUrl, statusFilter, search]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const openTicket = async (ticket) => {
    setSelectedTicket(ticket);
    setNewStatus(ticket.status || "open");
    setNewPriority(ticket.priority || "medium");
    setMobileDetail(true);
    setDetailLoading(true);

    try {
      const response = await axios.get(`${api}/${ticket._id}`, {
        withCredentials: true,
      });

      const data =
        response.data?.ticket ||
        response.data?.data?.ticket ||
        response.data?.data ||
        {};
      setSelectedTicket(data);
      setActivities(data.activities || response.data?.activities || []);
      setNewStatus(data.status || "open");
      setNewPriority(data.priority || "medium");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load ticket details.",
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const updateTicket = async (updates) => {
    if (!selectedTicket?._id) return;

    setActionLoading(true);
    try {
      const response = await axios.patch(
        `${api}/${selectedTicket._id}`,
        updates,
        { withCredentials: true },
      );

      const updated =
        response.data?.ticket ||
        response.data?.data?.ticket ||
        response.data?.data;

      if (updated) {
        setSelectedTicket((previous) => ({ ...previous, ...updated }));
      }

      toast.success("Ticket updated successfully.");
      await fetchTickets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update ticket.");
    } finally {
      setActionLoading(false);
    }
  };

  const sendReply = async (event) => {
    event.preventDefault();

    if (!reply.trim() || !selectedTicket?._id) return;

    setActionLoading(true);
    try {
      const response = await axios.post(
        `${api}/${selectedTicket._id}/reply`,
        { message: reply.trim() },
        { withCredentials: true },
      );

      const activity = response.data?.activity || response.data?.data?.activity;

      if (activity) {
        setActivities((previous) => [...previous, activity]);
      }

      setReply("");
      toast.success("Reply sent successfully.");

      await openTicket(selectedTicket);
      await fetchTickets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to send reply.");
    } finally {
      setActionLoading(false);
    }
  };

  const stats = useMemo(
    () => ({
      total: tickets.length,
      open: tickets.filter((item) => ["open", "assigned"].includes(item.status))
        .length,
      progress: tickets.filter((item) => item.status === "in_progress").length,
      resolved: tickets.filter((item) =>
        ["resolved", "closed"].includes(item.status),
      ).length,
    }),
    [tickets],
  );

  const closeTicketDetail = () => {
    setMobileDetail(false);
  };

  return (
    <div className="min-h-full w-full min-w-0 bg-[#f7f8f6] p-3 sm:p-5 lg:p-6">
      {/* Header */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-lg shadow-green-900/10">
            <Headset size={23} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Support & Tickets
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage store queries, customer conversations and resolutions.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchTickets}
          disabled={loading}
          className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: "Total Tickets",
            value: stats.total,
            icon: MessageSquare,
            color: "text-[#63854a]",
            bg: "bg-green-50",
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
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main workspace */}
      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.5fr)]">
        {/* Ticket list */}
        <section
          className={`${mobileDetail ? "hidden xl:block" : "block"} min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
        >
          <div className="space-y-3 border-b border-slate-100 p-4">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search case ID, subject, store..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none focus:border-[#63854a] focus:bg-white"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {STATUS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold capitalize transition ${
                    statusFilter === status
                      ? "bg-[#63854a] text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                  }`}
                >
                  {status === "all" ? "All" : statusLabels[status]}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[650px] overflow-y-auto">
            {loading ? (
              <div className="space-y-3 p-4">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-24 animate-pulse rounded-xl bg-slate-100"
                  />
                ))}
              </div>
            ) : tickets.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <MessageSquare size={30} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-bold text-slate-700">
                  No tickets found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try another filter or search term.
                </p>
              </div>
            ) : (
              tickets.map((ticket) => (
                <button
                  key={ticket._id}
                  type="button"
                  onClick={() => openTicket(ticket)}
                  className={`block w-full border-b border-slate-100 p-4 text-left transition hover:bg-[#f8faf6] ${
                    selectedTicket?._id === ticket._id ? "bg-[#f1f6ec]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#63854a]">
                      {ticket.caseId}
                    </span>
                    <Badge
                      value={ticket.status}
                      styles={statusStyle}
                      labels={statusLabels}
                    />
                  </div>

                  <p className="mt-2 line-clamp-1 text-sm font-bold text-slate-800">
                    {ticket.subject}
                  </p>

                  <p className="mt-1 line-clamp-1 text-[11px] text-slate-500">
                    {ticket.customer?.name ||
                      ticket.client?.name ||
                      "Store customer"}
                    {ticket.client?.company
                      ? ` · ${ticket.client.company}`
                      : ""}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <Badge value={ticket.priority} styles={priorityStyle} />
                    <span className="text-[10px] text-slate-400">
                      {formatDate(ticket.createdAt)}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </section>

        {/* Ticket details */}
        <section
          className={`${mobileDetail ? "block" : "hidden xl:block"} min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}
        >
          {!selectedTicket ? (
            <div className="flex min-h-[450px] flex-col items-center justify-center p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f5eb] text-[#63854a]">
                <Headset size={29} />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-slate-800">
                Select a support ticket
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-5 text-slate-400">
                Choose a ticket from the list to view its conversation and
                manage its status.
              </p>
            </div>
          ) : detailLoading ? (
            <div className="space-y-4 p-5">
              <div className="h-7 w-2/3 animate-pulse rounded bg-slate-100" />
              <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
            </div>
          ) : (
            <>
              {/* Detail header */}
              <div className="border-b border-slate-100 p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={closeTicketDetail}
                    className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#63854a] xl:hidden"
                  >
                    <ArrowLeft size={15} /> Back to tickets
                  </button>

                  <span className="text-[11px] font-extrabold text-[#63854a]">
                    {selectedTicket.caseId}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedTicket(null)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    title="Clear selection"
                  >
                    <X size={16} />
                  </button>
                </div>

                <h2 className="text-lg font-extrabold text-slate-900">
                  {selectedTicket.subject}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge
                    value={selectedTicket.status}
                    styles={statusStyle}
                    labels={statusLabels}
                  />
                  <Badge
                    value={selectedTicket.priority}
                    styles={priorityStyle}
                  />
                  <span className="text-[10px] text-slate-400">
                    Created {formatDate(selectedTicket.createdAt)}
                  </span>
                </div>
              </div>

              {/* Customer information */}
              <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <UserRound size={16} className="text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400">
                      Customer / Store
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      {selectedTicket.customer?.name ||
                        selectedTicket.client?.name ||
                        "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-slate-400" />
                  <div>
                    <p className="text-[10px] text-slate-400">Category</p>
                    <p className="text-xs font-bold capitalize text-slate-700">
                      {(selectedTicket.category || "other").replace(/_/g, " ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Admin controls */}
              <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 sm:grid-cols-2">
                <label className="text-[10px] font-bold text-slate-500">
                  TICKET STATUS
                  <select
                    value={newStatus}
                    onChange={(event) => setNewStatus(event.target.value)}
                    className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-[#63854a]"
                  >
                    {STATUS.filter((status) => status !== "all").map(
                      (status) => (
                        <option key={status} value={status}>
                          {statusLabels[status]}
                        </option>
                      ),
                    )}
                  </select>
                </label>

                <label className="text-[10px] font-bold text-slate-500">
                  PRIORITY
                  <select
                    value={newPriority}
                    onChange={(event) => setNewPriority(event.target.value)}
                    className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-[#63854a]"
                  >
                    {["low", "medium", "high", "urgent"].map((priority) => (
                      <option key={priority} value={priority}>
                        {priority.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() =>
                    updateTicket({ status: newStatus, priority: newPriority })
                  }
                  className="h-10 rounded-xl bg-[#63854a] px-4 text-xs font-bold text-white transition hover:bg-[#4f6e3b] disabled:opacity-50 sm:col-span-2"
                >
                  {actionLoading ? "Saving..." : "Save Ticket Changes"}
                </button>
              </div>

              {/* Original query */}
              <div className="border-b border-slate-100 p-4">
                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Original Query
                </p>
                <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                  {selectedTicket.description}
                </p>
              </div>

              {/* Conversation */}
              <div className="space-y-3 border-b border-slate-100 p-4">
                <h3 className="text-xs font-extrabold text-slate-800">
                  Ticket Conversation
                </h3>

                {activities.filter((item) => item.visibility === "customer")
                  .length === 0 ? (
                  <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-400">
                    No customer-visible replies yet.
                  </p>
                ) : (
                  activities
                    .filter((item) => item.visibility === "customer")
                    .map((activity) => (
                      <div
                        key={activity._id}
                        className="rounded-xl border border-slate-100 bg-slate-50 p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-slate-700">
                            {activity.actorName || "Support Team"}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            {formatDate(activity.createdAt)}
                          </span>
                        </div>
                        <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-slate-600">
                          {activity.message}
                        </p>
                      </div>
                    ))
                )}
              </div>

              {/* Reply */}
              {!["resolved", "closed"].includes(selectedTicket.status) && (
                <form onSubmit={sendReply} className="space-y-3 p-4">
                  <label className="text-xs font-extrabold text-slate-700">
                    Reply to customer
                  </label>

                  <textarea
                    rows={4}
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    placeholder="Write a helpful response to the customer..."
                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 outline-none focus:border-[#63854a] focus:bg-white"
                  />

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={actionLoading || !reply.trim()}
                      className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#63854a] px-4 text-xs font-bold text-white hover:bg-[#4f6e3b] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send size={14} />
                      Send Reply
                    </button>

                    <button
                      type="button"
                      disabled={
                        actionLoading ||
                        ["resolved", "closed"].includes(selectedTicket.status)
                      }
                      onClick={() => {
                        setNewStatus("resolved");
                        updateTicket({ status: "resolved" });
                      }}
                      className="flex h-10 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-xs font-bold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                    >
                      <CheckCircle2 size={15} />
                      Resolve Ticket
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default SupportTicketsPage;
