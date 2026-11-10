// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import axios from "axios";
// import {
//   MessageCircle,
//   X,
//   Minus,
//   Send,
//   Headphones,
//   Sparkles,
//   ShieldCheck,
//   Wifi,
//   WifiOff,
//   LoaderCircle,
//   CheckCheck,
//   ArrowRight,
//   Plus,
//   Bot,
//   ShoppingBag,
//   LifeBuoy,
//   Package,
//   CreditCard,
//   Truck,
//   RotateCcw,
// } from "lucide-react";
// import { createChatSocket } from "../../services/chatSocket";

// /**
//  * Platform-level public chatbot.
//  *
//  * IMPORTANT:
//  * This component intentionally does not accept shopId and never calls a
//  * shop-scoped URL. It expects the public backend endpoints documented below.
//  *
//  * POST   /api/public-chat/start
//  * GET    /api/public-chat/:conversationId/messages
//  * POST   /api/public-chat/:conversationId/messages
//  * PATCH  /api/public-chat/:conversationId/close
//  *
//  * Socket event expected from backend:
//  *   chat:public-customer-join
//  *   chat:new-message
//  *   chat:typing
//  *   chat:status-updated
//  */
// const API = import.meta.env.VITE_APP_BACKEND_API_URL;
// const PUBLIC_CHAT_BASE = `${API}/api/public-chat`;

// const QUICK_ACTIONS = [
//   {
//     label: "Platform enquiry",
//     text: "I have a question about the platform",
//     Icon: ShoppingBag,
//   },
//   {
//     label: "Technical support",
//     text: "I need technical support",
//     Icon: LifeBuoy,
//   },
//   { label: "Order help", text: "I need help with an order", Icon: Package },
//   {
//     label: "Payment issue",
//     text: "I need help with a payment",
//     Icon: CreditCard,
//   },
//   { label: "Delivery help", text: "I need help with delivery", Icon: Truck },
//   {
//     label: "Talk to a person",
//     text: "I want to talk to a support agent",
//     Icon: Headphones,
//   },
// ];

// const timeLabel = (value) => {
//   if (!value) return "";
//   const date = new Date(value);
//   return Number.isNaN(date.getTime())
//     ? ""
//     : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
// };

// const normalizeMessage = (item) => ({
//   ...item,
//   _id: String(item?._id || item?.id || ""),
// });

// export default function PublicClientChatbot({
//   title = "Platform Support",
//   subtitle = "How can we help you today?",
// }) {
//   const [open, setOpen] = useState(false);
//   const [minimized, setMinimized] = useState(false);
//   const [step, setStep] = useState("welcome");
//   const [category, setCategory] = useState("general");
//   const [form, setForm] = useState({ name: "", email: "", phone: "" });
//   const [conversation, setConversation] = useState(null);
//   const [customerToken, setCustomerToken] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [draft, setDraft] = useState("");
//   const [typing, setTyping] = useState(false);
//   const [starting, setStarting] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [historyLoading, setHistoryLoading] = useState(false);
//   const [connected, setConnected] = useState(false);
//   const [unread, setUnread] = useState(0);
//   const [error, setError] = useState("");
//   const [showQuickActions, setShowQuickActions] = useState(true);

//   const socketRef = useRef(null);
//   const bottomRef = useRef(null);
//   const inputRef = useRef(null);
//   const typingTimer = useRef(null);
//   const openRef = useRef(open);
//   const messageIdsRef = useRef(new Set());
//   const storageKey = "public-platform-chat:v1";

//   const headers = useMemo(
//     () => ({ "x-chat-token": customerToken }),
//     [customerToken],
//   );

//   useEffect(() => {
//     openRef.current = open;
//   }, [open]);

//   const scrollToBottom = useCallback((behavior = "smooth") => {
//     requestAnimationFrame(() =>
//       bottomRef.current?.scrollIntoView({ behavior, block: "end" }),
//     );
//   }, []);

//   const addMessage = useCallback((incoming) => {
//     const item = normalizeMessage(incoming);
//     if (!item._id || messageIdsRef.current.has(item._id)) return false;
//     messageIdsRef.current.add(item._id);
//     setMessages((old) =>
//       [...old, item].sort(
//         (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
//       ),
//     );
//     return true;
//   }, []);

//   // Restore a public chat session without requiring an account or shop context.
//   useEffect(() => {
//     try {
//       const saved = sessionStorage.getItem(storageKey);
//       if (!saved) return;
//       const data = JSON.parse(saved);
//       if (data?.conversation?._id && data?.customerToken) {
//         setConversation(data.conversation);
//         setCustomerToken(data.customerToken);
//         setForm(data.form || { name: "", email: "", phone: "" });
//         setCategory(data.conversation.category || "general");
//         setStep("chat");
//       }
//     } catch {
//       sessionStorage.removeItem(storageKey);
//     }
//   }, []);

//   // Load public conversation history.
//   useEffect(() => {
//     if (!conversation?._id || !customerToken) return;
//     let cancelled = false;

//     (async () => {
//       setHistoryLoading(true);
//       try {
//         const res = await axios.get(
//           `${PUBLIC_CHAT_BASE}/${conversation._id}/messages`,
//           { headers },
//         );
//         if (cancelled || !res.data?.success) return;

//         const history = (res.data.messages || []).map(normalizeMessage);
//         history.forEach(
//           (item) => item._id && messageIdsRef.current.add(item._id),
//         );
//         setMessages((old) => {
//           const map = new Map();
//           [...history, ...old].forEach((item) => {
//             if (item?._id) map.set(String(item._id), item);
//           });
//           return [...map.values()].sort(
//             (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
//           );
//         });
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err.response?.data?.message || "Unable to load chat history.",
//           );
//         }
//       } finally {
//         if (!cancelled) setHistoryLoading(false);
//       }
//     })();

//     return () => {
//       cancelled = true;
//     };
//   }, [conversation?._id, customerToken, headers]);

//   // Public socket handshake deliberately has no shopId.
//   useEffect(() => {
//     if (!conversation?._id || !customerToken) return;
//     const socket = createChatSocket();
//     socketRef.current = socket;

//     const join = () => {
//       socket.emit(
//         "chat:public-customer-join",
//         { conversationId: conversation._id, customerToken },
//         (result) => {
//           if (!result?.success) {
//             setConnected(false);
//             setError(result?.message || "Unable to verify this chat session.");
//             return;
//           }
//           setConnected(true);
//           socket.emit(
//             "chat:read",
//             { conversationId: conversation._id },
//             () => {},
//           );
//         },
//       );
//     };

//     const onMessage = (incoming) => {
//       if (String(incoming?.conversationId) !== String(conversation._id)) return;
//       const inserted = addMessage(incoming);
//       if (inserted && incoming.senderType !== "customer") {
//         if (!openRef.current) setUnread((count) => count + 1);
//         else
//           socket.emit(
//             "chat:read",
//             { conversationId: conversation._id },
//             () => {},
//           );
//       }
//     };

