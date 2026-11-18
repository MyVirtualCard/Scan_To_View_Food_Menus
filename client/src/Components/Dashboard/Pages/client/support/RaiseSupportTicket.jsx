import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Paperclip,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import supportApi from "../../../../../services/clientSupportApi";
import {
  CATEGORY_OPTIONS,
  ErrorNotice,
  SupportShell,
} from "../../../../../Components/ClientSupportUI";

const inputClass =
  "w-full rounded-md border border-[#cecece] bg-white px-3.5 py-3 text-xs text-[#49334b] outline-none transition placeholder:text-[#b5a8b8] focus:border-[#d83291] focus:ring-4 focus:ring-pink-100";
export default function RaiseSupportTicket() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialCategory = CATEGORY_OPTIONS.some(
    ([v]) => v === searchParams.get("category"),
  )
    ? searchParams.get("category")
    : "technical";
  const [form, setForm] = useState({
    category: initialCategory,
    priority: "medium",
    subject: "",
    description: "",
    relatedService: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);
  const change = (key) => (e) =>
    setForm((old) => ({ ...old, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = await supportApi.create({
        category: form.category,
        priority: form.priority,
        subject: form.subject.trim(),
        description: form.description.trim(),
        relatedService: form.relatedService.trim(),
      });
      const ticket = data.ticket || data;
      setCreated(ticket);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit your support request. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (created)
    return (
      <SupportShell
        title="Ticket submitted"
        description="Your request is now in the OnlineShop4U support queue."
      >
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-100 bg-white p-6 text-center shadow-sm sm:p-9">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={32} />
          </span>
          <p className="mt-5 text-[10px] font-black uppercase tracking-[.16em] text-emerald-600">
            Request created successfully
          </p>
          <h2 className="mt-2 text-xl font-black text-[#49334b]">
            We’ve received your ticket
          </h2>
          <p className="mt-2 text-xs leading-6 text-[#94869a]">
            Keep this Case ID for future reference. You can track updates and
            reply from My Support Tickets.
          </p>
          <div className="mt-5 rounded-2xl border border-[#f0dce9] bg-[#fff8fc] p-4">
            <p className="text-[9px] font-black uppercase tracking-wider text-[#a092a4]">
              Your case ID
            </p>
            <p className="mt-1 text-xl font-black tracking-wide text-[#c13d91]">
              {created.caseId || "Created"}
            </p>
          </div>
          <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
            <button
              onClick={() => navigate(`/client/support/tickets/${created._id}`)}
              className="rounded-xl bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-5 py-3 text-xs font-extrabold text-white"
            >
              Track this ticket
            </button>
            <button
              onClick={() => navigate("/client/support/tickets")}
              className="rounded-xl border border-[#eadce9] px-5 py-3 text-xs font-bold text-[#765f7a]"
            >
              My tickets
            </button>
          </div>
        </div>
      </SupportShell>
    );

  return (
    <SupportShell
      title="Raise a support ticket"
      description="Tell us what is happening with your store. Our support team will review your request and update its status."
    >
      <form
        onSubmit={submit}
        className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#f0dce9] bg-white shadow-sm"
      >
        <div className="border-b border-[#f4edf3] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#49334b]">
            <Ticket size={16} className="text-[#d83291]" /> New support request
          </div>
          <p className="mt-1 text-[10px] text-[#a092a4]">
            Fields marked * are required. Your account details are linked
            securely from your login.
          </p>
        </div>
        <div className="space-y-5 p-5 sm:p-7">
          <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3">
            <div className="flex items-center gap-2 text-[11px] font-extrabold text-blue-800">
              <ShieldCheck size={15} /> Your account is linked automatically
            </div>
            <p className="mt-1 text-[10px] leading-5 text-blue-700">
              You do not need to enter your name, email or store ID. The support
              request will be connected to your signed-in store account.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="mb-1.5 block text-[11px] font-extrabold text-[#6f5e75]">
                Issue category *
              </span>
              <select
                required
                className={inputClass}
                value={form.category}
                onChange={change("category")}
              >
                {CATEGORY_OPTIONS.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1.5 block text-[11px] font-extrabold text-[#6f5e75]">
                Priority *
              </span>
              <select
                className={inputClass}
                value={form.priority}
                onChange={change("priority")}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1.5 block text-[11px] font-extrabold text-[#6f5e75]">
                Subject *
              </span>
              <input
                required
                maxLength={180}
                className={inputClass}
                value={form.subject}
                onChange={change("subject")}
                placeholder="Example: My custom domain is not opening"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1.5 block text-[11px] font-extrabold text-[#6f5e75]">
                Describe the issue *
              </span>
              <textarea
                required
                minLength={10}
                maxLength={10000}
                rows={6}
                className={`${inputClass} resize-y`}
                value={form.description}
                onChange={change("description")}
                placeholder="Tell us what happened, when it started, and any error message you see..."
              />
              <span className="mt-1 block text-right text-[9px] text-[#b1a3b4]">
                {form.description.length}/10000
              </span>
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1.5 block text-[11px] font-extrabold text-[#6f5e75]">
                Related service (optional)
              </span>
              <input
                maxLength={120}
                className={inputClass}
                value={form.relatedService}
                onChange={change("relatedService")}
                placeholder="e.g. Domain mapping, Starter plan, Checkout"
              />
            </label>
          </div>
          <div className="rounded-xl border border-dashed border-[#e8d9e8] bg-[#fdfafd] p-3 text-[10px] leading-5 text-[#9b8da0]">
            <div className="flex items-center gap-2 font-bold text-[#806d85]">
              <Paperclip size={14} /> Attachments
            </div>
            File uploads are not enabled in this first integration. Add them
            after connecting your existing secure upload service; do not send
            local file paths or unverified URLs.
          </div>
          {error && <ErrorNotice>{error}</ErrorNotice>}
          <div className="flex flex-col-reverse gap-2 border-t border-[#f4edf3] pt-4 sm:flex-row sm:justify-end">
            <Link
              to="/client/support"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#eadce9] px-5 text-xs font-bold text-[#806d85]"
            >
              Cancel
            </Link>
            <button
              disabled={saving}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-6 text-xs font-extrabold text-white shadow-md shadow-pink-900/10 disabled:opacity-60"
            >
              {saving ? "Submitting..." : "Submit support ticket"}
            </button>
          </div>
        </div>
      </form>
    </SupportShell>
  );
}
