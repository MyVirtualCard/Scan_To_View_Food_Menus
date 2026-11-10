// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import axios from "axios";
// import {
//   Activity,
//   ArrowLeft,
//   Bot,
//   Building2,
//   CheckCheck,
//   Clock3,
//   Filter,
//   Headphones,
//   Inbox,
//   LoaderCircle,
//   MessageCircle,
//   MessagesSquare,
//   RefreshCw,
//   Search,
//   Send,
//   ShieldCheck,
//   ShoppingBag,
//   User,
//   Wifi,
//   WifiOff,
// } from "lucide-react";
// import { createChatSocket } from "../../../services/chatSocket";

// const API = import.meta.env.VITE_APP_BACKEND_API_URL;
// const ROOT = `${API}/api/superadmin/chat`;
// const AUDIENCES = [
//   { id: "all", label: "All", Icon: Inbox },
//   { id: "customer", label: "Customers", Icon: ShoppingBag },
//   { id: "guest", label: "Guests", Icon: User },
//   { id: "shopowner", label: "Shop owners", Icon: Building2 },
//   { id: "admin", label: "Admins", Icon: ShieldCheck },
//   { id: "public", label: "Public", Icon: MessageCircle },
// ];
// const STATUSES = ["open", "pending", "resolved", "all"];

// const text = (value, fallback = "") =>
//   typeof value === "string" && value.trim() ? value.trim() : fallback;
// const idOf = (item) => String(item?._id || item?.id || item || "");
// const personOf = (item) =>
//   item?.scope === "platform"
//     ? item?.requester || item?.customer || {}
//     : item?.customer || item?.requester || {};

// function audienceOf(item) {
//   const role = String(
//     item?.requester?.role ||
//       item?.customer?.role ||
//       item?.userRole ||
//       item?.actorRole ||
//       "",
//   ).toLowerCase();
//   if (
//     item?.scope === "platform" ||
//     item?.channel === "public-client" ||
//     item?.source === "public" ||
//     item?.isPublic === true
//   )
//     return "public";
//   if (
//     ["shopowner", "shop-owner", "storeowner", "store-owner", "owner"].includes(
//       role,
//     )
//   )
//     return "shopowner";
//   if (["admin", "store-admin", "shop-admin"].includes(role)) return "admin";
//   if (
//     item?.customer?.isGuest === true ||
//     item?.isGuest === true ||
//     !item?.customer?.clientId
//   )
//     return "guest";
//   return "customer";
// }

// const META = {
//   customer: {
//     label: "Customer",
//     Icon: ShoppingBag,
//     badge: "bg-blue-50 text-blue-700",
//   },
//   guest: { label: "Guest", Icon: User, badge: "bg-amber-50 text-amber-700" },
//   shopowner: {
//     label: "Shop owner",
//     Icon: Building2,
//     badge: "bg-violet-50 text-violet-700",
//   },
//   admin: {
//     label: "Admin",
//     Icon: ShieldCheck,
//     badge: "bg-indigo-50 text-indigo-700",
//   },
//   public: {
//     label: "Public",
//     Icon: MessageCircle,
//     badge: "bg-emerald-50 text-emerald-700",
//   },
// };

// // const nameOf = (item) =>
// //   text(
// //     personOf(item)?.name,
// //     item?.scope === "platform" ? "Public enquiry" : "Unknown visitor",
// //   );
// const nameOf = (item) =>
//   item?.customer?.name?.trim() ||
//   item?.requester?.name?.trim() ||
//   item?.customerName?.trim() ||
//   item?.name?.trim() ||
//   "Unknown visitor";
// const emailOf = (item) => text(personOf(item)?.email, "No email provided");
// const storeOf = (item) =>
//   text(
//     item?.shopName ||
//       item?.shop?.shopName ||
//       item?.shop?.name ||
//       item?.store?.name,
//     item?.shopId ? `Store #${String(item.shopId).slice(-6)}` : "Platform",
//   );
// const clock = (value) => {
//   if (!value) return "";
//   const date = new Date(value);
//   return Number.isNaN(date.getTime())
//     ? ""
//     : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
// };
// const dateText = (value) => {
//   if (!value) return "";
//   const date = new Date(value);
//   return Number.isNaN(date.getTime())
//     ? ""
//     : date.toLocaleDateString([], {
//         day: "numeric",
//         month: "short",
//         year: "numeric",
//       });
// };
// const unreadOf = (item) => Number(item?.unreadCount?.superadmin || 0);

// export default function ChatDashboard({ adminToken, mode = "superadmin" }) {
//   const [conversations, setConversations] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [audience, setAudience] = useState("all");
//   const [status, setStatus] = useState("open");
//   const [scope, setScope] = useState("all");
//   const [priority, setPriority] = useState("all");
//   const [search, setSearch] = useState("");
//   const [draft, setDraft] = useState("");
//   const [connected, setConnected] = useState(false);
//   const [typing, setTyping] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [historyLoading, setHistoryLoading] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [mobileDetail, setMobileDetail] = useState(false);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(false);
//   const [total, setTotal] = useState(0);

//   const socketRef = useRef(null);
//   const selectedIdRef = useRef(null);
//   const fetchRef = useRef(null);
//   const bottomRef = useRef(null);
//   const typingTimer = useRef(null);
//   const requestRef = useRef(0);
//   const messageIdsRef = useRef(new Set());

//   const headers = useMemo(
//     () => ({ Authorization: `Bearer ${adminToken}` }),
//     [adminToken],
//   );

//   useEffect(() => {
//     selectedIdRef.current = selected?._id || null;
//   }, [selected?._id]);

//   const addMessage = useCallback((incoming) => {
//     if (!incoming?._id) return;
//     const id = String(incoming._id);
//     if (messageIdsRef.current.has(id)) return;
//     messageIdsRef.current.add(id);
//     setMessages((old) =>
//       [...old, incoming].sort(
//         (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
//       ),
//     );
//   }, []);

//   const fetchConversations = useCallback(
//     async ({ silent = false, nextPage = 1 } = {}) => {
//       if (!adminToken) return;
//       const requestId = ++requestRef.current;
//       if (!silent) setLoading(true);
//       setError("");
//       try {
//         const params = new URLSearchParams({
//           status,
//           scope,
//           page: String(nextPage),
//           limit: "50",
//         });
//         if (search.trim()) params.set("search", search.trim());
//         if (priority !== "all") params.set("priority", priority);
//         const response = await axios.get(`${ROOT}/conversations?${params}`, {
//           headers,
//         });
//         if (requestId !== requestRef.current) return;
//         if (!response.data?.success)
//           throw new Error(response.data?.message || "Unable to load inbox.");
//         const records = response.data.conversations || [];
//         setConversations((old) =>
//           nextPage > 1
//             ? [
//                 ...new Map(
//                   [...old, ...records].map((item) => [idOf(item), item]),
//                 ).values(),
//               ]
//             : records,
//         );
//         setPage(nextPage);
//         setTotal(
//           Number(
//             response.data.pagination?.total ??
//               response.data.total ??
//               records.length,
//           ),
//         );
//         setHasMore(
//           Boolean(response.data.pagination?.hasMore ?? records.length === 50),
//         );
//         const active = selectedIdRef.current;
//         const latest = records.find((item) => idOf(item) === String(active));
//         if (latest)
//           setSelected((old) => (old ? { ...old, ...latest } : latest));
//       } catch (err) {
//         if (requestId === requestRef.current)
//           setError(
//             err.response?.data?.message ||
//               err.message ||
//               "Unable to load inbox.",
//           );
//       } finally {
//         if (requestId === requestRef.current && !silent) setLoading(false);
//       }
//     },
//     [adminToken, headers, status, scope, search, priority],
//   );

//   useEffect(() => {
//     fetchRef.current = fetchConversations;
//   }, [fetchConversations]);

//   useEffect(() => {
//     const timer = setTimeout(
//       () => fetchConversations({ nextPage: 1 }),
//       search ? 300 : 0,
//     );
//     return () => clearTimeout(timer);
//   }, [fetchConversations]);

//   // A single authenticated socket for the entire dashboard. Changing filters does not reconnect it.
//   useEffect(() => {
//     if (!adminToken) return;
//     const socket = createChatSocket();
//     socketRef.current = socket;

//     const join = () =>
//       socket.emit("chat:superadmin-join", { token: adminToken }, (result) => {
//         if (!result?.success) {
//           setConnected(false);
//           setError(result?.message || "Super Admin socket access denied.");
//           return;
//         }
//         setConnected(true);
//         fetchRef.current?.({ silent: true, nextPage: 1 });
//         if (selectedIdRef.current) {
//           socket.emit(
//             "chat:superadmin-open",
//             { conversationId: selectedIdRef.current },
//             () => {},
//           );
//         }
//       });
//     const disconnect = () => {
//       setConnected(false);
//       setTyping(false);
//     };
//     const refresh = () => fetchRef.current?.({ silent: true, nextPage: 1 });
//     const onMessage = (item) => {
//       if (String(item?.conversationId) === String(selectedIdRef.current)) {
//         addMessage(item);
//         socket.emit(
//           "chat:read",
//           { conversationId: item.conversationId },
//           () => {},
//         );
//       }
//       refresh();
//     };
//     const onTyping = (data) => {
//       if (String(data?.conversationId) === String(selectedIdRef.current)) {
//         setTyping(Boolean(data.isTyping) && data.senderType !== "superadmin");
//       }
//     };
//     const onStatus = (data) => {
//       const id = String(data?.conversationId || "");
//       setConversations((old) =>
//         old.map((item) =>
//           idOf(item) === id ? { ...item, status: data.status } : item,
//         ),
//       );
//       setSelected((old) =>
//         old && idOf(old) === id ? { ...old, status: data.status } : old,
//       );
//     };
//     const onUpdated = (data) => {
//       if (data?._id || data?.conversationId) refresh();
//       const id = String(data?.conversationId || data?._id || "");
//       if (id === String(selectedIdRef.current))
//         setSelected((old) => (old ? { ...old, ...data } : old));
//     };