//     const onTyping = (data) => {
//       if (
//         String(data?.conversationId) === String(conversation._id) &&
//         ["admin", "superadmin", "bot"].includes(data.senderType)
//       )
//         setTyping(Boolean(data.isTyping));
//     };

//     const onStatus = (data) => {
//       if (String(data?.conversationId) === String(conversation._id)) {
//         setConversation((old) => (old ? { ...old, status: data.status } : old));
//       }
//     };

//     const onDisconnect = () => {
//       setConnected(false);
//       setTyping(false);
//     };

//     socket.on("connect", join);
//     socket.on("disconnect", onDisconnect);
//     socket.on("connect_error", onDisconnect);
//     socket.on("chat:new-message", onMessage);
//     socket.on("chat:typing", onTyping);
//     socket.on("chat:status-updated", onStatus);
//     socket.connect();

//     return () => {
//       clearTimeout(typingTimer.current);
//       socket.off("connect", join);
//       socket.off("disconnect", onDisconnect);
//       socket.off("connect_error", onDisconnect);
//       socket.off("chat:new-message", onMessage);
//       socket.off("chat:typing", onTyping);
//       socket.off("chat:status-updated", onStatus);
//       socket.disconnect();
//       if (socketRef.current === socket) socketRef.current = null;
//     };
//   }, [conversation?._id, customerToken, addMessage]);

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages, typing, scrollToBottom]);

//   useEffect(() => {
//     if (!open || minimized || step !== "chat") return;
//     const timer = setTimeout(() => inputRef.current?.focus(), 120);
//     return () => clearTimeout(timer);
//   }, [open, minimized, step]);

//   const startChat = async (event) => {
//     event.preventDefault();
//     if (!form.name.trim() || starting) return;

//     setStarting(true);
//     setError("");
//     try {
//       const payload = {
//         name: form.name.trim(),
//         email: form.email.trim(),
//         phone: form.phone.trim(),
//         category,
//         subject:
//           category === "technical"
//             ? "Technical support"
//             : "Public platform enquiry",
//         channel: "public-client",
//         isGuest: true,
//       };

//       const res = await axios.post(`${PUBLIC_CHAT_BASE}/start`, payload);
//       if (
//         !res.data?.success ||
//         !res.data?.conversation?._id ||
//         !res.data?.customerToken
//       ) {
//         throw new Error(
//           res.data?.message || "Unable to create a public chat session.",
//         );
//       }

//       const nextConversation = res.data.conversation;
//       const nextToken = res.data.customerToken;
//       setConversation(nextConversation);
//       setCustomerToken(nextToken);
//       setMessages([]);
//       messageIdsRef.current.clear();
//       setUnread(0);
//       setShowQuickActions(true);
//       setStep("chat");

//       sessionStorage.setItem(
//         storageKey,
//         JSON.stringify({
//           conversation: nextConversation,
//           customerToken: nextToken,
//           form,
//         }),
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           "Unable to start chat. Please try again.",
//       );
//     } finally {
//       setStarting(false);
//     }
//   };

//   const sendMessage = async (event, quickText) => {
//     event?.preventDefault();
//     const clean = String(quickText ?? draft).trim();
//     if (
//       !clean ||
//       !conversation?._id ||
//       sending ||
//       conversation.status === "resolved"
//     )
//       return;

//     setError("");
//     setSending(true);
//     if (!quickText) setDraft("");
//     clearTimeout(typingTimer.current);
//     socketRef.current?.emit("chat:typing", {
//       conversationId: conversation._id,
//       isTyping: false,
//     });

