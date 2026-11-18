import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Ticket } from "lucide-react";
import supportApi from "../../../../../services/clientSupportApi";
import {
  EmptyState,
  ErrorNotice,
  LoadingState,
  StatusPill,
  SupportShell,
  formatDate,
} from "../../../../../Components/ClientSupportUI";

export default function MySupportTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => {
    let alive = true;
    setLoading(true);
    supportApi
      .list({
        page: 1,
        limit: 50,
        ...(status && { status }),
        ...(search.trim() && { search: search.trim() }),
      })
      .then((data) => {
        if (alive) setTickets(data.tickets || []);
      })
      .catch((err) => {
        if (alive)
          setError(
            err.response?.data?.message || "Unable to load your tickets.",
          );
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [status, search]);

  return (
    <SupportShell
      title="My support tickets"
      description="See every request you have submitted, check the latest status and continue the conversation."
    >
      <div className="overflow-hidden rounded-2xl border border-[#f0dce9] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#f4edf3] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="text-sm font-extrabold text-[#49334b]">
              Your cases
            </h2>
            <p className="mt-1 text-[10px] text-[#a092a4]">
              Case ID is your reference when contacting support.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative min-w-0 flex-1 sm:w-52 sm:flex-none">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aa9aac]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search case or subject"
                className="h-9 w-full rounded-lg border border-[#eadce9] pl-9 pr-3 text-[11px] outline-none focus:border-[#d83291]"
              />
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-9 rounded-lg border border-[#eadce9] bg-white px-3 text-[11px] text-[#6f5e75] outline-none"
            >
              <option value="">All statuses</option>
              <option value="open">Open</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In progress</option>
              <option value="waiting_customer">Waiting for you</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>
        {error ? (
          <div className="p-4">
            <ErrorNotice>{error}</ErrorNotice>
          </div>
        ) : loading ? (
          <LoadingState />
        ) : tickets.length === 0 ? (
          <div className="p-4">
            <EmptyState
              title="No matching tickets"
              description="Try another filter or raise a new support request."
              action="Raise a ticket"
              to="/client/support/raise-ticket"
            />
          </div>
        ) : (
          <div className="divide-y divide-[#f4edf3]">
            {tickets.map((ticket) => (
              <Link
                key={ticket._id}
                to={`/client/support/tickets/${ticket._id}`}
                className="flex flex-col gap-3 p-4 transition hover:bg-[#fffafd] sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-black tracking-wide text-[#c13d91]">
                      {ticket.caseId}
                    </span>
                    <StatusPill status={ticket.status} />
                  </div>
                  <h3 className="mt-1 truncate text-xs font-extrabold text-[#49334b]">
                    {ticket.subject}
                  </h3>
                  <p className="mt-1 text-[10px] text-[#a092a4]">
                    Created {formatDate(ticket.createdAt)} · Updated{" "}
                    {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[10px] font-extrabold text-[#c13d91]">
                  View conversation <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between border-t border-[#f4edf3] bg-[#fdfafd] px-4 py-3">
          <span className="text-[10px] text-[#a092a4]">
            {tickets.length} ticket(s) shown
          </span>
          <Link
            to="/client/support/raise-ticket"
            className="text-[10px] font-extrabold text-[#c13d91]"
          >
            + New ticket
          </Link>
        </div>
      </div>
    </SupportShell>
  );
}