//     socket.on("connect", join);
//     socket.on("disconnect", disconnect);
//     socket.on("connect_error", disconnect);
//     socket.on("chat:new-conversation", refresh);
//     socket.on("chat:conversation-updated", onUpdated);
//     socket.on("chat:new-message", onMessage);
//     socket.on("chat:typing", onTyping);
//     socket.on("chat:status-updated", onStatus);
//     socket.connect();

//     return () => {
//       clearTimeout(typingTimer.current);
//       socket.off("connect", join);
//       socket.off("disconnect", disconnect);
//       socket.off("connect_error", disconnect);
//       socket.off("chat:new-conversation", refresh);
//       socket.off("chat:conversation-updated", onUpdated);
//       socket.off("chat:new-message", onMessage);
//       socket.off("chat:typing", onTyping);
//       socket.off("chat:status-updated", onStatus);
//       socket.disconnect();
//       if (socketRef.current === socket) socketRef.current = null;
//     };
//   }, [adminToken, addMessage]);

//   const openConversation = async (item) => {
//     const id = idOf(item);
//     selectedIdRef.current = id;
//     setSelected(item);
//     setMobileDetail(true);
//     setMessages([]);
//     messageIdsRef.current.clear();
//     setTyping(false);
//     setError("");
//     setDraft("");
//     socketRef.current?.emit(
//       "chat:superadmin-open",
//       { conversationId: id },
//       () => {},
//     );
//     try {
//       setHistoryLoading(true);
//       const response = await axios.get(`${ROOT}/conversations/${id}/messages`, {
//         headers,
//       });
//       if (String(selectedIdRef.current) !== id) return;
//       if (!response.data?.success)
//         throw new Error(response.data?.message || "Unable to load messages.");
//       const history = response.data.messages || [];
//       history.forEach(
//         (item) => item?._id && messageIdsRef.current.add(String(item._id)),
//       );
//       setMessages(history);
//       setSelected(response.data.conversation || item);
//       socketRef.current?.emit("chat:read", { conversationId: id }, () => {});
//       fetchRef.current?.({ silent: true, nextPage: 1 });
//     } catch (err) {
//       if (String(selectedIdRef.current) === id)
//         setError(
//           err.response?.data?.message ||
//             err.message ||
//             "Unable to load messages.",
//         );
//     } finally {
//       setHistoryLoading(false);
//     }
//   };

//   const sendMessage = async (event) => {
//     event.preventDefault();
//     const clean = draft.trim();
//     if (!clean || !selected || sending || selected.status === "resolved")
//       return;
//     try {
//       setSending(true);
//       setError("");
//       const response = await axios.post(
//         `${ROOT}/conversations/${idOf(selected)}/messages`,
//         { message: clean },
//         { headers },
//       );
//       if (!response.data?.success || !response.data?.message)
//         throw new Error(response.data?.message || "Unable to send reply.");
//       addMessage(response.data.message);
//       setDraft("");
//       fetchRef.current?.({ silent: true, nextPage: 1 });
//     } catch (err) {
//       setError(
//         err.response?.data?.message || err.message || "Unable to send reply.",
//       );
//     } finally {
//       setSending(false);
//     }
//   };

//   const updateStatus = async (nextStatus) => {
//     if (!selected) return;
//     const previous = selected.status;
//     setSelected((old) => (old ? { ...old, status: nextStatus } : old));
//     try {
//       const response = await axios.patch(
//         `${ROOT}/conversations/${idOf(selected)}/status`,
//         { status: nextStatus },
//         { headers },
//       );
//       if (!response.data?.success)
//         throw new Error(response.data?.message || "Status update failed.");
//       if (response.data.conversation) setSelected(response.data.conversation);
//       fetchRef.current?.({ silent: true, nextPage: 1 });
//     } catch (err) {
//       setSelected((old) => (old ? { ...old, status: previous } : old));
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           "Unable to update status.",
//       );
//     }
//   };

//   const handleDraft = (value) => {
//     setDraft(value);
//     if (!selected) return;
//     const conversationId = idOf(selected);
//     socketRef.current?.emit("chat:typing", {
//       conversationId,
//       isTyping: Boolean(value.trim()),
//     });
//     clearTimeout(typingTimer.current);
//     typingTimer.current = setTimeout(() => {
//       socketRef.current?.emit("chat:typing", {
//         conversationId,
//         isTyping: false,
//       });
//     }, 1000);
//   };

//   const filtered = useMemo(
//     () =>
//       conversations.filter(
//         (item) => audience === "all" || audienceOf(item) === audience,
//       ),
//     [conversations, audience],
//   );
//   const counts = useMemo(() => {
//     const value = Object.fromEntries(AUDIENCES.map((item) => [item.id, 0]));
//     conversations.forEach((item) => {
//       value.all += 1;
//       const type = audienceOf(item);
//       if (value[type] !== undefined) value[type] += 1;
//     });
//     return value;
//   }, [conversations]);
//   const unreadTotal = conversations.reduce(
//     (sum, item) => sum + unreadOf(item),
//     0,
//   );
//   const openTotal = conversations.filter(
//     (item) => item.status === "open",
//   ).length;
//   const pendingTotal = conversations.filter(
//     (item) => item.status === "pending",
//   ).length;
//   const selectedType = selected ? audienceOf(selected) : "customer";
//   const selectedMeta = META[selectedType];
//   const SelectedIcon = selectedMeta.Icon;
//   const person = selected ? personOf(selected) : {};
//   const resolved = selected?.status === "resolved";

//   return (
//     <div className="flex h-[calc(100dvh-112px)] min-h-[600px] flex-col overflow-hidden rounded-md border border-slate-200 bg-[#f8faf7] text-slate-800 shadow-sm">
//       <style>{`
//         @keyframes inbox-in { from {opacity:0;transform:translateY(5px)} to {opacity:1;transform:translateY(0)} }
//         .inbox-in {animation:inbox-in .18s ease-out both}
//         .inbox-scroll {scrollbar-width:thin;scrollbar-color:#dbe3d6 transparent}
//         .inbox-scroll::-webkit-scrollbar {width:5px;height:5px}
//         .inbox-scroll::-webkit-scrollbar-thumb {background:#dbe3d6;border-radius:8px}
//         @media(prefers-reduced-motion:reduce){.inbox-in{animation:none}}
//       `}</style>

//       <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-2 py-3 sm:px-5">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e7] text-[#63854a]">
//             <MessagesSquare size={20} />
//           </div>
//           <div className="min-w-0">
//             <h1 className="truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
//               Unified Support Center
//             </h1>
//             <p className="mt-0.5 text-[10px] text-slate-500">
//               Super Admin · Stores, users and public enquiries
//             </p>
//           </div>
//         </div>
//         <div className="flex items-center gap-2">
//           <span
//             className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[9px] font-bold ${connected ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}
//           >
//             {connected ? <Wifi size={12} /> : <WifiOff size={12} />}
//             {connected ? "Live" : "Offline"}
//           </span>
//           <button
//             type="button"
//             onClick={() => fetchConversations({ nextPage: 1 })}
//             className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
//             title="Refresh"
//           >
//             <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
//           </button>
//         </div>
//       </header>

//       <section className="grid shrink-0 grid-cols-2 gap-2 border-b border-slate-200 bg-white px-3 py-3 sm:grid-cols-4 sm:px-5">
//         {[
//           [
//             "Loaded chats",
//             counts.all,
//             MessagesSquare,
//             "bg-slate-100 text-slate-700",
//           ],
//           ["Open", openTotal, Activity, "bg-emerald-50 text-emerald-700"],
//           ["Pending", pendingTotal, Clock3, "bg-amber-50 text-amber-700"],
//           [
//             "Unread",
//             unreadTotal,
//             MessageCircle,
//             "bg-violet-50 text-violet-700",
//           ],
//         ].map(([label, value, Icon, color]) => (
//           <div
//             key={label}
//             className="flex items-center gap-2.5 rounded-xl border border-slate-100 px-3 py-2"
//           >
//             <span
//               className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}
//             >
//               <Icon size={15} />
//             </span>
//             <span>
//               <span className="block text-[8px] font-bold uppercase tracking-wider text-slate-400">
//                 {label}
//               </span>
//               <strong className="mt-0.5 block text-base leading-none text-slate-900">
//                 {value}
//               </strong>
//             </span>
//           </div>
//         ))}
//       </section>