//     try {
//       const res = await axios.post(
//         `${PUBLIC_CHAT_BASE}/${conversation._id}/messages`,
//         { message: clean },
//         { headers },
//       );
//       if (!res.data?.success || !res.data?.message) {
//         throw new Error(res.data?.message || "Message could not be sent.");
//       }
//       addMessage(res.data.message);
//       setShowQuickActions(false);
//     } catch (err) {
//       if (!quickText) setDraft(clean);
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           "Message could not be sent.",
//       );
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleTyping = (value) => {
//     setDraft(value);
//     if (!conversation?._id) return;
//     socketRef.current?.emit("chat:typing", {
//       conversationId: conversation._id,
//       isTyping: Boolean(value.trim()),
//     });
//     clearTimeout(typingTimer.current);
//     typingTimer.current = setTimeout(() => {
//       socketRef.current?.emit("chat:typing", {
//         conversationId: conversation._id,
//         isTyping: false,
//       });
//     }, 1200);
//   };

//   const closeChat = async () => {
//     if (!conversation?._id || conversation.status === "resolved") return;
//     if (!window.confirm("End this conversation?")) return;

//     try {
//       await axios.patch(
//         `${PUBLIC_CHAT_BASE}/${conversation._id}/close`,
//         {},
//         { headers },
//       );
//       const updated = { ...conversation, status: "resolved" };
//       setConversation(updated);
//       sessionStorage.setItem(
//         storageKey,
//         JSON.stringify({ conversation: updated, customerToken, form }),
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Unable to close this conversation.",
//       );
//     }
//   };

//   const newChat = () => {
//     setConversation(null);
//     setCustomerToken("");
//     setMessages([]);
//     messageIdsRef.current.clear();
//     setDraft("");
//     setUnread(0);
//     setError("");
//     setShowQuickActions(true);
//     setForm({ name: "", email: "", phone: "" });
//     setStep("welcome");
//     sessionStorage.removeItem(storageKey);
//   };

//   const openChat = () => {
//     setOpen(true);
//     setMinimized(false);
//     setUnread(0);
//     if (conversation?._id) {
//       socketRef.current?.emit(
//         "chat:read",
//         { conversationId: conversation._id },
//         () => {},
//       );
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @keyframes public-chat-enter { from { opacity:0;transform:translateY(16px) scale(.975) } to { opacity:1;transform:translateY(0) scale(1) } }
//         @keyframes public-chat-msg { from { opacity:0;transform:translateY(8px) } to { opacity:1;transform:translateY(0) } }
//         @keyframes public-chat-dot { 0%,60%,100% { transform:translateY(0);opacity:.4 } 30% { transform:translateY(-4px);opacity:1 } }
//         @keyframes public-chat-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(99,133,74,.25) } 50% { box-shadow:0 0 0 9px rgba(99,133,74,0) } }
//         .public-chat-enter { animation:public-chat-enter .24s cubic-bezier(.2,.8,.2,1) both }
//         .public-chat-msg { animation:public-chat-msg .2s ease-out both }
//         .public-chat-dot { animation:public-chat-dot 1s ease-in-out infinite }
//         .public-chat-dot:nth-child(2) { animation-delay:.14s }
//         .public-chat-dot:nth-child(3) { animation-delay:.28s }
//         .public-chat-pulse { animation:public-chat-pulse 2.2s infinite }
//         @media(prefers-reduced-motion:reduce){.public-chat-enter,.public-chat-msg,.public-chat-dot,.public-chat-pulse{animation:none!important;transition:none!important}}
//       `}</style>

//       {!open && (
//         <button
//           type="button"
//           onClick={openChat}
//           aria-label="Open public support chatbot"
//           className="public-chat-pulse fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#63854a] text-white shadow-[0_12px_35px_rgba(35,75,31,.32)] transition hover:-translate-y-1 hover:bg-[#52743b] active:scale-95 sm:bottom-6 sm:right-6"
//         >
//           <MessageCircle size={25} />
//           <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
//           {unread > 0 && (
//             <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
//               {unread > 9 ? "9+" : unread}
//             </span>
//           )}
//         </button>
//       )}

//       {open && (
//         <section
//           aria-label="Public client support chatbot"
//           className={`public-chat-enter fixed z-[1000] flex flex-col overflow-hidden border border-gray-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,.24)] ${
//             minimized
//               ? "bottom-3 right-3 h-[66px] w-[calc(100%-24px)] rounded-2xl sm:bottom-6 sm:right-6 sm:w-[390px]"
//               : "inset-0 h-[100dvh] w-full rounded-none sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(700px,calc(100dvh-48px))] sm:w-[400px] sm:rounded-[26px]"
//           }`}
//         >
//           <header className="relative flex shrink-0 items-center justify-between overflow-hidden bg-[#17251b] px-4 py-3.5 text-white">
//             <div className="pointer-events-none absolute -right-8 -top-16 h-40 w-40 rounded-full bg-[#63854a]/30 blur-2xl" />
//             <div className="relative flex min-w-0 items-center gap-3">
//               <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#63854a]">
//                 <Headphones size={20} />
//                 <span
//                   className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#17251b] ${connected ? "bg-emerald-400" : "bg-amber-400"}`}
//                 />
//               </div>
//               <div className="min-w-0">
//                 <h3 className="truncate text-sm font-extrabold">{title}</h3>
//                 <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/65">
//                   {connected ? (
//                     <Wifi size={11} className="text-emerald-300" />
//                   ) : (
//                     <WifiOff size={11} />
//                   )}
//                   {connected
//                     ? "Live connection"
//                     : conversation
//                       ? "Reconnecting..."
//                       : "Public support"}
//                 </p>
//               </div>
//             </div>
//             <div className="relative flex shrink-0 items-center gap-1">
//               <button
//                 type="button"
//                 onClick={() => setMinimized((v) => !v)}
//                 aria-label="Minimize chat"
//                 className="rounded-xl p-2 text-white/75 hover:bg-white/10"
//               >
//                 <Minus size={18} />
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setOpen(false);
//                   setMinimized(false);
//                 }}
//                 aria-label="Close chat"
//                 className="rounded-xl p-2 text-white/75 hover:bg-white/10"
//               >
//                 <X size={19} />
//               </button>
//             </div>
//           </header>

//           {!minimized && (
//             <>
//               {step === "welcome" ? (
//                 <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f8faf7]">
//                   <div className="relative overflow-hidden bg-[#17251b] px-5 pb-8 pt-5 text-white">
//                     <div className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full border-[26px] border-white/[.045]" />
//                     <div className="relative">
//                       <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[9px] font-extrabold tracking-[.16em] text-[#c7e2ad]">
//                         <Sparkles size={11} /> PUBLIC CLIENT ASSISTANT
//                       </span>
//                       <h2 className="mt-4 max-w-[290px] text-[27px] font-black leading-[1.08]">
//                         Welcome!
//                         <span className="block text-[#b9d99a]">{subtitle}</span>
//                       </h2>
//                       <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-white/65">
//                         No login, account or store selection is required. Leave
//                         your contact details and start a conversation.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="-mt-3 flex-1 rounded-t-[26px] bg-[#f8faf7] px-5 pb-6 pt-5">
//                     <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.14em] text-gray-500">
//                       What do you need help with?
//                     </p>
//                     <div className="grid grid-cols-2 gap-2.5">
//                       <button
//                         type="button"
//                         onClick={() => setCategory("general")}
//                         className={`rounded-2xl border p-3 text-left transition ${category === "general" ? "border-[#63854a] bg-[#edf4e7] shadow-sm" : "border-gray-200 bg-white hover:border-[#b5c9a6]"}`}
//                       >
//                         <span
//                           className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${category === "general" ? "bg-[#63854a] text-white" : "bg-[#edf4e7] text-[#63854a]"}`}
//                         >
//                           <ShoppingBag size={18} />
//                         </span>
//                         <span className="block text-xs font-extrabold text-gray-900">
//                           General enquiry
//                         </span>
//                         <span className="mt-1 block text-[10px] text-gray-500">
//                           Platform information
//                         </span>
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => setCategory("technical")}
//                         className={`rounded-2xl border p-3 text-left transition ${category === "technical" ? "border-[#63854a] bg-[#edf4e7] shadow-sm" : "border-gray-200 bg-white hover:border-[#b5c9a6]"}`}
//                       >
//                         <span
//                           className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${category === "technical" ? "bg-[#63854a] text-white" : "bg-[#edf4e7] text-[#63854a]"}`}
//                         >
//                           <LifeBuoy size={18} />
//                         </span>
//                         <span className="block text-xs font-extrabold text-gray-900">
//                           Technical support
//                         </span>
//                         <span className="mt-1 block text-[10px] text-gray-500">
//                           Issues and assistance
//                         </span>
//                       </button>
//                     </div>

