import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import supportApi from "../../../../../services/clientSupportApi";
import {
  ErrorNotice,
  LoadingState,
  StatusPill,
  SupportShell,
  formatDate,
} from "../../../../../Components/ClientSupportUI";

export default function CustomerSupportTicketDetails() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [activities, setActivities] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await supportApi.get(id);
      setTicket(data.ticket || data);
      setActivities(data.activities || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to find this support ticket.",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);
  useEffect(() => {
    load();
  }, [load]);

  const sendReply = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    setError("");
    try {
      await supportApi.reply(id, message.trim());
      setMessage("");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send your reply.");
    } finally {
      setSending(false);
    }
  };

  return (
    <SupportShell
      title="Ticket details"
      description="Follow the updates and reply to your OnlineShop4U support team."
    >
      <Link
        to="/client/support/tickets"
        className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold text-[#927f97] hover:text-[#c13d91]"
      >
        <ArrowLeft size={14} /> Back to my tickets
      </Link>
      {loading ? (
        <LoadingState />
      ) : error && !ticket ? (
        <ErrorNotice>{error}</ErrorNotice>
      ) : (
        ticket && (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
            <section className="overflow-hidden rounded-2xl border border-[#f0dce9] bg-white shadow-sm">
              <div className="border-b border-[#f4edf3] p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-black tracking-wide text-[#c13d91]">
                    {ticket.caseId}
                  </span>
                  <StatusPill status={ticket.status} />
                </div>
                <h2 className="mt-2 text-lg font-black text-[#49334b]">
                  {ticket.subject}
                </h2>
                <p className="mt-1 text-[10px] text-[#a092a4]">
                  Submitted {formatDate(ticket.createdAt)}
                </p>
                <p className="mt-4 whitespace-pre-wrap rounded-xl bg-[#fbf8fb] p-4 text-xs leading-6 text-[#77677d]">
                  {ticket.description}
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <MessageCircle size={16} className="text-[#d83291]" />
                  <h3 className="text-sm font-extrabold text-[#49334b]">
                    Conversation & updates
                  </h3>
                </div>
                <div className="space-y-3">
                  {activities.length === 0 ? (
                    <p className="rounded-xl bg-[#fbf8fb] p-4 text-xs text-[#a092a4]">
                      No customer-visible updates yet. Our team will post
                      updates here.
                    </p>
                  ) : (
                    activities
                      .filter((a) => a.visibility === "customer")
                      .map((activity) => (
                        <div
                          key={activity._id}
                          className="rounded-xl border border-[#f0e8f0] p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[11px] font-extrabold text-[#49334b]">
                              {activity.actorName || "OnlineShop4U Support"}
                            </p>
                            <time className="text-[9px] text-[#a092a4]">
                              {formatDate(activity.createdAt)}
                            </time>
                          </div>
                          <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-[#77677d]">
                            {activity.message}
                          </p>
                        </div>
                      ))
                  )}
                  {ticket.resolution?.summary && (
                    <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
                        <CheckCircle2 size={15} /> Resolution summary
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-xs leading-5 text-emerald-800">
                        {ticket.resolution.summary}
                      </p>
                    </div>
                  )}
                </div>
                {ticket.status !== "closed" ? (
                  <form
                    onSubmit={sendReply}
                    className="mt-5 border-t border-[#f4edf3] pt-5"
                  >
                    <label className="mb-2 block text-[11px] font-extrabold text-[#6f5e75]">
                      Reply to support
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      maxLength={5000}
                      placeholder="Add details or answer the support team's question..."
                      className="w-full resize-y rounded-xl border border-[#e9dce9] p-3 text-xs outline-none focus:border-[#d83291] focus:ring-4 focus:ring-pink-100"
                    />
                    {error && (
                      <div className="mt-2">
                        <ErrorNotice>{error}</ErrorNotice>
                      </div>
                    )}
                    <div className="mt-3 flex justify-end">
                      <button
                        disabled={!message.trim() || sending}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-4 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
                      >
                        <Send size={13} />
                        {sending ? "Sending..." : "Send reply"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
                    This case is closed. If the issue continues, please raise a
                    new ticket.
                  </div>
                )}
              </div>
            </section>
            <aside className="space-y-3">
              <div className="rounded-2xl border border-[#f0dce9] bg-white p-4 shadow-sm">
                <p className="text-[9px] font-black uppercase tracking-wider text-[#a092a4]">
                  Case information
                </p>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-[9px] text-[#a092a4]">Case ID</p>
                    <p className="mt-1 break-all text-xs font-black text-[#c13d91]">
                      {ticket.caseId}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#a092a4]">Status</p>
                    <div className="mt-1">
                      <StatusPill status={ticket.status} />
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#a092a4]">Category</p>
                    <p className="mt-1 text-xs font-bold capitalize text-[#49334b]">
                      {ticket.category?.replaceAll("_", " ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#a092a4]">Priority</p>
                    <p className="mt-1 text-xs font-bold capitalize text-[#49334b]">
                      {ticket.priority}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#a092a4]">Last updated</p>
                    <p className="mt-1 text-xs font-bold text-[#49334b]">
                      {formatDate(ticket.lastActivityAt || ticket.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-[#eee3ef] bg-gradient-to-br from-white to-[#fff5fa] p-4">
                <ShieldCheck size={18} className="text-[#c13d91]" />
                <p className="mt-2 text-xs font-extrabold text-[#49334b]">
                  Your account is protected
                </p>
                <p className="mt-1 text-[10px] leading-5 text-[#9b8da0]">
                  Only tickets linked to your signed-in store account should be
                  visible here. Never share passwords or OTPs in replies.
                </p>
              </div>
            </aside>
          </div>
        )
      )}
    </SupportShell>
  );
}