//       <div className="flex min-h-0 flex-1">
//         <aside
//           className={`flex w-full shrink-0 flex-col border-r border-slate-200 bg-white md:w-[315px] lg:w-[355px] ${mobileDetail ? "hidden md:flex" : "flex"}`}
//         >
//           <div className="shrink-0 space-y-3 border-b border-slate-100 p-3.5">
//             <div className="relative">
//               <Search
//                 size={15}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search name, email, store..."
//                 className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-[11px] outline-none focus:border-[#8da77b] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10"
//               />
//             </div>
//             <div className="inbox-scroll flex gap-1 overflow-x-auto pb-0.5">
//               {STATUSES.map((value) => (
//                 <button
//                   key={value}
//                   type="button"
//                   onClick={() => setStatus(value)}
//                   className={`whitespace-nowrap rounded-lg px-3 py-2 text-[9px] font-bold capitalize ${status === value ? "bg-[#63854a] text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
//                 >
//                   {value}
//                 </button>
//               ))}
//             </div>
//             <div className="flex items-center justify-between gap-2">
//               <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
//                 <Filter size={11} /> Audience
//               </span>
//               <select
//                 value={scope}
//                 onChange={(event) => setScope(event.target.value)}
//                 className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[9px] text-slate-600 outline-none"
//               >
//                 <option value="all">All scopes</option>
//                 <option value="store">Store chats</option>
//                 <option value="platform">Platform chats</option>
//               </select>
//             </div>
//             <div className="grid grid-cols-3 gap-1.5">
//               {AUDIENCES.map(({ id, label, Icon }) => (
//                 <button
//                   key={id}
//                   type="button"
//                   onClick={() => setAudience(id)}
//                   className={`flex min-w-0 items-center justify-center gap-1 rounded-lg border px-1 py-2 text-[8px] font-bold transition sm:text-[9px] ${audience === id ? "border-[#b8cba9] bg-[#eff5eb] text-[#52743c]" : "border-slate-100 text-slate-500 hover:bg-slate-50"}`}
//                 >
//                   <Icon size={11} className="shrink-0" />
//                   <span className="truncate">{label}</span>
//                   <span className="opacity-70">{counts[id]}</span>
//                 </button>
//               ))}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-[9px] text-slate-400">
//                 {filtered.length} loaded · {total} total
//               </span>
//               <select
//                 value={priority}
//                 onChange={(event) => setPriority(event.target.value)}
//                 className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[9px] text-slate-500 outline-none"
//               >
//                 <option value="all">All priorities</option>
//                 <option value="urgent">Urgent</option>
//                 <option value="high">High</option>
//                 <option value="normal">Normal</option>
//                 <option value="low">Low</option>
//               </select>
//             </div>
//           </div>

//           <div className="inbox-scroll min-h-0 flex-1 overflow-y-auto">
//             {loading && conversations.length === 0 ? (
//               <div className="flex justify-center py-12">
//                 <LoaderCircle
//                   size={22}
//                   className="animate-spin text-[#63854a]"
//                 />
//               </div>
//             ) : filtered.length === 0 ? (
//               <div className="px-5 py-14 text-center">
//                 <Inbox size={30} className="mx-auto text-slate-300" />
//                 <p className="mt-3 text-xs font-bold text-slate-700">
//                   No matching conversations
//                 </p>
//                 <p className="mt-1 text-[10px] text-slate-400">
//                   Try a different filter or search.
//                 </p>
//               </div>
//             ) : (
//               filtered.map((item) => {
//                 const type = audienceOf(item);
//                 const badge = META[type];
//                 const Icon = badge.Icon;
//                 const active = idOf(selected) === idOf(item);
//                 return (
//                   <button
//                     key={item._id}
//                     type="button"
//                     onClick={() => openConversation(item)}
//                     className={`inbox-in w-full border-b border-slate-100 border-l-[3px] p-3.5 text-left transition ${active ? "border-l-[#63854a] bg-[#f2f7ee]" : "border-l-transparent hover:bg-slate-50"}`}
//                   >
//                     <div className="flex items-start gap-2.5">
//                       <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
//                         <Icon size={16} />
//                         {unreadOf(item) > 0 && (
//                           <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-rose-500" />
//                         )}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-[11px] font-extrabold text-slate-900">
//                             {nameOf(item)}
//                           </p>
//                           <span className="shrink-0 text-[8px] text-slate-400">
//                             {clock(item.lastMessageAt)}
//                           </span>
//                         </div>
//                         <p className="mt-1 truncate text-[10px] text-slate-500">
//                           {item.lastMessage ||
//                             item.subject ||
//                             "Conversation started"}
//                         </p>
//                         <div className="mt-2 flex flex-wrap items-center gap-1">
//                           <span
//                             className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[8px] font-bold ${badge.badge}`}
//                           >
//                             <Icon size={9} />
//                             {badge.label}
//                           </span>
//                           <span className="rounded-md bg-slate-100 px-1.5 py-1 text-[8px] font-semibold capitalize text-slate-500">
//                             {item.status || "open"}
//                           </span>
//                           {item.priority && item.priority !== "normal" && (
//                             <span className="rounded-md bg-rose-50 px-1.5 py-1 text-[8px] font-bold capitalize text-rose-600">
//                               {item.priority}
//                             </span>
//                           )}
//                         </div>
//                         <div className="mt-2 flex items-center justify-between gap-2">
//                           <span className="truncate text-[8px] text-slate-400">
//                             {storeOf(item)}
//                           </span>
//                           {unreadOf(item) > 0 && (
//                             <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#63854a] px-1 text-[8px] font-extrabold text-white">
//                               {unreadOf(item)}
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </button>
//                 );
//               })
//             )}
//             {hasMore && (
//               <button
//                 type="button"
//                 disabled={loading}
//                 onClick={() => fetchConversations({ nextPage: page + 1 })}
//                 className="w-full px-3 py-3 text-[10px] font-bold text-[#63854a] disabled:opacity-50"
//               >
//                 {loading ? "Loading..." : "Load more conversations"}
//               </button>
//             )}
//           </div>
//         </aside>