//                     <form onSubmit={startChat} className="mt-5 space-y-3">
//                       <div>
//                         <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
//                           Your name <span className="text-rose-500">*</span>
//                         </label>
//                         <input
//                           value={form.name}
//                           onChange={(e) =>
//                             setForm((p) => ({ ...p, name: e.target.value }))
//                           }
//                           placeholder="Enter your name"
//                           autoComplete="name"
//                           maxLength={100}
//                           required
//                           className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>
//                       <div>
//                         <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
//                           Email address <span className="text-rose-500">*</span>
//                         </label>
//                         <input
//                           type="email"
//                           value={form.email}
//                           onChange={(e) =>
//                             setForm((p) => ({ ...p, email: e.target.value }))
//                           }
//                           placeholder="you@example.com"
//                           autoComplete="email"
//                           maxLength={150}
//                           required
//                           className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>
//                       <div>
//                         <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
//                           Phone number{" "}
//                           <span className="font-normal text-gray-400">
//                             (optional)
//                           </span>
//                         </label>
//                         <input
//                           type="tel"
//                           value={form.phone}
//                           onChange={(e) =>
//                             setForm((p) => ({ ...p, phone: e.target.value }))
//                           }
//                           placeholder="Enter phone number"
//                           autoComplete="tel"
//                           maxLength={20}
//                           className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>
//                       {error && (
//                         <p
//                           role="alert"
//                           className="rounded-md border border-rose-100 bg-rose-50 px-3 py-2 text-[11px] text-rose-600"
//                         >
//                           {error}
//                         </p>
//                       )}
//                       <button
//                         type="submit"
//                         disabled={
//                           starting || !form.name.trim() || !form.email.trim()
//                         }
//                         className="flex w-full items-center justify-center gap-2 rounded-md bg-[#63854a] py-3.5 text-xs font-extrabold text-white shadow-lg shadow-[#63854a]/15 transition hover:bg-[#52743b] disabled:opacity-50"
//                       >
//                         {starting ? (
//                           <>
//                             <LoaderCircle size={15} className="animate-spin" />{" "}
//                             Creating session...
//                           </>
//                         ) : (
//                           <>
//                             Start public chat <ArrowRight size={15} />
//                           </>
//                         )}
//                       </button>
//                     </form>
//                     <p className="mt-4 text-center text-[9px] text-gray-400">
//                       <ShieldCheck size={11} className="mr-1 inline" /> Your
//                       details are used to respond to this enquiry
//                     </p>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 py-2.5">
//                     <div className="min-w-0">
//                       <p className="truncate text-[11px] font-extrabold text-gray-800">
//                         {category === "technical"
//                           ? "Technical support"
//                           : "General enquiry"}
//                       </p>
//                       <p className="mt-0.5 flex items-center gap-1 text-[9px] text-gray-400">
//                         <span
//                           className={`h-1.5 w-1.5 rounded-full ${conversation?.status === "resolved" ? "bg-gray-300" : connected ? "bg-emerald-500" : "bg-amber-400"}`}
//                         />
//                         {conversation?.status === "resolved"
//                           ? "Conversation closed"
//                           : connected
//                             ? "Replies appear here instantly"
//                             : "Connecting to support"}
//                       </p>
//                     </div>
//                     {conversation?.status !== "resolved" && (
//                       <button
//                         type="button"
//                         onClick={closeChat}
//                         className="rounded-lg px-2 py-1.5 text-[9px] font-bold text-gray-400 hover:bg-rose-50 hover:text-rose-600"
//                       >
//                         End chat
//                       </button>
//                     )}
//                   </div>

//                   <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f6f8f5] px-3.5 py-4 sm:px-4">
//                     <div className="mx-auto mb-4 flex max-w-[92%] items-center gap-2 rounded-full border border-gray-100 bg-white px-3 py-2 text-[9px] text-gray-500 shadow-sm">
//                       <ShieldCheck
//                         size={12}
//                         className="shrink-0 text-[#63854a]"
//                       />{" "}
//                       Public support conversation
//                     </div>
//                     {historyLoading && messages.length === 0 && (
//                       <div className="flex justify-center py-6">
//                         <LoaderCircle
//                           size={20}
//                           className="animate-spin text-[#63854a]"
//                         />
//                       </div>
//                     )}
//                     {messages.map((item) => {
//                       const isCustomer = item.senderType === "customer";
//                       const isBot = item.senderType === "bot";
//                       if (item.senderType === "system")
//                         return (
//                           <div
//                             key={item._id}
//                             className="public-chat-msg my-2 text-center text-[9px] text-gray-400"
//                           >
//                             {item.message}
//                           </div>
//                         );
//                       return (
//                         <div
//                           key={item._id}
//                           className={`public-chat-msg mb-3 flex ${isCustomer ? "justify-end" : "justify-start"}`}
//                         >
//                           {!isCustomer && (
//                             <div
//                               className={`mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${isBot ? "bg-violet-100 text-violet-600" : "bg-[#eaf1e4] text-[#63854a]"}`}
//                             >
//                               {isBot ? (
//                                 <Bot size={14} />
//                               ) : (
//                                 <Headphones size={14} />
//                               )}
//                             </div>
//                           )}
//                           <div className="max-w-[84%] sm:max-w-[82%]">
//                             {!isCustomer && (
//                               <p className="mb-1 ml-1 flex items-center gap-1 text-[9px] font-bold text-gray-400">
//                                 {isBot
//                                   ? "Automated assistant"
//                                   : item.senderName || "Support team"}
//                                 {isBot && (
//                                   <Sparkles
//                                     size={10}
//                                     className="text-violet-400"
//                                   />
//                                 )}
//                               </p>
//                             )}
//                             <div
//                               className={`rounded-[18px] px-3.5 py-2.5 text-[12px] leading-[1.55] shadow-sm ${isCustomer ? "rounded-br-[5px] bg-[#63854a] text-white" : isBot ? "rounded-bl-[5px] border border-violet-100 bg-white text-gray-800" : "rounded-bl-[5px] border border-gray-100 bg-white text-gray-800"}`}
//                             >
//                               <p className="whitespace-pre-wrap break-words">
//                                 {item.message}
//                               </p>
//                               <div
//                                 className={`mt-1.5 flex items-center justify-end gap-1 text-[9px] ${isCustomer ? "text-white/65" : "text-gray-400"}`}
//                               >
//                                 {timeLabel(item.createdAt)}
//                                 {isCustomer && <CheckCheck size={11} />}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       );
//                     })}

