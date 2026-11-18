import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  CreditCard,
  Globe2,
  Headset,
  MessageCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Ticket,
  Wrench,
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

const quickIssues = [
  {
    icon: Wrench,
    title: "Technical issue",
    text: "Store errors, page loading or website problems",
    category: "technical",
  },
  {
    icon: Globe2,
    title: "Domain mapping",
    text: "Connect your domain, DNS or SSL certificate",
    category: "domain_mapping",
  },
  {
    icon: CreditCard,
    title: "Payment & renewal",
    text: "Billing, failed payment or subscription renewal",
    category: "payment",
  },
];

export default function ClientSupportHome() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    supportApi
      .list({ page: 1, limit: 5 })
      .then((data) => {
        if (alive) setTickets(data.tickets || []);
      })
      .catch((err) => {
        if (alive)
          setError(
            err.response?.data?.message ||
              "Unable to load your support requests.",
          );
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const active = tickets.filter(
    (t) => !["closed", "resolved"].includes(t.status),
  ).length;

  return (
    <SupportShell
      title="Help & Support"
      description="Need a hand with your OnlineShop4U store? Raise a support request and follow every update from one place."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#f0dce9] bg-white p-4 shadow-sm sm:col-span-2 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#a092a4]">
                Support workspace
              </p>
              <h2 className="mt-2 text-lg font-black text-[#49334b]">
                How can we help your store?
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#94869a]">
                Create a ticket for our team. You will receive a unique Case ID
                to track progress.
              </p>
            </div>
            <span className="hidden h-11 w-11 items-center justify-center rounded-xl bg-[#fbedf5] text-[#d83291] sm:flex">
              <Headset size={21} />
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/client/support/raise-ticket"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-4 text-xs font-extrabold text-white shadow-md shadow-pink-900/10 transition hover:-translate-y-0.5"
            >
              <Plus size={15} /> Raise a ticket
            </Link>
            <Link
              to="/client/support/tickets"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#eadce9] bg-white px-4 text-xs font-bold text-[#6f5e75] hover:bg-[#fff7fb]"
            >
              <Ticket size={14} /> My support tickets
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-[#f0dce9] bg-white p-4 shadow-sm sm:p-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldCheck size={18} />
          </span>
          <p className="mt-4 text-[10px] font-black uppercase tracking-[.13em] text-[#a092a4]">
            Active requests
          </p>
          <p className="mt-1 text-3xl font-black text-[#49334b]">
            {loading ? "—" : active}
          </p>
          <p className="mt-1 text-[10px] text-[#a092a4]">
            Cases currently being handled
          </p>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-[#49334b]">
              What do you need help with?
            </h2>
            <p className="mt-1 text-[11px] text-[#a092a4]">
              Choose a common issue to start a request.
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {quickIssues.map(({ icon: Icon, title, text, category }) => (
            <Link
              key={category}
              to={`/client/support/raise-ticket?category=${category}`}
              className="group flex items-start gap-3 rounded-2xl border border-[#f0dce9] bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#e9b9d7] hover:shadow-lg hover:shadow-pink-900/5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fbedf5] text-[#d83291] transition group-hover:bg-[#d83291] group-hover:text-white">
                <Icon size={19} />
              </span>
              <span className="min-w-0 flex-1">
                <b className="block text-xs font-extrabold text-[#49334b]">
                  {title}
                </b>
                <span className="mt-1 block text-[11px] leading-5 text-[#9b8da0]">
                  {text}
                </span>
              </span>
              <ArrowRight
                size={14}
                className="mt-1 text-[#c7b7ca] group-hover:text-[#d83291]"
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#f0dce9] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#f4edf3] px-4 py-4 sm:px-5">
          <div>
            <h2 className="text-sm font-extrabold text-[#49334b]">
              Recent support tickets
            </h2>
            <p className="mt-1 text-[10px] text-[#a092a4]">
              Your latest cases and their current status.
            </p>
          </div>
          <Link
            to="/client/support/tickets"
            className="text-[11px] font-extrabold text-[#c13d91] hover:underline"
          >
            View all
          </Link>
        </div>
        {error ? (
          <div className="p-4">
            <ErrorNotice>{error}</ErrorNotice>
            <p className="text-[10px] text-slate-400">
              If this is the first setup, ensure the customer support API is
              mounted on your backend.
            </p>
          </div>
        ) : loading ? (
          <LoadingState />
        ) : tickets.length === 0 ? (
          <div className="p-4">
            <EmptyState
              title="No support tickets yet"
              description="When you raise a request, its Case ID and updates will appear here."
              action="Create your first ticket"
              to="/client/support/raise-ticket"
            />
          </div>
        ) : (
          <div className="divide-y divide-[#f5eff5]">
            {tickets.map((ticket) => (
              <Link
                key={ticket._id}
                to={`/client/support/tickets/${ticket._id}`}
                className="flex flex-col gap-2 px-4 py-3.5 transition hover:bg-[#fffafd] sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-black text-[#c13d91]">
                    {ticket.caseId}
                  </p>
                  <p className="mt-1 truncate text-xs font-bold text-[#49334b]">
                    {ticket.subject}
                  </p>
                  <p className="mt-1 text-[10px] text-[#a092a4]">
                    {formatDate(ticket.lastActivityAt || ticket.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={ticket.status} />
                  <ArrowRight size={14} className="text-[#c7b7ca]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#eee3ef] bg-white/70 p-4">
        <MessageCircle size={17} className="mt-0.5 shrink-0 text-[#c13d91]" />
        <p className="text-[11px] leading-5 text-[#94869a]">
          For urgent store issues, create a ticket and select the appropriate
          priority. Please do not share passwords, OTPs or payment card details
          in support messages.
        </p>
      </div>
    </SupportShell>
  );
}