//         <main
//           className={`min-w-0 flex-1 flex-col bg-[#f6f8f5] ${mobileDetail ? "flex" : "hidden md:flex"}`}
//         >
//           {!selected ? (
//             <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf1e4] text-[#63854a]">
//                 <MessagesSquare size={28} />
//               </div>
//               <h2 className="mt-4 text-sm font-extrabold text-slate-900">
//                 Unified support inbox
//               </h2>
//               <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-slate-500">
//                 Select a conversation to review its history, identify the sender
//                 type and respond in real time.
//               </p>
//             </div>
//           ) : (
//             <>
//               <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-3 sm:px-5">
//                 <div className="flex min-w-0 items-center gap-2.5">
//                   <button
//                     type="button"
//                     onClick={() => setMobileDetail(false)}
//                     className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
//                     aria-label="Back"
//                   >
//                     <ArrowLeft size={17} />
//                   </button>
//                   <div
//                     className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${selectedMeta.badge}`}
//                   >
//                     <SelectedIcon size={17} />
//                   </div>
//                   <div className="min-w-0">
//                     <h2 className="truncate text-xs font-extrabold text-slate-900">
//                       {nameOf(selected)}
//                     </h2>
//                     <p className="truncate text-[9px] text-slate-500">
//                       {emailOf(selected)} · {storeOf(selected)}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-1.5">
//                   <span
//                     className={`hidden rounded-lg px-2 py-1.5 text-[8px] font-bold sm:inline-flex ${selectedMeta.badge}`}
//                   >
//                     {selectedMeta.label}
//                   </span>
//                   <select
//                     value={selected.status || "open"}
//                     onChange={(event) => updateStatus(event.target.value)}
//                     className="max-w-[100px] rounded-lg border border-slate-200 bg-white px-2 py-2 text-[9px] font-bold capitalize outline-none focus:border-[#63854a]"
//                   >
//                     <option value="open">Open</option>
//                     <option value="pending">Pending</option>
//                     <option value="resolved">Resolved</option>
//                   </select>
//                 </div>
//               </header>
//               <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-slate-200 bg-white px-4 py-2.5 text-[9px] text-slate-500 sm:px-5">
//                 <span className="flex items-center gap-1">
//                   <Building2 size={11} />
//                   {storeOf(selected)}
//                 </span>
//                 <span className="flex items-center gap-1">
//                   <User size={11} />
//                   {person?.isGuest ? "Guest visitor" : selectedMeta.label}
//                 </span>
//                 {person?.phone && <span>{person.phone}</span>}
//                 <span className="flex items-center gap-1">
//                   <Clock3 size={11} />
//                   Started {dateText(selected.createdAt)}
//                 </span>
//                 {selected.category && (
//                   <span className="capitalize">Topic: {selected.category}</span>
//                 )}
//               </div>
//               <div className="inbox-scroll min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-5 sm:py-5">
//                 <div className="mx-auto w-fit rounded-full border border-slate-100 bg-white px-3 py-1.5 text-[8px] text-slate-400 shadow-sm">
//                   Conversation started · {dateText(selected.createdAt)}
//                 </div>
//                 {historyLoading && messages.length === 0 && (
//                   <div className="flex justify-center py-8">
//                     <LoaderCircle
//                       size={20}
//                       className="animate-spin text-[#63854a]"
//                     />
//                   </div>
//                 )}
//                 {messages.map((item) => {
//                   const mine = item.senderType === "superadmin";
//                   const system = item.senderType === "system";
//                   const bot = item.senderType === "bot";
//                   if (system)
//                     return (
//                       <p
//                         key={item._id}
//                         className="text-center text-[9px] text-slate-400"
//                       >
//                         {item.message}
//                       </p>
//                     );
//                   return (
//                     <div
//                       key={item._id}
//                       className={`inbox-in flex ${mine ? "justify-end" : "justify-start"}`}
//                     >
//                       <div className="max-w-[88%] sm:max-w-[72%]">
//                         <p
//                           className={`mb-1 flex items-center gap-1 text-[8px] font-bold text-slate-400 ${mine ? "justify-end" : ""}`}
//                         >
//                           {mine ? (
//                             "You · Super Admin"
//                           ) : bot ? (
//                             <>
//                               <Bot size={10} /> Automated assistant
//                             </>
//                           ) : (
//                             item.senderName ||
//                             (item.senderType === "admin"
//                               ? "Administrator"
//                               : item.senderType === "customer"
//                                 ? "Customer"
//                                 : "Support")
//                           )}
//                         </p>
//                         <div
//                           className={`rounded-2xl px-3.5 py-2.5 text-[11px] leading-relaxed shadow-sm ${mine ? "rounded-br-sm bg-[#63854a] text-white" : bot ? "rounded-bl-sm border border-violet-100 bg-white text-slate-800" : "rounded-bl-sm border border-slate-100 bg-white text-slate-800"}`}
//                         >
//                           <p className="whitespace-pre-wrap break-words">
//                             {item.message}
//                           </p>
//                           <p
//                             className={`mt-1.5 flex items-center justify-end gap-1 text-[8px] ${mine ? "text-white/65" : "text-slate-400"}`}
//                           >
//                             {clock(item.createdAt)}
//                             {mine && <CheckCheck size={10} />}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//                 {typing && (
//                   <div className="w-fit rounded-xl border border-slate-100 bg-white px-3 py-2 text-[9px] text-slate-500">
//                     Typing...
//                   </div>
//                 )}
//                 <div ref={bottomRef} />
//               </div>
//               {error && (
//                 <div className="shrink-0 border-t border-rose-100 bg-rose-50 px-4 py-2 text-[10px] text-rose-600">
//                   {error}
//                   <button
//                     type="button"
//                     onClick={() => setError("")}
//                     className="ml-2 font-bold underline"
//                   >
//                     Dismiss
//                   </button>
//                 </div>
//               )}
//               {resolved ? (
//                 <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4 text-center text-[10px] text-slate-500">
//                   This conversation is resolved. Change its status to Open to
//                   reply.
//                 </div>
//               ) : (
//                 <form
//                   onSubmit={sendMessage}
//                   className="flex shrink-0 items-end gap-2 border-t border-slate-200 bg-white p-3 sm:p-4"
//                 >
//                   <textarea
//                     value={draft}
//                     onChange={(event) => handleDraft(event.target.value)}
//                     onKeyDown={(event) => {
//                       if (event.key === "Enter" && !event.shiftKey) {
//                         event.preventDefault();
//                         sendMessage(event);
//                       }
//                     }}
//                     rows={1}
//                     maxLength={4000}
//                     placeholder="Write a reply... (Enter to send)"
//                     className="max-h-28 min-h-[42px] min-w-0 flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-[11px] outline-none transition focus:border-[#8da77b] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10"
//                   />
//                   <button
//                     type="submit"
//                     disabled={sending || !draft.trim()}
//                     className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#63854a] text-white shadow-sm transition hover:bg-[#52743b] disabled:cursor-not-allowed disabled:opacity-40"
//                     aria-label="Send reply"
//                   >
//                     {sending ? (
//                       <LoaderCircle size={16} className="animate-spin" />
//                     ) : (
//                       <Send size={16} />
//                     )}
//                   </button>
//                 </form>
//               )}
//             </>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import axios from "axios";
import {
  Activity,
  ArrowLeft,
  Bot,
  Building2,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Clock3,
  Filter,
  Inbox,
  LoaderCircle,
  MessageCircle,
  MessagesSquare,
  MoreHorizontal,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  User,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { createChatSocket } from "../../../services/chatSocket";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
const API = import.meta.env.VITE_APP_BACKEND_API_URL;
const ROOT = `${API}/api/superadmin/chat`;

const AUDIENCES = [
  { id: "all", label: "All", Icon: Inbox },
  { id: "customer", label: "Customers", Icon: ShoppingBag },
  { id: "guest", label: "Guests", Icon: User },
  { id: "shopowner", label: "Shop owners", Icon: Building2 },
  { id: "admin", label: "Admins", Icon: ShieldCheck },
  { id: "public", label: "Public", Icon: MessageCircle },
];

const STATUSES = ["open", "pending", "resolved", "all"];

const META = {
  customer: {
    label: "Customer",
    Icon: ShoppingBag,
    badge: "bg-blue-50 text-blue-700",
    avatar: "bg-blue-50 text-blue-700",
  },
  guest: {
    label: "Guest",
    Icon: User,
    badge: "bg-amber-50 text-amber-700",
    avatar: "bg-amber-50 text-amber-700",
  },
  shopowner: {
    label: "Shop owner",
    Icon: Building2,
    badge: "bg-violet-50 text-violet-700",
    avatar: "bg-violet-50 text-violet-700",
  },
  admin: {
    label: "Admin",
    Icon: ShieldCheck,
    badge: "bg-indigo-50 text-indigo-700",
    avatar: "bg-indigo-50 text-indigo-700",
  },
  public: {
    label: "Public",
    Icon: MessageCircle,
    badge: "bg-emerald-50 text-emerald-700",
    avatar: "bg-emerald-50 text-emerald-700",
  },
};

const text = (value, fallback = "") =>
  typeof value === "string" && value.trim() ? value.trim() : fallback;

const idOf = (item) => String(item?._id || item?.id || item || "");

const personOf = (item) =>
  item?.scope === "platform"
    ? item?.requester || item?.customer || {}
    : item?.customer || item?.requester || {};

const nameOf = (item) =>
  text(
    item?.customer?.name ||
      item?.requester?.name ||
      item?.customerName ||
      item?.name,
    "Unknown visitor",
  );

const emailOf = (item) => text(personOf(item)?.email, "No email provided");

const storeOf = (item) =>
  text(
    item?.shopName ||
      item?.shop?.shopName ||
      item?.shop?.name ||
      item?.store?.name,
    item?.shopId ? `Store #${String(item.shopId).slice(-6)}` : "Platform",
  );

const unreadOf = (item) => Number(item?.unreadCount?.superadmin || 0);

const clock = (value) => {
  if (!value) return "";
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
};

const dateText = (value) => {
  if (!value) return "Unknown date";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Unknown date"
    : date.toLocaleDateString([], {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const fullDateTime = (value) => {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleString([], {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
};

function audienceOf(item) {
  const role = String(
    item?.requester?.role ||
      item?.customer?.role ||
      item?.userRole ||
      item?.actorRole ||
      "",
  ).toLowerCase();

  if (
    item?.scope === "platform" ||
    item?.channel === "public-client" ||
    item?.source === "public" ||
    item?.isPublic === true
  ) {
    return "public";
  }

  if (
    ["shopowner", "shop-owner", "storeowner", "store-owner", "owner"].includes(
      role,
    )
  ) {
    return "shopowner";
  }

  if (["admin", "store-admin", "shop-admin"].includes(role)) {
    return "admin";
  }

  if (
    item?.customer?.isGuest === true ||
    item?.isGuest === true ||
    !item?.customer?.clientId
  ) {
    return "guest";
  }

  return "customer";
}

function StatusBadge({ status }) {
  const styles = {
    open: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    resolved: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 text-[10px] font-bold capitalize ${
        styles[status] || styles.open
      }`}
    >
      {status || "open"}
    </span>
  );
}

function PriorityBadge({ priority }) {
  if (!priority || priority === "normal") return null;

  const styles = {
    urgent: "bg-rose-50 text-rose-700",
    high: "bg-orange-50 text-orange-700",
    low: "bg-slate-100 text-slate-500",
  };

  return (
    <span
      className={`rounded-md px-2 py-1 text-[9px] font-bold capitalize ${
        styles[priority] || "bg-slate-100 text-slate-500"
      }`}
    >
      {priority}
    </span>
  );
}

function Avatar({ item, size = "normal" }) {
  const type = audienceOf(item);
  const config = META[type] || META.customer;
  const Icon = config.Icon;
  const initials = nameOf(item)
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const dimensions =
    size === "large"
      ? "h-11 w-11 rounded-2xl text-sm"
      : "h-10 w-10 rounded-xl text-sm";

  return (
    <div
      className={`flex shrink-0 items-center justify-center font-extrabold ${dimensions} ${config.avatar}`}
    >
      {initials || <Icon size={17} />}
    </div>
  );
}

function EmptyState({ title, description, Icon = Inbox }) {
  return (
    <div className="flex h-full min-h-[220px] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e8] text-[#63854a]">
        <Icon size={25} />
      </div>

      <h3 className="mt-4 text-sm font-extrabold text-slate-800">{title}</h3>

      <p className="mt-1.5 max-w-xs text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function ChatDashboard({ adminToken, mode = "superadmin" }) {
  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);

  const [audience, setAudience] = useState("all");
  const [status, setStatus] = useState("open");
  const [scope, setScope] = useState("all");
  const [priority, setPriority] = useState("all");

  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");

  const [connected, setConnected] = useState(false);
  const [typing, setTyping] = useState(false);

  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [mobileDetail, setMobileDetail] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);

  const socketRef = useRef(null);
  const selectedIdRef = useRef(null);
  const fetchRef = useRef(null);

  const bottomRef = useRef(null);
  const typingTimer = useRef(null);
  const requestRef = useRef(0);
  const historyRequestRef = useRef(0);
  const messageIdsRef = useRef(new Set());

  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${adminToken}`,
    }),
    [adminToken],
  );

  // Keep the selected conversation ID available to socket callbacks.
  useEffect(() => {
    selectedIdRef.current = idOf(selected) || null;
  }, [selected]);

  // Automatically scroll to the latest message.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, typing, historyLoading]);

  // Clear stale messages and timers when the admin changes conversations.
  const resetConversationView = useCallback(() => {
    messageIdsRef.current.clear();
    setMessages([]);
    setTyping(false);
    setDraft("");
    setError("");
  }, []);

  // Add incoming messages only once.
  const addMessage = useCallback((incoming) => {
    if (!incoming?._id) return;

    const messageId = String(incoming._id);

    if (messageIdsRef.current.has(messageId)) return;

    messageIdsRef.current.add(messageId);

    setMessages((previous) =>
      [...previous, incoming].sort(
        (a, b) =>
          new Date(a.createdAt || 0).getTime() -
          new Date(b.createdAt || 0).getTime(),
      ),
    );
  }, []);

  // Load conversations with pagination and filters.
  const fetchConversations = useCallback(
    async ({ silent = false, nextPage = 1 } = {}) => {
      if (!adminToken) return;

      const requestId = ++requestRef.current;

      if (!silent) setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          status,
          scope,
          page: String(nextPage),
          limit: "50",
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (priority !== "all") {
          params.set("priority", priority);
        }

        const response = await axios.get(
          `${ROOT}/conversations?${params.toString()}`,
          { headers },
        );

        if (requestId !== requestRef.current) return;

        if (!response.data?.success) {
          throw new Error(
            response.data?.message || "Unable to load conversations.",
          );
        }

        const records = response.data.conversations || [];

        setConversations((previous) => {
          if (nextPage === 1) return records;

          const merged = new Map(previous.map((item) => [idOf(item), item]));

          records.forEach((item) => {
            merged.set(idOf(item), item);
          });

          return Array.from(merged.values());
        });

        setPage(nextPage);

        setTotal(
          Number(
            response.data.pagination?.total ??
              response.data.total ??
              records.length,
          ),
        );

        setHasMore(
          Boolean(response.data.pagination?.hasMore ?? records.length === 50),
        );

        // Update the currently selected conversation if it appears
        // in the refreshed result.
        const activeId = selectedIdRef.current;

        const latest = records.find((item) => idOf(item) === String(activeId));

        if (latest) {
          setSelected((previous) =>
            previous ? { ...previous, ...latest } : latest,
          );
        }
      } catch (err) {
        if (requestId === requestRef.current) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load conversations.",
          );
        }
      } finally {
        if (requestId === requestRef.current && !silent) {
          setLoading(false);
        }
      }
    },
    [adminToken, headers, status, scope, search, priority],
  );

  useEffect(() => {
    fetchRef.current = fetchConversations;
  }, [fetchConversations]);

  // Reload the first page when filters change.
  useEffect(() => {
    const timer = setTimeout(
      () => {
        fetchConversations({ nextPage: 1 });
      },
      search.trim() ? 350 : 0,
    );

    return () => clearTimeout(timer);
  }, [fetchConversations]);

  const [messageNotification, setMessageNotification] = useState(null);
  const notificationTimerRef = useRef(null);

  const showMessageNotification = useCallback((item) => {
    if (
      !item ||
      item.senderType === "superadmin" ||
      item.senderType === "system"
    ) {
      return;
    }

    setMessageNotification({
      id: item._id || `${Date.now()}`,
      sender: item.senderName || "New customer",
      message: item.message || "You received a new message",
    });

    clearTimeout(notificationTimerRef.current);

    notificationTimerRef.current = setTimeout(() => {
      setMessageNotification(null);
    }, 5000);
  }, []);

  const closeMessageNotification = () => {
    clearTimeout(notificationTimerRef.current);
    setMessageNotification(null);
  };
  // One authenticated socket connection for the dashboard.
  // Filter changes do not recreate the socket.
  useEffect(() => {
    if (!adminToken) {
      setConnected(false);
      return undefined;
    }

    const socket = createChatSocket();
    socketRef.current = socket;

    const join = () => {
      socket.emit("chat:superadmin-join", { token: adminToken }, (result) => {
        if (!result?.success) {
          setConnected(false);
          setError(result?.message || "Super Admin socket access denied.");
          return;
        }

        setConnected(true);

        fetchRef.current?.({
          silent: true,
          nextPage: 1,
        });

        const activeId = selectedIdRef.current;

        if (activeId) {
          socket.emit(
            "chat:superadmin-open",
            { conversationId: activeId },
            () => {},
          );
        }
      });
    };

    const disconnect = () => {
      setConnected(false);
      setTyping(false);
    };

    const refresh = () => {
      fetchRef.current?.({
        silent: true,
        nextPage: 1,
      });
    };

    const onMessage = (item) => {
      const incomingConversationId = String(item?.conversationId || "");

      // Show notification for incoming customer/admin messages.
      showMessageNotification(item);

      if (
        incomingConversationId &&
        incomingConversationId === String(selectedIdRef.current)
      ) {
        addMessage(item);

        socket.emit(
          "chat:read",
          { conversationId: incomingConversationId },
          () => {},
        );
      }

      refresh();
    };
    const onTyping = (data) => {
      if (String(data?.conversationId) === String(selectedIdRef.current)) {
        setTyping(Boolean(data.isTyping) && data.senderType !== "superadmin");
      }
    };

    const onStatus = (data) => {
      const conversationId = String(data?.conversationId || "");

      if (!conversationId) return;

      setConversations((previous) =>
        previous.map((item) =>
          idOf(item) === conversationId
            ? { ...item, status: data.status }
            : item,
        ),
      );

      setSelected((previous) =>
        previous && idOf(previous) === conversationId
          ? { ...previous, status: data.status }
          : previous,
      );
    };

    const onUpdated = (data) => {
      const conversationId = String(data?.conversationId || data?._id || "");

      if (conversationId) refresh();

      if (conversationId === String(selectedIdRef.current)) {
        setSelected((previous) =>
          previous ? { ...previous, ...data } : previous,
        );
      }
    };

    socket.on("connect", join);
    socket.on("disconnect", disconnect);
    socket.on("connect_error", disconnect);
    socket.on("chat:new-conversation", refresh);
    socket.on("chat:conversation-updated", onUpdated);
    socket.on("chat:new-message", onMessage);
    socket.on("chat:typing", onTyping);
    socket.on("chat:status-updated", onStatus);

    socket.connect();

    return () => {
      clearTimeout(typingTimer.current);

      socket.off("connect", join);
      socket.off("disconnect", disconnect);
      socket.off("connect_error", disconnect);
      socket.off("chat:new-conversation", refresh);
      socket.off("chat:conversation-updated", onUpdated);
      socket.off("chat:new-message", onMessage);
      socket.off("chat:typing", onTyping);
      socket.off("chat:status-updated", onStatus);

      socket.disconnect();

      if (socketRef.current === socket) {
        socketRef.current = null;
      }
    };
  }, [adminToken, addMessage, showMessageNotification]);

  // Open a conversation and load its message history.
  const openConversation = async (item) => {
    const conversationId = idOf(item);

    if (!conversationId) return;

    const historyRequestId = ++historyRequestRef.current;

    selectedIdRef.current = conversationId;

    setSelected(item);
    setMobileDetail(true);
    setHistoryLoading(true);

    resetConversationView();

    socketRef.current?.emit(
      "chat:superadmin-open",
      { conversationId },
      () => {},
    );

    try {
      const response = await axios.get(
        `${ROOT}/conversations/${conversationId}/messages`,
        { headers },
      );

      // Ignore responses belonging to an older selection.
      if (
        historyRequestId !== historyRequestRef.current ||
        String(selectedIdRef.current) !== conversationId
      ) {
        return;
      }

      if (!response.data?.success) {
        throw new Error(response.data?.message || "Unable to load messages.");
      }

      const history = response.data.messages || [];

      messageIdsRef.current = new Set(
        history
          .filter((message) => message?._id)
          .map((message) => String(message._id)),
      );

      setMessages(history);
      setSelected(response.data.conversation || item);

      socketRef.current?.emit("chat:read", { conversationId }, () => {});

      fetchRef.current?.({
        silent: true,
        nextPage: 1,
      });
    } catch (err) {
      if (historyRequestId === historyRequestRef.current) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load messages.",
        );
      }
    } finally {
      if (historyRequestId === historyRequestRef.current) {
        setHistoryLoading(false);
      }
    }
  };

  // Send a message through the existing REST endpoint.
  const sendMessage = async (event) => {
    event.preventDefault();

    const cleanMessage = draft.trim();

    if (
      !cleanMessage ||
      !selected ||
      sending ||
      selected.status === "resolved"
    ) {
      return;
    }

    const conversationId = idOf(selected);

    try {
      setSending(true);
      setError("");

      const response = await axios.post(
        `${ROOT}/conversations/${conversationId}/messages`,
        { message: cleanMessage },
        { headers },
      );

      if (!response.data?.success || !response.data?.message) {
        throw new Error(response.data?.message || "Unable to send reply.");
      }

      // Avoid adding a duplicate if the socket event arrived first.
      addMessage(response.data.message);

      setDraft("");

      socketRef.current?.emit("chat:typing", {
        conversationId,
        isTyping: false,
      });

      fetchRef.current?.({
        silent: true,
        nextPage: 1,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Unable to send reply.",
      );
    } finally {
      setSending(false);
    }
  };

  // Update conversation status with rollback on failure.
  const updateStatus = async (nextStatus) => {
    if (!selected || updatingStatus || selected.status === nextStatus) {
      return;
    }

    const conversationId = idOf(selected);
    const previousStatus = selected.status;

    setUpdatingStatus(true);
    setError("");

    setSelected((previous) =>
      previous ? { ...previous, status: nextStatus } : previous,
    );

    setConversations((previous) =>
      previous.map((item) =>
        idOf(item) === conversationId ? { ...item, status: nextStatus } : item,
      ),
    );

    try {
      const response = await axios.patch(
        `${ROOT}/conversations/${conversationId}/status`,
        { status: nextStatus },
        { headers },
      );

      if (!response.data?.success) {
        throw new Error(response.data?.message || "Status update failed.");
      }

      if (response.data.conversation) {
        setSelected(response.data.conversation);
      }

      fetchRef.current?.({
        silent: true,
        nextPage: 1,
      });
    } catch (err) {
      setSelected((previous) =>
        previous && idOf(previous) === conversationId
          ? { ...previous, status: previousStatus }
          : previous,
      );

      setConversations((previous) =>
        previous.map((item) =>
          idOf(item) === conversationId
            ? { ...item, status: previousStatus }
            : item,
        ),
      );

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to update status.",
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Emit typing state while the admin is composing a reply.
  const handleDraft = (value) => {
    setDraft(value);

    if (!selected) return;

    const conversationId = idOf(selected);

    socketRef.current?.emit("chat:typing", {
      conversationId,
      isTyping: Boolean(value.trim()),
    });

    clearTimeout(typingTimer.current);

    typingTimer.current = setTimeout(() => {
      socketRef.current?.emit("chat:typing", {
        conversationId,
        isTyping: false,
      });
    }, 1000);
  };

  const handleBackToInbox = () => {
    setMobileDetail(false);
  };

  const filtered = useMemo(
    () =>
      conversations.filter(
        (item) => audience === "all" || audienceOf(item) === audience,
      ),
    [conversations, audience],
  );

  const counts = useMemo(() => {
    const result = Object.fromEntries(AUDIENCES.map((item) => [item.id, 0]));

    conversations.forEach((item) => {
      result.all += 1;

      const type = audienceOf(item);

      if (result[type] !== undefined) {
        result[type] += 1;
      }
    });

    return result;
  }, [conversations]);

  const unreadTotal = conversations.reduce(
    (sum, item) => sum + unreadOf(item),
    0,
  );

  const openTotal = conversations.filter(
    (item) => item.status === "open",
  ).length;

  const pendingTotal = conversations.filter(
    (item) => item.status === "pending",
  ).length;

  const resolvedTotal = conversations.filter(
    (item) => item.status === "resolved",
  ).length;

  const selectedType = selected ? audienceOf(selected) : "customer";

  const selectedMeta = META[selectedType] || META.customer;
  const SelectedIcon = selectedMeta.Icon;
  const person = selected ? personOf(selected) : {};
  const resolved = selected?.status === "resolved";
  const [filtersOpen, setFiltersOpen] = useState(false);
  const cx = (...classes) => classes.filter(Boolean).join(" ");
  useEffect(() => {
    if (!mobileDetail) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        handleBackToInbox();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileDetail]);

  useEffect(() => {
    return () => clearTimeout(notificationTimerRef.current);
  }, []);
  return (
    <div className="chat-dashboard relative flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-[#faf8fc] text-slate-800 shadow-sm md:rounded-xl md:border md:border-slate-200">
      <style>{`
        .chat-dashboard {
          --chat-green: #63854a;
          --chat-green-dark: #52743b;
        }

        .chat-scroll {
          scrollbar-width: thin;
          scrollbar-color: #d8e1d2 transparent;
        }

        .chat-scroll::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }

        .chat-scroll::-webkit-scrollbar-thumb {
          background: #d8e1d2;
          border-radius: 20px;
        }

        .chat-animate {
          animation: chatFadeIn .2s ease-out both;
        }

        @keyframes chatFadeIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .chat-animate {
            animation: none;
          }
        }
      `}</style>

      {typeof document !== "undefined" &&
        createPortal(
          <div className="pointer-events-none fixed inset-x-0 top-4 z-[99999] flex justify-end px-3 sm:right-5 sm:top-5 sm:left-auto sm:px-0">
            <AnimatePresence>
              {messageNotification && (
                <motion.div
                  key={messageNotification.id}
                  initial={{ opacity: 0, x: 45, y: -10, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 35, scale: 0.96 }}
                  transition={{
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-auto relative w-full max-w-[370px] overflow-hidden rounded-2xl border border-white/70 bg-white shadow-[0_15px_55px_rgba(44,24,52,0.18)]"
                >
                  <div className="flex items-start gap-3 p-4">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f5e6f5] to-[#e9e5ff] text-[#963d91]">
                      <MessageCircle size={21} />

                      <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[12px] font-extrabold text-[#49334b]">
                          New message received
                        </p>

                        <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-700">
                          LIVE
                        </span>
                      </div>

                      <p className="mt-1 truncate text-[11px] font-bold text-slate-600">
                        {messageNotification.sender}
                      </p>

                      <p className="mt-1 line-clamp-2 break-words text-[11px] leading-5 text-slate-500">
                        {messageNotification.message}
                      </p>

                      <p className="mt-2 text-[9px] font-medium text-slate-400">
                        Automatically closes in 5 seconds
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={closeMessageNotification}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                      aria-label="Close notification"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  {/* Five-second animated countdown */}
                  <div className="h-1 w-full bg-[#f3edf5]">
                    <motion.div
                      key={messageNotification.id}
                      initial={{ scaleX: 1 }}
                      animate={{ scaleX: 0 }}
                      transition={{ duration: 5, ease: "linear" }}
                      style={{ transformOrigin: "left" }}
                      className="h-full w-full bg-gradient-to-r from-[#e64b98] to-[#813a9e]"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>,
          document.body,
        )}

      {/* Dashboard header */}
      <header
        className={`shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-5 ${
          mobileDetail ? "hidden md:flex" : "flex"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#edf3e8] text-[#63854a]">
            <MessagesSquare size={21} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                Unified Support Center
              </h1>

              <span className="hidden rounded-full bg-[#eff5eb] px-2 py-1 text-[9px] font-bold text-[#63854a] sm:inline-flex">
                SUPER ADMIN
              </span>
            </div>

            <p className="mt-1 text-[10px] text-slate-500">
              Manage store conversations, customer support and public enquiries
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-bold ${
              connected
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {connected ? <Wifi size={12} /> : <WifiOff size={12} />}

            {connected ? "Live connection" : "Disconnected"}
          </div>

          <button
            type="button"
            onClick={() => fetchConversations({ nextPage: 1 })}
            disabled={loading}
            title="Refresh inbox"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-[#c8d8bd] hover:bg-[#f4f8f1] hover:text-[#63854a] disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </header>

      {/* Statistics */}
      {/* <section
        className={`shrink-0 grid-cols-2 gap-2 border-b border-slate-200 bg-white p-3 sm:grid-cols-4 sm:px-5 sm:py-4 ${
          mobileDetail ? "hidden md:grid" : "grid"
        }`}
      >
        {[
          {
            label: "Loaded chats",
            value: counts.all,
            Icon: MessagesSquare,
            color: "bg-slate-100 text-slate-700",
          },
          {
            label: "Open",
            value: openTotal,
            Icon: Activity,
            color: "bg-emerald-50 text-emerald-700",
          },
          {
            label: "Pending",
            value: pendingTotal,
            Icon: Clock3,
            color: "bg-amber-50 text-amber-700",
          },
          {
            label: "Unread",
            value: unreadTotal,
            Icon: MessageCircle,
            color: "bg-violet-50 text-violet-700",
          },
        ].map(({ label, value, Icon, color }) => (
          <div
            key={label}
            className="flex min-w-0 items-center gap-3 rounded-md border border-slate-300 bg-white px-3 py-3"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${color}`}
            >
              <Icon size={25} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold uppercase tracking-wider text-slate-900">
                {label}
              </p>

              <p className="mt-1 text-lg font-extrabold leading-none text-[#63854a]">
                {value}
              </p>
            </div>
          </div>
        ))}
      </section> */}

      {/* Compact Responsive Statistics */}
      <section
        className={`shrink-0 border-b border-slate-200 bg-white ${
          mobileDetail ? "hidden md:block" : "block"
        }`}
      >
        <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain px-3 py-2 scrollbar-hide sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:px-5 sm:py-3">
          {[
            {
              label: "Loaded chats",
              value: counts.all,
              Icon: MessagesSquare,
              color: "text-slate-600",
              bg: "bg-slate-100",
            },
            {
              label: "Open",
              value: openTotal,
              Icon: Activity,
              color: "text-emerald-700",
              bg: "bg-emerald-50",
            },
            {
              label: "Pending",
              value: pendingTotal,
              Icon: Clock3,
              color: "text-amber-700",
              bg: "bg-amber-50",
            },
            {
              label: "Unread",
              value: unreadTotal,
              Icon: MessageCircle,
              color: "text-violet-700",
              bg: "bg-violet-50",
            },
          ].map(({ label, value, Icon, color, bg }) => (
            <div
              key={label}
              className="flex min-w-[130px] shrink-0 items-center gap-2.5 rounded-xl border border-slate-100 bg-[#fcfcfd] px-3 py-2 transition-colors hover:border-slate-200 hover:bg-slate-50 sm:min-w-0 sm:px-3 sm:py-3"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${bg} ${color}`}
              >
                <Icon size={16} strokeWidth={2.2} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                  {label}
                </p>

                <p className="mt-0.5 text-base font-extrabold leading-none text-slate-800 sm:text-lg">
                  {value ?? 0}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main inbox and conversation area */}
      <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden">
        {/* Inbox sidebar */}

        <aside
          className={`
    flex min-h-0 min-w-0 shrink-0 flex-col
    overflow-hidden border-r border-slate-200 bg-white
    ${
      mobileDetail
        ? "hidden md:flex md:w-[280px] lg:w-[320px] xl:w-[360px]"
        : "w-full md:w-[280px] lg:w-[320px] xl:w-[360px]"
    }
  `}
        >
          {/* ================= COLLAPSIBLE FILTER PANEL ================= */}

          <div className="shrink-0 border-b border-slate-100 bg-white p-3.5">
            {/* Search + Filter Toggle */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative min-w-0 flex-1">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name, email or store..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-9 pr-9 text-[11px] outline-none transition placeholder:text-slate-400 focus:border-[#c65b98] focus:bg-white focus:ring-2 focus:ring-[#c65b98]/10"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              {/* Filter Toggle */}
              <button
                type="button"
                onClick={() => setFiltersOpen((prev) => !prev)}
                aria-expanded={filtersOpen}
                className={`relative flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border px-3 text-[11px] font-bold transition-all duration-200 ${
                  filtersOpen
                    ? "border-[#dba4c5] bg-gradient-to-r from-[#fff0f7] to-[#f4edff] text-[#a74782]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#dba4c5] hover:bg-[#fff6fa] hover:text-[#a74782]"
                }`}
              >
                <Filter size={14} />

                <span>Filters</span>

                <motion.span
                  animate={{ rotate: filtersOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ChevronDown size={14} />
                </motion.span>

                {/* Active filter indicator */}
                {(status !== "all" ||
                  scope !== "all" ||
                  priority !== "all" ||
                  audience !== "all") && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gradient-to-r from-[#e64b98] to-[#813a9e] px-1 text-[9px] font-bold text-white shadow-sm">
                    !
                  </span>
                )}
              </button>
            </div>

            {/* Expandable Filters */}
            <AnimatePresence initial={false}>
              {filtersOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0, y: -8 }}
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: -8 }}
                  transition={{
                    height: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.2 },
                    y: { duration: 0.2 },
                  }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 pt-4">
                    {/* Status Filters */}
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                          Conversation status
                        </span>
                      </div>

                      <div className="chat-scroll flex gap-1.5 overflow-x-auto pb-1">
                        {STATUSES.map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setStatus(value)}
                            className={`whitespace-nowrap rounded-lg border px-3 py-2 text-[10px] font-bold capitalize transition-all duration-200 ${
                              status === value
                                ? "border-[#c65b98] bg-gradient-to-r from-[#e64b98] to-[#963da3] text-white shadow-sm shadow-pink-200"
                                : "border-slate-200 bg-slate-50 text-slate-500 hover:border-[#e6b5d2] hover:bg-[#fff3f8] hover:text-[#a74782]"
                            }`}
                          >
                            {value}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Scope and Priority */}
                    <div className="grid grid-cols-2 gap-2">
                      <label className="min-w-0">
                        <span className="mb-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          <Filter size={11} />
                          Scope
                        </span>

                        <div className="relative">
                          <select
                            value={scope}
                            onChange={(event) => setScope(event.target.value)}
                            className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-2.5 py-2.5 pr-7 text-[11px] font-semibold text-slate-700 outline-none transition focus:border-[#c65b98] focus:ring-2 focus:ring-[#c65b98]/10"
                          >
                            <option value="all">All scopes</option>
                            <option value="store">Store chats</option>
                            <option value="platform">Platform chats</option>
                          </select>

                          <ChevronDown
                            size={12}
                            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                          />
                        </div>
                      </label>

                      <label className="min-w-0">
                        <span className="mb-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          Priority
                        </span>

                        <div className="relative">
                          <select
                            value={priority}
                            onChange={(event) =>
                              setPriority(event.target.value)
                            }
                            className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-2.5 py-2.5 pr-7 text-[11px] font-semibold text-slate-700 outline-none transition focus:border-[#c65b98] focus:ring-2 focus:ring-[#c65b98]/10"
                          >
                            <option value="all">All priorities</option>
                            <option value="urgent">Urgent</option>
                            <option value="high">High</option>
                            <option value="normal">Normal</option>
                            <option value="low">Low</option>
                          </select>

                          <ChevronDown
                            size={12}
                            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                          />
                        </div>
                      </label>
                    </div>

                    {/* Audience Filters */}
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                          Filter by audience
                        </span>

                        <span className="text-[9px] font-semibold text-[#a74782]">
                          {filtered.length} shown
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        {AUDIENCES.map(({ id, label, Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setAudience(id)}
                            className={`flex min-w-0 items-center justify-center gap-1 rounded-lg border px-1.5 py-2.5 text-[10px] font-bold transition-all duration-200 ${
                              audience === id
                                ? "border-[#dba4c5] bg-gradient-to-r from-[#fff0f7] to-[#f3edff] text-[#a74782] shadow-sm"
                                : "border-slate-200 bg-white text-slate-500 hover:border-[#e6b5d2] hover:bg-[#fff7fa]"
                            }`}
                          >
                            <Icon size={12} className="shrink-0" />
                            <span className="truncate">{label}</span>
                            <span className="opacity-70">{counts[id]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Reset Filters */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-[10px] text-slate-400">
                        {filtered.length} conversations found
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setStatus("all");
                          setScope("all");
                          setPriority("all");
                          setAudience("all");
                          setSearch("");
                        }}
                        className="flex items-center gap-1 text-[10px] font-bold text-[#b74785] transition hover:text-[#813a9e]"
                      >
                        <X size={12} />
                        Clear all filters
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Conversation list heading */}
          <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-2 py-1">
            <div>
              <h2 className="text-[13px] font-extrabold text-slate-800">
                Conversations
              </h2>

              <p className="mt-0.5 text-[11px] text-blue-700">
                {total} total conversations
              </p>
            </div>

            <span className="rounded-lg bg-[#eff5eb] px-2 py-1 text-[9px] font-bold text-[#63854a]">
              {filtered.length} loaded
            </span>
          </div>

          {/* ================= REALTIME CONVERSATION LIST ================= */}

          <div className="chat-scroll min-h-0 flex-1 overflow-y-auto bg-white">
            {/* Loading */}
            {loading && conversations.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-16">
                <LoaderCircle
                  size={25}
                  className="animate-spin text-[#d83291]"
                />
                <span className="text-[11px] font-medium text-slate-400">
                  Loading conversations...
                </span>
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                title="No conversations found"
                description="Try changing your search or filters to find conversations."
              />
            ) : (
              <div className="divide-y divide-slate-100/80">
                {filtered.map((item) => {
                  const type = audienceOf(item);
                  const config = META[type] || META.customer;
                  const Icon = config.Icon;
                  const active = idOf(selected) === idOf(item);
                  const unreadCount = unreadOf(item);

                  return (
                    <button
                      key={idOf(item)}
                      type="button"
                      onClick={() => openConversation(item)}
                      aria-current={active ? "true" : undefined}
                      className={cx(
                        "group relative flex w-full  items-center gap-3",
                        "px-3 py-3.5 text-left",
                        "transition-all duration-200",
                        active
                          ? "bg-[#63854a]/30"
                          : "bg-white hover:bg-[#faf8fb] border-b border-b-gray-300",
                      )}
                    >
                      {/* Active conversation indicator */}
                      <span
                        className={cx(
                          "absolute inset-y-0 left-0 w-[3px] rounded-r-full",
                          "transition-all duration-200",
                          active
                            ? "bg-gradient-to-b from-[#c7dbb8] to-[#6fa57b]"
                            : "bg-transparent",
                        )}
                      />

                      {/* Avatar */}
                      <div className="relative ml-1 shrink-0">
                        <div
                          className={cx(
                            "rounded-full p-[2px] transition-all duration-200",
                            active
                              ? "bg-gradient-to-br from-[#c7dbb8] to-[#66864d]"
                              : "bg-transparent border border-gray-400 group-hover:bg-[#f1dce9]",
                          )}
                        >
                          <div className="rounded-full bg-white p-[2px]">
                            <Avatar item={item} />
                          </div>
                        </div>

                        {/* Unread indicator */}
                        {unreadCount > 0 && (
                          <span
                            className="absolute -right-0.5 -top-0.5
                  h-3.5 w-3.5 rounded-full border-2
                  border-white bg-[#66864d]"
                          />
                        )}
                      </div>

                      {/* Conversation details */}
                      <div className="min-w-0 flex-1">
                        {/* Name and time */}
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={cx(
                              "truncate text-[14px] transition-colors",
                              unreadCount > 0
                                ? "font-extrabold text-[#302239]"
                                : "font-bold text-slate-800",
                              active && "text-[#66864d]",
                            )}
                          >
                            {nameOf(item)}
                          </p>

                          <span
                            className={cx(
                              "shrink-0 text-[10px] tabular-nums",
                              unreadCount > 0
                                ? "font-bold text-[#66864d]"
                                : "text-slate-600 font-semibold",
                            )}
                          >
                            {clock(item.lastMessageAt)}
                          </span>
                        </div>

                        {/* Last message */}
                        <div className="mt-1 flex min-w-0 items-center justify-between gap-2">
                          <p
                            className={cx(
                              "min-w-0 flex-1 truncate text-[10px]",
                              unreadCount > 0
                                ? "font-semibold text-slate-700"
                                : "font-normal text-slate-600",
                            )}
                          >
                            {item.lastMessage ||
                              item.subject ||
                              "Conversation started"}
                          </p>

                          {/* Unread message count */}
                          {unreadCount > 0 && (
                            <span
                              className="flex h-[19px] min-w-[19px]
                    shrink-0 items-center justify-center
                    rounded-full bg-gradient-to-r
                    from-[#66864d] to-[#667c55]
                    px-1.5 text-[9px] font-extrabold
                    text-white shadow-sm shadow-pink-200"
                            >
                              {unreadCount > 99 ? "99+" : unreadCount}
                            </span>
                          )}
                        </div>

                        {/* Conversation metadata */}
                        <div className="mt-2 flex min-w-0 items-center gap-1.5">
                          {/* Audience */}
                          <span
                            className={cx(
                              "inline-flex shrink-0 items-center gap-1",
                              "rounded-full px-1.5 py-1",
                              "text-[10px] font-bold",
                              config.badge,
                            )}
                          >
                            <Icon size={9} />
                            {config.label}
                          </span>

                          {/* Status */}
                          <span className="shrink-0">
                            <StatusBadge status={item.status} />
                          </span>

                          {/* Priority */}
                          <span className="shrink-0">
                            <PriorityBadge priority={item.priority} />
                          </span>

                          {/* Store */}
                          <span className="min-w-0 truncate text-[10px] text-gray-600">
                            {storeOf(item)}
                          </span>
                        </div>
                      </div>

                      {/* Selected arrow */}
                      <ChevronRight
                        size={14}
                        className={cx(
                          "shrink-0 transition-all duration-200",
                          active
                            ? "translate-x-0 text-[#66864d] opacity-100"
                            : "-translate-x-1 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Load more */}
            {hasMore && (
              <button
                type="button"
                disabled={loading}
                onClick={() => fetchConversations({ nextPage: page + 1 })}
                className="flex w-full items-center justify-center gap-2
        border-t border-slate-100 px-4 py-4
        text-[10px] font-bold text-[#b74785]
        transition hover:bg-[#fff4f9] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={13} className="animate-spin" />
                    Loading conversations...
                  </>
                ) : (
                  <>
                    <ChevronDown size={13} />
                    Load more conversations
                  </>
                )}
              </button>
            )}
          </div>
        </aside>

        {/* Conversation detail */}

        <motion.main
          initial={false}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`
    flex sm:max-h-[70vh] min-w-0 flex-col overflow-hidden bg-[#faf8fc]
    ${
      mobileDetail
        ? "fixed inset-0 z-[100] h-[100dvh] w-full max-w-none translate-x-0 border-0 md:relative md:inset-auto md:z-auto md:h-auto md:w-auto md:flex-1 md:border-l md:border-slate-200"
        : "hidden md:flex md:flex-1"
    }
  `}
        >
          {!selected ? (
            <EmptyState
              title="Welcome to your support inbox"
              description="Select a conversation from the inbox to view its messages, identify the sender and respond in real time."
              Icon={MessagesSquare}
            />
          ) : (
            <>
              {/* Conversation header */}

              <header className="relative z-20 flex min-h-[68px] shrink-0 items-center justify-between gap-2 border-b border-[#eee5f1] bg-white px-3 py-2.5 shadow-sm sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleBackToInbox}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8eff8] text-[#9d438e] transition active:scale-95 hover:bg-[#f1e3f2] md:hidden"
                    aria-label="Back to inbox"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <div className="relative shrink-0">
                    <Avatar item={selected} size="large" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-extrabold text-[#49334b]">
                      {nameOf(selected)}
                    </h2>
                    <p className="mt-1 truncate text-[10px] text-slate-500">
                      {emailOf(selected)}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Support conversation
                    </span>
                  </div>
                </div>

                <div className="relative shrink-0">
                  <select
                    value={selected.status || "open"}
                    disabled={updatingStatus}
                    onChange={(event) => updateStatus(event.target.value)}
                    className="max-w-[105px] appearance-none rounded-xl border border-[#eee5f1] bg-[#faf7fc] py-2.5 pl-2.5 pr-7 text-[10px] font-bold capitalize text-[#49334b] outline-none focus:border-[#b66bb1] disabled:opacity-50 sm:max-w-[130px]"
                  >
                    <option value="open">Open</option>
                    <option value="pending">Pending</option>
                    <option value="resolved">Resolved</option>
                  </select>

                  <ChevronDown
                    size={12}
                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </header>

              {/* Conversation information */}
              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 bg-white px-4 py-3 text-[11px] text-slate-700 sm:px-5">
                <span className="flex items-center gap-1.5">
                  <Building2 size={12} className="text-[#63854a]" />
                  {storeOf(selected)}
                </span>

                <span className="flex items-center gap-1.5">
                  <User size={12} className="text-[#63854a]" />
                  {person?.isGuest ? "Guest visitor" : selectedMeta.label}
                </span>

                {person?.phone && (
                  <span className="flex items-center gap-1.5">
                    <MessageCircle size={12} />
                    {person.phone}
                  </span>
                )}

                <span className="flex items-center gap-1.5">
                  <Clock3 size={12} />
                  Started {dateText(selected.createdAt)}
                </span>

                {selected.category && (
                  <span className="rounded-md bg-slate-100 px-2 py-1 capitalize text-slate-500">
                    {selected.category}
                  </span>
                )}
              </div>

              {/* Message history */}
              <div className="chat-scroll min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-3 sm:px-5 sm:py-5">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
                  <div className="mx-auto w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[8px] text-slate-400 shadow-sm">
                    Conversation started · {dateText(selected.createdAt)}
                  </div>

                  {historyLoading && messages.length === 0 && (
                    <div className="flex justify-center py-12">
                      <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-3 text-[10px] text-slate-500 shadow-sm">
                        <LoaderCircle
                          size={15}
                          className="animate-spin text-[#63854a]"
                        />
                        Loading conversation history...
                      </div>
                    </div>
                  )}

                  {!historyLoading && messages.length === 0 && (
                    <div className="py-8 text-center">
                      <MessageCircle
                        size={25}
                        className="mx-auto text-slate-300"
                      />

                      <p className="mt-3 text-[10px] font-bold text-slate-500">
                        No messages yet
                      </p>

                      <p className="mt-1 text-[9px] text-slate-400">
                        Send a reply to start the conversation.
                      </p>
                    </div>
                  )}

                  {messages.map((item) => {
                    const mine = item.senderType === "superadmin";
                    const system = item.senderType === "system";
                    const bot = item.senderType === "bot";

                    if (system) {
                      return (
                        <div
                          key={item._id}
                          className="chat-animate flex justify-center"
                        >
                          <p className="max-w-[85%] rounded-full bg-slate-100 px-3 py-1.5 text-center text-[13px] text-slate-700">
                            {item.message}
                          </p>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={item._id}
                        className={`chat-animate flex ${
                          mine ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div className="max-w-[88%] sm:max-w-[72%]">
                          <p
                            className={`mb-1.5 flex items-center gap-1 text-[10px] font-bold text-slate-500 ${
                              mine ? "justify-end" : ""
                            }`}
                          >
                            {mine ? (
                              "You · Super Admin"
                            ) : bot ? (
                              <>
                                <Bot size={10} />
                                Automated assistant
                              </>
                            ) : (
                              item.senderName ||
                              (item.senderType === "admin"
                                ? "Administrator"
                                : item.senderType === "customer"
                                  ? "Customer"
                                  : "Support")
                            )}
                          </p>

                          <div
                            className={`rounded-2xl px-3.5 py-2.5 shadow-sm ${
                              mine
                                ? "rounded-br-sm bg-[#63854a] text-white"
                                : bot
                                  ? "rounded-bl-sm border border-violet-400 bg-white text-slate-800"
                                  : "rounded-bl-sm border border-slate-400 bg-white text-slate-800"
                            }`}
                          >
                            <p className="whitespace-pre-wrap break-words text-md leading-relaxed">
                              {item.message}
                            </p>

                            <div
                              className={`mt-2 flex items-center justify-end gap-1 text-[10px] ${
                                mine ? "text-white/65" : "text-slate-400"
                              }`}
                            >
                              {clock(item.createdAt)}

                              {mine && <CheckCheck size={11} />}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {typing && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-sm">
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#63854a]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#63854a] [animation-delay:120ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#63854a] [animation-delay:240ms]" />
                          <span className="ml-1 text-[9px] text-slate-400">
                            Typing...
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-rose-100 bg-rose-50 px-4 py-2.5 text-[10px] text-rose-700">
                  <span className="min-w-0">{error}</span>

                  <button
                    type="button"
                    onClick={() => setError("")}
                    className="shrink-0 rounded-md p-1 hover:bg-rose-100"
                    aria-label="Dismiss error"
                  >
                    <X size={13} />
                  </button>
                </div>
              )}

              {/* Reply area */}
              {resolved ? (
                <div className="flex shrink-0 flex-col items-center justify-center gap-1 border-t border-slate-200 bg-white px-4 py-5 text-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check size={17} />
                  </div>

                  <p className="mt-1 text-[11px] font-extrabold text-slate-700">
                    Conversation resolved
                  </p>

                  <p className="text-[9px] text-slate-400">
                    Change the status to Open or Pending to reply again.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={sendMessage}
                  className="relative z-20 block w-full shrink-0 border-t border-slate-200 bg-white p-3 pb-[calc(12px+env(safe-area-inset-bottom))] sm:p-4"
                >
                  <div className="mx-auto flex max-w-4xl place-items-center justify-between  gap-2">
                    <div className="min-w-0 flex-1">
                      <textarea
                        value={draft}
                        onChange={(event) => handleDraft(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" && !event.shiftKey) {
                            event.preventDefault();

                            if (!sending && draft.trim()) {
                              sendMessage(event);
                            }
                          }
                        }}
                        rows={1}
                        maxLength={4000}
                        placeholder="Write your reply... Press Enter to send"
                        className="max-h-32 min-h-[44px] w-full resize-y rounded-md border border-slate-300 bg-slate-50 px-3.5 py-3 text-[11px] leading-relaxed outline-none transition placeholder:text-slate-400 focus:border-[#9db58c] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10"
                      />

                      <div className="mt-1 flex justify-between px-1">
                        <span className="text-[8px] text-slate-400">
                          Enter to send · Shift + Enter for new line
                        </span>

                        <span className="text-[8px] text-slate-400">
                          {draft.length}/4000
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={sending || !draft.trim()}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#63854a] text-white shadow-sm transition hover:bg-[#52743b] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Send reply"
                    >
                      {sending ? (
                        <LoaderCircle size={17} className="animate-spin" />
                      ) : (
                        <Send size={16} />
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </motion.main>
      </div>
    </div>
  );
}