//                     {typing && (
//                       <div className="mb-3 flex items-end gap-2">
//                         <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#eaf1e4] text-[#63854a]">
//                           <Headphones size={14} />
//                         </span>
//                         <div className="rounded-2xl rounded-bl-[5px] border border-gray-100 bg-white px-3.5 py-3 shadow-sm">
//                           <div className="flex items-center gap-1.5">
//                             <i className="public-chat-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
//                             <i className="public-chat-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
//                             <i className="public-chat-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
//                             <span className="ml-1 text-[9px] text-gray-400">
//                               Typing
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {showQuickActions &&
//                       messages.length < 3 &&
//                       conversation?.status !== "resolved" && (
//                         <div className="public-chat-msg mb-3 ml-9">
//                           <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">
//                             Popular questions
//                           </p>
//                           <div className="flex flex-wrap gap-1.5">
//                             {QUICK_ACTIONS.map(({ label, text, Icon }) => (
//                               <button
//                                 key={label}
//                                 type="button"
//                                 disabled={sending}
//                                 onClick={() => sendMessage(null, text)}
//                                 className="inline-flex items-center gap-1.5 rounded-full border border-[#dce7d4] bg-white px-2.5 py-2 text-[9px] font-semibold text-[#4f713d] transition hover:border-[#63854a] hover:bg-[#edf4e7] disabled:opacity-50"
//                               >
//                                 <Icon size={11} />
//                                 {label}
//                               </button>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                     {error && (
//                       <div
//                         role="alert"
//                         className="mb-3 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-[10px] text-rose-600"
//                       >
//                         {error}
//                         <button
//                           type="button"
//                           onClick={() => setError("")}
//                           className="ml-2 font-bold underline"
//                         >
//                           Dismiss
//                         </button>
//                       </div>
//                     )}
//                     <div ref={bottomRef} />
//                   </div>

//                   {conversation?.status === "resolved" ? (
//                     <div className="shrink-0 border-t border-gray-100 bg-white px-4 py-4 text-center">
//                       <p className="text-xs font-bold text-gray-700">
//                         This conversation has ended.
//                       </p>
//                       <button
//                         type="button"
//                         onClick={newChat}
//                         className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#63854a]"
//                       >
//                         <Plus size={13} /> Start a new conversation
//                       </button>
//                     </div>
//                   ) : (
//                     <form
//                       onSubmit={sendMessage}
//                       className="flex shrink-0 items-end gap-2 border-t border-gray-100 bg-white p-3 sm:p-3.5"
//                     >
//                       <div className="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-[#f8faf7] focus-within:border-[#9bb68a] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#63854a]/10">
//                         <textarea
//                           ref={inputRef}
//                           rows={1}
//                           value={draft}
//                           onChange={(e) => {
//                             handleTyping(e.target.value);
//                             e.target.style.height = "auto";
//                             e.target.style.height = `${Math.min(e.target.scrollHeight, 104)}px`;
//                           }}
//                           onKeyDown={(e) => {
//                             if (e.key === "Enter" && !e.shiftKey) {
//                               e.preventDefault();
//                               sendMessage(e);
//                             }
//                           }}
//                           placeholder="Write your message..."
//                           maxLength={4000}
//                           aria-label="Write a message"
//                           className="max-h-[104px] min-h-[42px] w-full resize-none bg-transparent px-3.5 py-3 text-xs leading-relaxed outline-none placeholder:text-gray-400"
//                         />
//                       </div>
//                       <button
//                         type="submit"
//                         disabled={sending || !draft.trim()}
//                         aria-label="Send message"
//                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-md shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#52743b] active:scale-95 disabled:opacity-40"
//                       >
//                         {sending ? (
//                           <LoaderCircle size={17} className="animate-spin" />
//                         ) : (
//                           <Send size={17} />
//                         )}
//                       </button>
//                     </form>
//                   )}
//                   <footer className="shrink-0 border-t border-gray-50 bg-white py-1.5 text-center">
//                     <p className="text-[8px] tracking-wide text-gray-400">
//                       PUBLIC CLIENT SUPPORT · SECURE CHAT
//                     </p>
//                   </footer>
//                 </>
//               )}
//             </>
//           )}
//         </section>
//       )}
//     </>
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
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  Headphones,
  Headset,
  LifeBuoy,
  LoaderCircle,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { createChatSocket } from "../../services/chatSocket";

const API = import.meta.env.VITE_APP_BACKEND_API_URL;
const BASE = `${API}/api/public-chat`;
const STORAGE_KEY = "public-platform-chat:v1";

const CATEGORIES = [
  {
    id: "general",
    title: "General enquiry",
    detail: "Plans, features & information",
    Icon: ShoppingBag,
  },
  {
    id: "technical",
    title: "Technical support",
    detail: "Troubleshooting & assistance",
    Icon: LifeBuoy,
  },
];

const QUICK_REPLIES = [
  "Tell me about your platform",
  "I need technical support",
  "I want to speak to a person",
];

const timeLabel = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const normalizeMessage = (message) => ({
  ...message,
  _id: String(message?._id || message?.id || ""),
});

export default function PublicClientChatbot({
  title = "Platform Support",
  subtitle = "We're here to help.",
  accent = "#63854a",
}) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [step, setStep] = useState("welcome");
  const [category, setCategory] = useState("general");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [conversation, setConversation] = useState(null);
  const [customerToken, setCustomerToken] = useState("");
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [connected, setConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const [starting, setStarting] = useState(false);
  const [sending, setSending] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [unread, setUnread] = useState(0);
  const [error, setError] = useState("");
  const [quickRepliesVisible, setQuickRepliesVisible] = useState(true);

  const socketRef = useRef(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const typingTimer = useRef(null);
  const openRef = useRef(open);
  const idsRef = useRef(new Set());

  const headers = useMemo(
    () => (customerToken ? { "x-chat-token": customerToken } : {}),
    [customerToken],
  );

  useEffect(() => {
    openRef.current = open && !minimized;
  }, [open, minimized]);

  const scrollToBottom = useCallback((behavior = "smooth") => {
    requestAnimationFrame(() =>
      bottomRef.current?.scrollIntoView({ behavior }),
    );
  }, []);

  const addMessage = useCallback((raw) => {
    const message = normalizeMessage(raw);
    if (!message._id || idsRef.current.has(message._id)) return false;
    idsRef.current.add(message._id);
    setMessages((current) =>
      [...current, message].sort(
        (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
      ),
    );
    return true;
  }, []);

  // Restore the guest session. No account or shop context is needed.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      if (saved?.conversation?._id && saved?.customerToken) {
        setConversation(saved.conversation);
        setCustomerToken(saved.customerToken);
        setForm(saved.form || { name: "", email: "", phone: "" });
        setCategory(saved.conversation.category || "general");
        setStep("chat");
      }
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // Load message history.
  useEffect(() => {
    if (!conversation?._id || !customerToken) return;
    let cancelled = false;

    (async () => {
      setLoadingHistory(true);
      setError("");
      try {
        const response = await axios.get(
          `${BASE}/${conversation._id}/messages`,
          { headers },
        );
        if (cancelled || !response.data?.success) return;
        const history = (response.data.messages || []).map(normalizeMessage);
        history.forEach((item) => item._id && idsRef.current.add(item._id));
        setMessages((current) => {
          const merged = new Map();
          [...history, ...current].forEach((item) => {
            if (item?._id) merged.set(item._id, item);
          });
          return [...merged.values()].sort(
            (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
          );
        });
      } catch (err) {
        if (!cancelled)
          setError(
            err.response?.data?.message || "Unable to load this conversation.",
          );
      } finally {
        if (!cancelled) setLoadingHistory(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [conversation?._id, customerToken, headers]);

  // Socket handshake is platform-scoped and does not send shopId.
  useEffect(() => {
    if (!conversation?._id || !customerToken) return;
    const socket = createChatSocket();
    socketRef.current = socket;

    const join = () => {
      socket.emit(
        "chat:public-customer-join",
        { conversationId: conversation._id, customerToken },
        (result) => {
          if (!result?.success) {
            setConnected(false);
            setError(result?.message || "Unable to verify your chat session.");
            return;
          }
          setConnected(true);
          socket.emit(
            "chat:read",
            { conversationId: conversation._id },
            () => {},
          );
        },
      );
    };

    const onMessage = (message) => {
      if (String(message?.conversationId) !== String(conversation._id)) return;
      const inserted = addMessage(message);
      if (inserted && message.senderType !== "customer") {
        if (!openRef.current) setUnread((value) => value + 1);
        else
          socket.emit(
            "chat:read",
            { conversationId: conversation._id },
            () => {},
          );
      }
    };

    const onTyping = (data) => {
      if (String(data?.conversationId) === String(conversation._id)) {
        setTyping(
          Boolean(data.isTyping) &&
            ["admin", "superadmin", "bot"].includes(data.senderType),
        );
      }
    };

    const onStatus = (data) => {
      if (String(data?.conversationId) === String(conversation._id)) {
        setConversation((current) =>
          current ? { ...current, status: data.status } : current,
        );
      }
    };

    const onDisconnect = () => {
      setConnected(false);
      setTyping(false);
    };

    socket.on("connect", join);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onDisconnect);
    socket.on("chat:new-message", onMessage);
    socket.on("chat:typing", onTyping);
    socket.on("chat:status-updated", onStatus);
    socket.connect();

    return () => {
      clearTimeout(typingTimer.current);
      socket.off("connect", join);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onDisconnect);
      socket.off("chat:new-message", onMessage);
      socket.off("chat:typing", onTyping);
      socket.off("chat:status-updated", onStatus);
      socket.disconnect();
      if (socketRef.current === socket) socketRef.current = null;
    };
  }, [conversation?._id, customerToken, addMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing, scrollToBottom]);

  useEffect(() => {
    if (!open || minimized || step !== "chat") return;
    const timer = setTimeout(() => textareaRef.current?.focus(), 160);
    return () => clearTimeout(timer);
  }, [open, minimized, step]);

  const persistSession = (nextConversation, token, nextForm = form) => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        conversation: nextConversation,
        customerToken: token,
        form: nextForm,
      }),
    );
  };

  const startChat = async (event) => {
    event.preventDefault();
    if (starting) return;
    setStarting(true);
    setError("");

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        category,
        subject:
          category === "technical"
            ? "Technical support"
            : "Public platform enquiry",
        channel: "public-client",
        isGuest: true,
      };
      const response = await axios.post(`${BASE}/start`, payload);
      const nextConversation = response.data?.conversation;
      const token = response.data?.customerToken;
      if (!response.data?.success || !nextConversation?._id || !token) {
        throw new Error(
          response.data?.message || "Unable to start a conversation.",
        );
      }

      setConversation(nextConversation);
      setCustomerToken(token);
      setMessages([]);
      idsRef.current.clear();
      setUnread(0);
      setQuickRepliesVisible(true);
      persistSession(nextConversation, token);
      setStep("chat");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to start chat. Please try again.",
      );
    } finally {
      setStarting(false);
    }
  };

  const sendMessage = async (event, quickText) => {
    event?.preventDefault();
    const message = String(quickText ?? draft).trim();
    if (
      !message ||
      !conversation?._id ||
      sending ||
      conversation.status === "resolved"
    )
      return;

    setSending(true);
    setError("");
    if (!quickText) setDraft("");
    clearTimeout(typingTimer.current);
    socketRef.current?.emit("chat:typing", {
      conversationId: conversation._id,
      isTyping: false,
    });

    try {
      const response = await axios.post(
        `${BASE}/${conversation._id}/messages`,
        { message },
        { headers },
      );
      if (!response.data?.success || !response.data?.message) {
        throw new Error(response.data?.message || "Message could not be sent.");
      }
      addMessage(response.data.message);
      setQuickRepliesVisible(false);
    } catch (err) {
      if (!quickText) setDraft(message);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Message could not be sent.",
      );
    } finally {
      setSending(false);
    }
  };

  const handleDraft = (value) => {
    setDraft(value);
    if (!conversation?._id) return;
    socketRef.current?.emit("chat:typing", {
      conversationId: conversation._id,
      isTyping: Boolean(value.trim()),
    });
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      socketRef.current?.emit("chat:typing", {
        conversationId: conversation._id,
        isTyping: false,
      });
    }, 1100);
  };

  const closeChat = async () => {
    if (!conversation?._id || conversation.status === "resolved") return;
    if (!window.confirm("End this conversation?")) return;
    try {
      await axios.patch(`${BASE}/${conversation._id}/close`, {}, { headers });
      const updated = { ...conversation, status: "resolved" };
      setConversation(updated);
      persistSession(updated, customerToken);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to close this conversation.",
      );
    }
  };

  const newChat = () => {
    setConversation(null);
    setCustomerToken("");
    setMessages([]);
    idsRef.current.clear();
    setDraft("");
    setUnread(0);
    setError("");
    setQuickRepliesVisible(true);
    setForm({ name: "", email: "", phone: "" });
    setCategory("general");
    setStep("welcome");
    sessionStorage.removeItem(STORAGE_KEY);
  };

  const openWidget = () => {
    setOpen(true);
    setMinimized(false);
    setUnread(0);
    if (conversation?._id) {
      socketRef.current?.emit(
        "chat:read",
        { conversationId: conversation._id },
        () => {},
      );
    }
  };

  const isClosed = conversation?.status === "resolved";

  return (
    <>
      <style>{`
        @keyframes pc-pop { from { opacity:0; transform:translateY(18px) scale(.975) } to { opacity:1; transform:translateY(0) scale(1) } }
        @keyframes pc-fade { from { opacity:0; transform:translateY(7px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pc-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(99,133,74,.28) } 50% { box-shadow:0 0 0 10px rgba(99,133,74,0) } }
        @keyframes pc-dot { 0%,60%,100% { transform:translateY(0);opacity:.35 } 30% { transform:translateY(-4px);opacity:1 } }
        .pc-pop { animation:pc-pop .26s cubic-bezier(.2,.8,.2,1) both }
        .pc-fade { animation:pc-fade .2s ease-out both }
        .pc-dot { animation:pc-dot 1s infinite ease-in-out }
        .pc-dot:nth-child(2) { animation-delay:.13s }
        .pc-dot:nth-child(3) { animation-delay:.26s }
        .pc-scroll { scrollbar-width:thin; scrollbar-color:#d7dfd1 transparent }
        .pc-scroll::-webkit-scrollbar { width:5px }
        .pc-scroll::-webkit-scrollbar-thumb { background:#d7dfd1; border-radius:10px }
        @media(max-height:620px) {
          .pc-scroll { overscroll-behavior:contain }
        }
        @media(prefers-reduced-motion:reduce) { .pc-pop,.pc-fade,.pc-dot { animation:none!important; transition:none!important } }
      `}</style>

      {/* {!open && (
        <button
          type="button"
          onClick={openWidget}
          aria-label="Open support chat"
          className="fixed bottom-4 right-4 z-[999] flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_12px_34px_rgba(35,75,31,.32)] transition duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:bottom-6 sm:right-6"
          style={{ background: accent, animation: "pc-pulse 2.4s infinite" }}
        >
          <MessageCircle size={24} />
          <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      )} */}

      {!open && (
        <button
          type="button"
          onClick={openWidget}
          aria-label="Open OnlineShop4U support chat"
          className="group fixed bottom-4 right-4 z-[999]
      flex h-14 w-14 items-center justify-center
      rounded-full border-[2px] border-white
      bg-gradient-to-br from-[#f45ca5] via-[#d83291] to-[#813a9e]
      text-white
      shadow-[0_10px_30px_rgba(194,55,143,0.35)]
      transition-all duration-300
      hover:-translate-y-1 hover:scale-110
      hover:shadow-[0_14px_38px_rgba(194,55,143,0.45)]
      active:scale-95
      focus-visible:outline-none focus-visible:ring-4
      focus-visible:ring-[#e879bb]/40
      sm:bottom-6 sm:right-6"
        >
          {/* Animated glow ring */}
          <span
            className="absolute inset-0 rounded-full
      bg-gradient-to-r from-[#f9a8d4] to-[#c4a1fa]
      opacity-50 blur-md transition-opacity
      group-hover:opacity-90"
          />

          {/* Pulse animation */}
          <span
            className="absolute -inset-1 rounded-full
      border border-[#e64b98]/60
      animate-ping opacity-30"
          />

          {/* Support icon */}
          <Headset
            size={25}
            strokeWidth={2.2}
            className="relative z-10
        transition-transform duration-300
        group-hover:rotate-[-8deg] group-hover:scale-110"
          />

          {/* Online indicator */}
          <span
            className="absolute right-0 top-0 z-20
      h-3.5 w-3.5 rounded-full
      border-[2px] border-white bg-emerald-400"
          />

          {/* Unread notification */}
          {unread > 0 && (
            <span
              className="absolute -right-1 -top-1 z-30
        flex h-5 min-w-5 items-center justify-center
        rounded-full border-2 border-white
        bg-gradient-to-r from-[#ff477e] to-[#e32982]
        px-1 text-[10px] font-extrabold text-white
        shadow-md"
            >
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      )}

      {open && (
        <section
          aria-label="Public client support chat"
          className={`pc-pop fixed z-[1000] flex flex-col overflow-hidden border border-slate-200 bg-white shadow-[0_24px_90px_rgba(15,23,42,.24)] ${
            minimized
              ? "top-0 right-0 h-[64px] w-[calc(100%-24px)] rounded-2xl sm:bottom-6 sm:right-6 sm:w-[370px]"
              : "inset-x-0 bottom-[max(0px,env(safe-area-inset-bottom))] top-auto h-[min(100vh,calc(100dvh))] w-auto max-w-[420px] rounded-[2px] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(650px,calc(100dvh-48px))] sm:w-[380px] sm:rounded-[12px] sm:shadow-2xl"
          }`}
        >
          <header className="relative flex shrink-0 items-center justify-between overflow-hidden bg-[#17251b] px-3.5 py-2.5 text-white">
            <div className="pointer-events-none absolute -right-8 -top-14 h-36 w-36 rounded-full bg-white/[.06] blur-2xl" />
            <div className="relative flex min-w-0 items-center gap-3">
              <div
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                style={{ background: accent }}
              >
                <Headphones size={19} />
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#17251b] ${connected ? "bg-emerald-400" : "bg-amber-400"}`}
                />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-[13px] font-extrabold tracking-tight">
                  {title}
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/65">
                  {connected ? (
                    <Wifi size={11} className="text-emerald-300" />
                  ) : (
                    <WifiOff size={11} />
                  )}
                  {connected
                    ? "Connected · replies are live"
                    : conversation
                      ? "Reconnecting..."
                      : "Public support · no login"}
                </p>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setMinimized((value) => !value)}
                aria-label="Minimize chat"
                className="rounded-xl p-2 text-white/75 transition hover:bg-white/10"
              >
                <Minus size={17} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setMinimized(false);
                }}
                aria-label="Close chat window"
                className="rounded-xl p-2 text-white/75 transition hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          {!minimized &&
            (step === "welcome" ? (
              <div className="pc-scroll flex min-h-0 flex-1 flex-col overflow-y-auto bg-white">
                <div className="shrink-0 border-b border-slate-100 bg-gradient-to-r from-[#f5f8f2] to-white px-4 py-3.5 sm:px-5">
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{ background: accent }}
                    >
                      <Sparkles size={17} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[16px] font-extrabold leading-tight tracking-tight text-slate-900">
                        Hello there!
                      </h2>
                      <p className="mt-1 text-[10px] leading-snug text-slate-500">
                        {subtitle} No account or store selection needed.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 bg-white px-4 pb-4 pt-3 sm:px-5">
                  <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[.13em] text-slate-500">
                    Choose a topic
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map(({ id, title: label, detail, Icon }) => {
                      const selected = category === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setCategory(id)}
                          className={`group flex min-h-[76px] items-center gap-2.5 rounded-xl border p-2.5 text-left transition duration-200 hover:-translate-y-0.5 ${
                            selected
                              ? "border-[#8da77b] bg-[#edf4e8] shadow-sm"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${selected ? "text-white" : "bg-[#edf3e9] text-[#63854a]"}`}
                            style={selected ? { background: accent } : {}}
                          >
                            <Icon size={15} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[10px] font-extrabold leading-tight text-slate-900">
                              {label}
                            </span>
                            <span className="mt-1 block text-[8px] leading-snug text-slate-500">
                              {detail}
                            </span>
                          </span>
                          {selected && (
                            <Check
                              size={14}
                              className="shrink-0 text-[#587b43]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <form onSubmit={startChat} className="mt-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-extrabold uppercase tracking-[.13em] text-slate-500">
                        Your contact details
                      </p>
                      <span className="text-[9px] text-slate-400">
                        Required fields *
                      </span>
                    </div>
                    <div>
                      <label className="mb-1 block text-[9px] font-bold text-slate-700">
                        Full name *
                      </label>
                      <input
                        value={form.name}
                        onChange={(event) =>
                          setForm((old) => ({
                            ...old,
                            name: event.target.value,
                          }))
                        }
                        placeholder="Enter your name"
                        autoComplete="name"
                        maxLength={100}
                        required
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-[11px] outline-none transition placeholder:text-slate-400 focus:border-[#8da77b] focus:ring-2 focus:ring-[#63854a]/10"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[9px] font-bold text-slate-700">
                        Email address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          setForm((old) => ({
                            ...old,
                            email: event.target.value,
                          }))
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                        maxLength={150}
                        required
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-[11px] outline-none transition placeholder:text-slate-400 focus:border-[#8da77b] focus:ring-2 focus:ring-[#63854a]/10"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[9px] font-bold text-slate-700">
                        Phone number{" "}
                        <span className="font-normal text-slate-400">
                          (optional)
                        </span>
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) =>
                          setForm((old) => ({
                            ...old,
                            phone: event.target.value,
                          }))
                        }
                        placeholder="Enter phone number"
                        autoComplete="tel"
                        maxLength={30}
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-[11px] outline-none transition placeholder:text-slate-400 focus:border-[#8da77b] focus:ring-2 focus:ring-[#63854a]/10"
                      />
                    </div>
                    {error && (
                      <p
                        role="alert"
                        className="rounded-md border border-rose-100 bg-rose-50 px-3 py-2.5 text-[10px] text-rose-600"
                      >
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={
                        starting || !form.name.trim() || !form.email.trim()
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-md py-3 text-[11px] font-extrabold text-white shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                      style={{ background: accent }}
                    >
                      {starting ? (
                        <>
                          <LoaderCircle size={15} className="animate-spin" />{" "}
                          Starting chat...
                        </>
                      ) : (
                        <>
                          Start conversation <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </form>
                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[8px] text-slate-400">
                    <ShieldCheck size={11} /> Your details are used to respond
                    to this enquiry.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-4 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-extrabold text-slate-800">
                      {category === "technical"
                        ? "Technical support"
                        : "General enquiry"}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[9px] text-slate-400">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${isClosed ? "bg-slate-300" : connected ? "bg-emerald-500" : "bg-amber-400"}`}
                      />
                      {isClosed
                        ? "Conversation closed"
                        : connected
                          ? "Connected to support"
                          : "Connecting to support"}
                    </p>
                  </div>
                  {!isClosed && (
                    <button
                      type="button"
                      onClick={closeChat}
                      className="rounded-lg px-2.5 py-1.5 text-[9px] font-bold text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      End chat
                    </button>
                  )}
                </div>

                <div className="pc-scroll flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f6f8f5] px-3.5 py-4 sm:px-4">
                  <div className="mx-auto mb-4 flex max-w-[95%] items-center gap-2 rounded-full border border-slate-100 bg-white px-3 py-2 text-[9px] text-slate-500 shadow-sm">
                    <ShieldCheck
                      size={12}
                      className="shrink-0 text-[#63854a]"
                    />
                    This is a private conversation with platform support
                  </div>

                  {loadingHistory && messages.length === 0 && (
                    <div className="flex justify-center py-8">
                      <LoaderCircle
                        size={19}
                        className="animate-spin text-[#63854a]"
                      />
                    </div>
                  )}

                  {messages.map((item) => {
                    const customer = item.senderType === "customer";
                    const bot = item.senderType === "bot";
                    if (item.senderType === "system") {
                      return (
                        <div
                          key={item._id}
                          className="pc-fade my-2 text-center text-[9px] text-slate-400"
                        >
                          {item.message}
                        </div>
                      );
                    }
                    return (
                      <div
                        key={item._id}
                        className={`pc-fade mb-3 flex ${customer ? "justify-end" : "justify-start"}`}
                      >
                        {!customer && (
                          <div
                            className={`mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${bot ? "bg-violet-100 text-violet-600" : "bg-[#eaf1e4] text-[#63854a]"}`}
                          >
                            {bot ? <Bot size={14} /> : <Headphones size={14} />}
                          </div>
                        )}
                        <div className="max-w-[84%] sm:max-w-[82%]">
                          {!customer && (
                            <p className="mb-1 ml-1 flex items-center gap-1 text-[9px] font-bold text-slate-400">
                              {bot
                                ? "Automated assistant"
                                : item.senderName || "Support team"}
                              {bot && (
                                <Sparkles
                                  size={10}
                                  className="text-violet-400"
                                />
                              )}
                            </p>
                          )}
                          <div
                            className={`rounded-[18px] px-3.5 py-2.5 text-[12px] leading-[1.55] shadow-sm ${
                              customer
                                ? "rounded-br-[5px] text-white"
                                : bot
                                  ? "rounded-bl-[5px] border border-violet-100 bg-white text-slate-800"
                                  : "rounded-bl-[5px] border border-slate-100 bg-white text-slate-800"
                            }`}
                            style={customer ? { background: accent } : {}}
                          >
                            <p className="whitespace-pre-wrap break-words">
                              {item.message}
                            </p>
                            <div
                              className={`mt-1.5 flex items-center justify-end gap-1 text-[9px] ${customer ? "text-white/65" : "text-slate-400"}`}
                            >
                              {timeLabel(item.createdAt)}
                              {customer && <CheckCheck size={11} />}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {typing && (
                    <div className="mb-3 flex items-end gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#eaf1e4] text-[#63854a]">
                        <Headphones size={14} />
                      </span>
                      <div className="rounded-2xl rounded-bl-[5px] border border-slate-100 bg-white px-3.5 py-3 shadow-sm">
                        <div className="flex items-center gap-1.5">
                          <i className="pc-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                          <i className="pc-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                          <i className="pc-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                          <span className="ml-1 text-[9px] text-slate-400">
                            Typing
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {quickRepliesVisible && messages.length < 3 && !isClosed && (
                    <div className="pc-fade mb-3 ml-9">
                      <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Quick start
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_REPLIES.map((reply) => (
                          <button
                            key={reply}
                            type="button"
                            disabled={sending}
                            onClick={() => sendMessage(null, reply)}
                            className="rounded-full border border-[#dce7d4] bg-white px-2.5 py-2 text-[9px] font-semibold text-[#4f713d] transition hover:border-[#63854a] hover:bg-[#edf4e7] disabled:opacity-50"
                          >
                            {reply}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="mb-3 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-[10px] text-rose-600"
                    >
                      {error}
                      <button
                        type="button"
                        onClick={() => setError("")}
                        className="ml-2 font-bold underline"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>

                {isClosed ? (
                  <div className="shrink-0 border-t border-slate-100 bg-white px-4 py-4 text-center">
                    <p className="text-xs font-bold text-slate-700">
                      This conversation has ended.
                    </p>
                    <button
                      type="button"
                      onClick={newChat}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#63854a]"
                    >
                      <Plus size={13} /> Start a new conversation
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={sendMessage}
                    className="flex shrink-0 items-end gap-2 border-t border-slate-100 bg-white p-3 sm:p-3.5"
                  >
                    <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-[#f8faf7] transition focus-within:border-[#9bb68a] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#63854a]/10">
                      <textarea
                        ref={textareaRef}
                        rows={1}
                        value={draft}
                        onChange={(event) => {
                          handleDraft(event.target.value);
                          event.target.style.height = "auto";
                          event.target.style.height = `${Math.min(event.target.scrollHeight, 112)}px`;
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" && !event.shiftKey) {
                            event.preventDefault();
                            sendMessage(event);
                          }
                        }}
                        placeholder="Write a message..."
                        maxLength={4000}
                        aria-label="Write a message"
                        className="max-h-28 min-h-[42px] w-full resize-none bg-transparent px-3.5 py-3 text-xs leading-relaxed outline-none placeholder:text-slate-400"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending || !draft.trim()}
                      aria-label="Send message"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-md transition hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ background: accent }}
                    >
                      {sending ? (
                        <LoaderCircle size={17} className="animate-spin" />
                      ) : (
                        <Send size={17} />
                      )}
                    </button>
                  </form>
                )}
                <footer className="shrink-0 border-t border-slate-50 bg-white py-1.5 text-center">
                  <p className="text-[8px] tracking-[.12em] text-slate-400">
                    PUBLIC CLIENT SUPPORT · SECURE CHAT
                  </p>
                </footer>
              </>
            ))}
        </section>
      )}
    </>
  );
}
