import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, CheckCircle2, Clock3, LifeBuoy,
  MessageCircle, Plus, ShieldCheck, Ticket, Headset,
} from "lucide-react";

export const CATEGORY_OPTIONS = [
  ["technical", "Technical issue"],
  ["renewal", "Subscription & renewal"],
  ["payment", "Payment & billing"],
  ["domain_mapping", "Domain mapping"],
  ["hosting", "Hosting"],
  ["ssl", "SSL certificate"],
  ["website_change", "Website changes"],
  ["account", "Account access"],
  ["other", "Other"],
];

export const STATUS_META = {
  open: ["Open", "bg-blue-50 text-blue-700"],
  assigned: ["Assigned", "bg-violet-50 text-violet-700"],
  in_progress: ["In progress", "bg-amber-50 text-amber-700"],
  waiting_customer: ["Your reply needed", "bg-orange-50 text-orange-700"],
  resolved: ["Resolved", "bg-emerald-50 text-emerald-700"],
  closed: ["Closed", "bg-slate-100 text-slate-600"],
};

export const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
};

export function StatusPill({ status }) {
  const [label, classes] = STATUS_META[status] || STATUS_META.open;
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-extrabold ${classes}`}>{label}</span>;
}

export function SupportShell({ eyebrow = "HELP & SUPPORT", title, description, children }) {
  return (
    <main className="min-h-full bg-[#faf8fb] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold text-[#a092a4]">
          <Link to="/client/dashboard" className="hover:text-[#d83291]">Workspace</Link>
          <span>/</span><span className="text-[#d83291]">{title}</span>
        </div>
        <div className="mb-6 overflow-hidden rounded-2xl border border-[#f0dce9] bg-gradient-to-r from-white via-[#fff8fc] to-[#f8effa] p-5 shadow-[0_8px_30px_rgba(100,60,100,.04)] sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0d5e6] bg-white/80 px-3 py-1 text-[9px] font-black tracking-[.16em] text-[#c13d91]"><LifeBuoy size={12}/>{eyebrow}</span>
              <h1 className="mt-3 text-2xl font-black tracking-tight text-[#49334b] sm:text-3xl">{title}</h1>
              <p className="mt-2 text-xs leading-6 text-[#897b8e] sm:text-sm">{description}</p>
            </div>
            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white bg-white/80 text-[#d83291] shadow-sm sm:flex">
              <Headset size={36} strokeWidth={1.5}/>
            </div>
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}

export function EmptyState({ title, description, action, to }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e9dce9] bg-white px-5 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fbedf5] text-[#d83291]"><Ticket size={24}/></span>
      <h3 className="mt-4 text-sm font-extrabold text-[#49334b]">{title}</h3>
      <p className="mt-1 max-w-sm text-xs leading-5 text-[#9b8da0]">{description}</p>
      {action && <Link to={to} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-pink-900/10">{action}<ArrowRight size={14}/></Link>}
    </div>
  );
}

export function ErrorNotice({ children }) {
  return <div role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium leading-5 text-rose-700">{children}</div>;
}

export function LoadingState() {
  return <div className="flex items-center justify-center gap-2 py-12 text-xs font-semibold text-[#9b8da0]"><span className="h-4 w-4 animate-spin rounded-full border-2 border-[#e8c4dc] border-t-[#d83291]"/>Loading support information...</div>;
}
