// import React, { useCallback, useEffect, useRef, useState } from "react";
// import axios from "axios";
// import {
//   MessageCircle,
//   X,
//   Minus,
//   Send,
//   Headphones,
//   ShoppingBag,
//   LoaderCircle,
//   Check,
//   CheckCheck,
//   ArrowLeft,
//   Wifi,
//   WifiOff,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";
// import { createChatSocket } from "../../services/chatSocket";

// const API = import.meta.env.VITE_APP_BACKEND_API_URL;

// const initialForm = {
//   name: "",
//   email: "",
//   phone: "",
// };

// const ChatWidget = ({ shopId, client }) => {
//   const [open, setOpen] = useState(false);
//   const [minimized, setMinimized] = useState(false);
//   const [step, setStep] = useState("welcome");
//   const [category, setCategory] = useState("support");

//   const [form, setForm] = useState({
//     name: client?.name || "",
//     email: client?.email || "",
//     phone: client?.phone || "",
//   });

//   const [conversation, setConversation] = useState(null);
//   const [customerToken, setCustomerToken] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [message, setMessage] = useState("");

//   const [typing, setTyping] = useState(false);
//   const [starting, setStarting] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [historyLoading, setHistoryLoading] = useState(false);
//   const [connected, setConnected] = useState(false);
//   const [unread, setUnread] = useState(0);
//   const [error, setError] = useState("");

//   const socketRef = useRef(null);
//   const bottomRef = useRef(null);
//   const typingTimer = useRef(null);
//   const openRef = useRef(open);
//   const conversationIdRef = useRef(null);
//   const mountedRef = useRef(true);

//   const storageKey = `store-chat:${shopId}`;

//   // Keep refs synchronized without reconnecting the socket.
//   useEffect(() => {
//     openRef.current = open;
//   }, [open]);

//   useEffect(() => {
//     conversationIdRef.current = conversation?._id || null;
//   }, [conversation?._id]);

//   const authHeaders = {
//     "x-chat-token": customerToken,
//   };

//   const scrollToBottom = useCallback((behavior = "smooth") => {
//     requestAnimationFrame(() => {
//       bottomRef.current?.scrollIntoView({ behavior, block: "end" });
//     });
//   }, []);

//   const addMessage = useCallback((incoming) => {
//     if (!incoming?._id) return;

//     setMessages((previous) => {
//       if (previous.some((item) => String(item._id) === String(incoming._id))) {
//         return previous;
//       }

//       return [...previous, incoming].sort(
//         (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
//       );
//     });
//   }, []);

//   // Restore saved customer conversation.
//   useEffect(() => {
//     if (!shopId) return;

//     try {
//       const saved = sessionStorage.getItem(storageKey);

//       if (!saved) return;

//       const data = JSON.parse(saved);

//       if (data?.conversation?._id && data?.customerToken) {
//         setConversation(data.conversation);
//         setCustomerToken(data.customerToken);
//         setCategory(data.conversation.category || "support");
//         setStep("chat");
//       }
//     } catch (err) {
//       console.error("Unable to restore chat:", err);
//       sessionStorage.removeItem(storageKey);
//     }
//   }, [shopId, storageKey]);

//   // Keep customer details updated when client data becomes available.
//   useEffect(() => {
//     if (!client) return;

//     setForm((previous) => ({
//       name: previous.name || client.name || "",
//       email: previous.email || client.email || "",
//       phone: previous.phone || client.phone || "",
//     }));
//   }, [client]);

//   // Load conversation history.
//   useEffect(() => {
//     if (!conversation?._id || !customerToken || !shopId) return;

//     let cancelled = false;

//     const loadMessages = async () => {
//       try {
//         setHistoryLoading(true);

//         const response = await axios.get(
//           `${API}/api/chat/${shopId}/${conversation._id}/messages`,
//           { headers: authHeaders },
//         );

//         if (cancelled) return;

//         if (response.data.success) {
//           setMessages((previous) => {
//             const combined = [...previous, ...(response.data.messages || [])];
//             const unique = new Map();

//             combined.forEach((item) => {
//               if (item?._id) unique.set(String(item._id), item);
//             });

//             return [...unique.values()].sort(
//               (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
//             );
//           });

//           scrollToBottom("auto");
//         }
//       } catch (err) {
//         if (!cancelled) {
//           console.error("Chat history error:", err);
//           setError(
//             err.response?.data?.message ||
//               "Unable to load conversation history.",
//           );
//         }
//       } finally {
//         if (!cancelled) setHistoryLoading(false);
//       }
//     };

//     loadMessages();

//     return () => {
//       cancelled = true;
//     };
//   }, [conversation?._id, customerToken, shopId]);

//   // One persistent socket connection per conversation.
//   // Opening/minimizing the widget will NOT recreate the connection.
//   useEffect(() => {
//     if (!conversation?._id || !customerToken || !shopId) return;

//     const socket = createChatSocket();
//     socketRef.current = socket;

//     const joinConversation = () => {
//       setConnected(true);

//       socket.emit(
//         "chat:customer-join",
//         {
//           conversationId: conversation._id,
//           shopId,
//           customerToken,
//         },
//         (result) => {
//           if (!result?.success) {
//             console.error("Chat authorization failed:", result?.message);
//             setConnected(false);
//             return;
//           }

//           socket.emit(
//             "chat:read",
//             { conversationId: conversation._id },
//             () => {},
//           );
//         },
//       );
//     };

//     const handleNewMessage = (incoming) => {
//       if (String(incoming?.conversationId) !== String(conversation._id)) {
//         return;
//       }

//       addMessage(incoming);

//       if (incoming.senderType !== "customer") {
//         if (!openRef.current) {
//           setUnread((count) => count + 1);
//         } else {
//           socket.emit("chat:read", {
//             conversationId: conversation._id,
//           });
//         }
//       }
//     };

//     const handleTyping = (data) => {
//       if (String(data?.conversationId) !== String(conversation._id)) {
//         return;
//       }

//       if (data.senderType === "admin") {
//         setTyping(Boolean(data.isTyping));
//       }
//     };

//     const handleStatus = (data) => {
//       if (String(data?.conversationId) !== String(conversation._id)) {
//         return;
//       }

//       setConversation((previous) =>
//         previous ? { ...previous, status: data.status } : previous,
//       );
//     };

//     const handleDisconnect = () => {
//       setConnected(false);
//       setTyping(false);
//     };

//     socket.on("connect", joinConversation);
//     socket.on("disconnect", handleDisconnect);
//     socket.on("connect_error", handleDisconnect);
//     socket.on("chat:new-message", handleNewMessage);
//     socket.on("chat:typing", handleTyping);
//     socket.on("chat:status-updated", handleStatus);

//     socket.connect();

//     return () => {
//       clearTimeout(typingTimer.current);
//       socket.off("connect", joinConversation);
//       socket.off("disconnect", handleDisconnect);
//       socket.off("connect_error", handleDisconnect);
//       socket.off("chat:new-message", handleNewMessage);
//       socket.off("chat:typing", handleTyping);
//       socket.off("chat:status-updated", handleStatus);
//       socket.disconnect();

//       if (socketRef.current === socket) {
//         socketRef.current = null;
//       }
//     };
//   }, [conversation?._id, customerToken, shopId, addMessage]);

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages, typing, scrollToBottom]);

//   useEffect(() => {
//     mountedRef.current = true;

//     return () => {
//       mountedRef.current = false;
//       clearTimeout(typingTimer.current);
//     };
//   }, []);

//   const startChat = async (event) => {
//     event?.preventDefault();

//     if (!form.name.trim() || starting) return;

//     setError("");

//     try {
//       setStarting(true);

//       const response = await axios.post(`${API}/api/chat/${shopId}/start`, {
//         ...form,
//         category,
//         subject:
//           category === "sales" ? "Product / Sales enquiry" : "Customer support",
//       });

//       if (!response.data?.success) {
//         throw new Error(response.data?.message || "Unable to start chat");
//       }

//       const { conversation: newConversation, customerToken: newCustomerToken } =
//         response.data;

//       if (!newConversation?._id || !newCustomerToken) {
//         throw new Error("Chat session details were not returned by the server");
//       }

//       setConversation(newConversation);
//       setCustomerToken(newCustomerToken);
//       setMessages([]);
//       setUnread(0);
//       setStep("chat");

//       sessionStorage.setItem(
//         storageKey,
//         JSON.stringify({
//           conversation: newConversation,
//           customerToken: newCustomerToken,
//         }),
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || err.message || "Unable to start chat",
//       );
//     } finally {
//       setStarting(false);
//     }
//   };

//   const sendMessage = async (event) => {
//     event?.preventDefault();

//     const cleanMessage = message.trim();

//     if (
//       !cleanMessage ||
//       !conversation?._id ||
//       sending ||
//       conversation.status === "resolved"
//     ) {
//       return;
//     }

//     setError("");
//     setSending(true);
//     setMessage("");

//     clearTimeout(typingTimer.current);

//     socketRef.current?.emit("chat:typing", {
//       conversationId: conversation._id,
//       isTyping: false,
//     });

//     try {
//       const response = await axios.post(
//         `${API}/api/chat/${shopId}/${conversation._id}/messages`,
//         { message: cleanMessage },
//         { headers: authHeaders },
//       );

//       if (!response.data?.success || !response.data?.message) {
//         throw new Error(response.data?.message || "Message could not be sent");
//       }

//       addMessage(response.data.message);
//     } catch (err) {
//       setMessage(cleanMessage);
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           "Message could not be sent",
//       );
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleTyping = (value) => {
//     setMessage(value);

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

//   const closeConversation = async () => {
//     if (!conversation?._id || conversation.status === "resolved") return;

//     const confirmed = window.confirm(
//       "Are you sure you want to end this conversation?",
//     );

//     if (!confirmed) return;

//     try {
//       setError("");

//       await axios.patch(
//         `${API}/api/chat/${shopId}/${conversation._id}/close`,
//         {},
//         { headers: authHeaders },
//       );

//       setConversation((previous) =>
//         previous ? { ...previous, status: "resolved" } : previous,
//       );

//       sessionStorage.setItem(
//         storageKey,
//         JSON.stringify({
//           conversation: { ...conversation, status: "resolved" },
//           customerToken,
//         }),
//       );
//     } catch (err) {
//       setError(err.response?.data?.message || "Unable to close conversation");
//     }
//   };

//   const reopenChat = () => {
//     setConversation(null);
//     setCustomerToken("");
//     setMessages([]);
//     setMessage("");
//     setUnread(0);
//     setError("");
//     setStep("welcome");

//     sessionStorage.removeItem(storageKey);
//   };

//   const formatTime = (date) => {
//     if (!date) return "";

//     return new Date(date).toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   if (!shopId) return null;

//   return (
//     <>
//       {/* Floating launcher */}
//       {!open && (
//         <button
//           type="button"
//           onClick={() => {
//             setOpen(true);
//             setMinimized(false);
//             setUnread(0);
//           }}
//           aria-label="Open customer support chat"
//           className="fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#63854a] text-white shadow-[0_10px_35px_rgba(35,75,31,0.35)] transition duration-300 hover:scale-105 hover:bg-[#52743b] active:scale-95"
//         >
//           <MessageCircle size={25} />

//           <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />

//           {unread > 0 && (
//             <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
//               {unread > 9 ? "9+" : unread}
//             </span>
//           )}
//         </button>
//       )}

//       {/* Chat window */}
//       {open && (
//         <section
//           aria-label="Customer support chat"
//           className={`fixed z-[1000] flex flex-col overflow-hidden border border-gray-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.22)] transition-all duration-300 ${
//             minimized
//               ? "bottom-3 right-3 h-[65px] w-[calc(100%-24px)] rounded-2xl sm:bottom-6 sm:right-6 sm:w-[390px]"
//               : "inset-0 h-[100dvh] w-full rounded-none sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(680px,calc(100dvh-48px))] sm:w-[400px] sm:rounded-[24px]"
//           }`}
//         >
//           {/* Header */}
//           <header className="relative flex shrink-0 items-center justify-between overflow-hidden bg-[#17251b] px-4 py-3.5 text-white">
//             <div className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-[#63854a]/30 blur-2xl" />

//             <div className="relative flex min-w-0 items-center gap-3">
//               <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#63854a] shadow-lg">
//                 <Headphones size={22} />
//                 <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#17251b] bg-emerald-400" />
//               </div>

//               <div className="min-w-0">
//                 <h3 className="truncate text-sm font-extrabold tracking-wide">
//                   Store Support
//                 </h3>

//                 <div className="mt-1 flex items-center gap-1.5 text-[10px] text-white/65">
//                   {connected ? (
//                     <>
//                       <Wifi size={11} className="text-emerald-300" />
//                       <span>Connected · We're here to help</span>
//                     </>
//                   ) : conversation ? (
//                     <>
//                       <WifiOff size={11} />
//                       <span>Reconnecting...</span>
//                     </>
//                   ) : (
//                     <>
//                       <ShieldCheck size={11} />
//                       <span>Customer care team</span>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="relative flex shrink-0 items-center gap-1">
//               <button
//                 type="button"
//                 onClick={() => setMinimized((previous) => !previous)}
//                 aria-label={minimized ? "Expand chat" : "Minimize chat"}
//                 className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
//               >
//                 <Minus size={18} />
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setOpen(false);
//                   setMinimized(false);
//                 }}
//                 aria-label="Close chat window"
//                 className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
//               >
//                 <X size={19} />
//               </button>
//             </div>
//           </header>

//           {!minimized && (
//             <>
//               {/* Welcome */}
//               {step === "welcome" && (
//                 <div className="flex flex-1 flex-col overflow-y-auto bg-[#fbfcfa]">
//                   <div className="relative overflow-hidden bg-[#17251b] px-5 pb-8 pt-5 text-white">
//                     <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border-[28px] border-white/[0.04]" />
//                     <div className="relative">
//                       <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-widest text-[#c7e2ad]">
//                         <Sparkles size={12} />
//                         CUSTOMER CARE
//                       </span>

//                       <h3 className="mt-4 max-w-[280px] text-[27px] font-extrabold leading-tight tracking-tight">
//                         How can we
//                         <span className="block text-[#b9d99a]">
//                           help you today?
//                         </span>
//                       </h3>

//                       <p className="mt-2 max-w-[280px] text-xs leading-relaxed text-white/65">
//                         Talk to our team for product enquiries, orders and
//                         support.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="-mt-3 flex-1 rounded-t-3xl bg-[#fbfcfa] px-5 pb-6 pt-5">
//                     <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
//                       Choose a topic
//                     </p>

//                     <div className="grid grid-cols-2 gap-3">
//                       <button
//                         type="button"
//                         onClick={() => setCategory("sales")}
//                         className={`group rounded-2xl border p-3.5 text-left transition ${
//                           category === "sales"
//                             ? "border-[#63854a] bg-[#edf4e7] shadow-sm"
//                             : "border-gray-200 bg-white hover:border-[#b5c9a6]"
//                         }`}
//                       >
//                         <div
//                           className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
//                             category === "sales"
//                               ? "bg-[#63854a] text-white"
//                               : "bg-[#edf4e7] text-[#63854a]"
//                           }`}
//                         >
//                           <ShoppingBag size={20} />
//                         </div>

//                         <p className="text-sm font-extrabold text-gray-900">
//                           Sales
//                         </p>
//                         <p className="mt-1 text-[10px] leading-relaxed text-gray-500">
//                           Products and pricing
//                         </p>
//                       </button>

//                       <button
//                         type="button"
//                         onClick={() => setCategory("support")}
//                         className={`group rounded-2xl border p-3.5 text-left transition ${
//                           category === "support"
//                             ? "border-[#63854a] bg-[#edf4e7] shadow-sm"
//                             : "border-gray-200 bg-white hover:border-[#b5c9a6]"
//                         }`}
//                       >
//                         <div
//                           className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
//                             category === "support"
//                               ? "bg-[#63854a] text-white"
//                               : "bg-[#edf4e7] text-[#63854a]"
//                           }`}
//                         >
//                           <Headphones size={20} />
//                         </div>

//                         <p className="text-sm font-extrabold text-gray-900">
//                           Support
//                         </p>
//                         <p className="mt-1 text-[10px] leading-relaxed text-gray-500">
//                           Orders and assistance
//                         </p>
//                       </button>
//                     </div>

//                     <form onSubmit={startChat} className="mt-5 space-y-3">
//                       <div>
//                         <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
//                           Your name <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           value={form.name}
//                           onChange={(e) =>
//                             setForm((previous) => ({
//                               ...previous,
//                               name: e.target.value,
//                             }))
//                           }
//                           placeholder="Enter your name"
//                           maxLength={100}
//                           autoComplete="name"
//                           required
//                           className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>

//                       <div>
//                         <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
//                           Email address
//                         </label>
//                         <input
//                           type="email"
//                           value={form.email}
//                           onChange={(e) =>
//                             setForm((previous) => ({
//                               ...previous,
//                               email: e.target.value,
//                             }))
//                           }
//                           placeholder="you@example.com"
//                           maxLength={150}
//                           autoComplete="email"
//                           className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>

//                       <div>
//                         <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
//                           Phone number
//                         </label>
//                         <input
//                           type="tel"
//                           value={form.phone}
//                           onChange={(e) =>
//                             setForm((previous) => ({
//                               ...previous,
//                               phone: e.target.value,
//                             }))
//                           }
//                           placeholder="Enter phone number"
//                           maxLength={20}
//                           autoComplete="tel"
//                           className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>

//                       {error && (
//                         <p className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
//                           {error}
//                         </p>
//                       )}

//                       <button
//                         type="submit"
//                         disabled={starting || !form.name.trim()}
//                         className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#63854a] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#63854a]/15 transition hover:bg-[#52743b] disabled:cursor-not-allowed disabled:opacity-50"
//                       >
//                         {starting ? (
//                           <>
//                             <LoaderCircle size={17} className="animate-spin" />
//                             Starting chat...
//                           </>
//                         ) : (
//                           <>
//                             Start conversation
//                             <Send size={15} />
//                           </>
//                         )}
//                       </button>
//                     </form>

//                     <p className="mt-4 text-center text-[10px] text-gray-400">
//                       <ShieldCheck size={12} className="mr-1 inline" />
//                       Your conversation is securely associated with this store.
//                     </p>
//                   </div>
//                 </div>
//               )}

//               {/* Chat conversation */}
//               {step === "chat" && (
//                 <>
//                   <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 py-3">
//                     <div className="min-w-0">
//                       <div className="flex items-center gap-2">
//                         <span className="h-2 w-2 rounded-full bg-[#63854a]" />
//                         <p className="truncate text-xs font-extrabold text-gray-800">
//                           {category === "sales"
//                             ? "Sales enquiry"
//                             : "Customer support"}
//                         </p>
//                       </div>

//                       <p className="mt-1 pl-4 text-[10px] text-gray-400">
//                         {conversation?.status === "resolved"
//                           ? "Conversation closed"
//                           : connected
//                             ? "Live conversation"
//                             : "Waiting for connection..."}
//                       </p>
//                     </div>

//                     <div className="flex shrink-0 items-center gap-3">
//                       {conversation?.status !== "resolved" && (
//                         <button
//                           type="button"
//                           onClick={closeConversation}
//                           className="rounded-lg px-2 py-1.5 text-[10px] font-bold text-gray-500 transition hover:bg-red-50 hover:text-red-600"
//                         >
//                           End chat
//                         </button>
//                       )}
//                     </div>
//                   </div>

//                   <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f6f8f5] px-4 py-4">
//                     <div className="mx-auto mb-5 max-w-[90%] rounded-2xl border border-gray-100 bg-white px-4 py-3 text-center shadow-sm">
//                       <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf4e7] text-[#63854a]">
//                         <Headphones size={16} />
//                       </div>
//                       <p className="text-[11px] font-extrabold text-gray-800">
//                         Welcome to customer support
//                       </p>
//                       <p className="mt-1 text-[10px] leading-relaxed text-gray-500">
//                         Send us a message. Our team will respond as soon as
//                         possible.
//                       </p>
//                     </div>

//                     {historyLoading && messages.length === 0 && (
//                       <div className="flex justify-center py-5">
//                         <LoaderCircle
//                           size={20}
//                           className="animate-spin text-[#63854a]"
//                         />
//                       </div>
//                     )}

//                     {messages.map((item) => {
//                       const isCustomer = item.senderType === "customer";

//                       return (
//                         <div
//                           key={item._id}
//                           className={`mb-3 flex ${
//                             isCustomer ? "justify-end" : "justify-start"
//                           }`}
//                         >
//                           <div className="max-w-[85%] sm:max-w-[82%]">
//                             {!isCustomer && (
//                               <p className="mb-1 ml-1 text-[9px] font-bold text-gray-400">
//                                 {item.senderName || "Support team"}
//                               </p>
//                             )}

//                             <div
//                               className={`rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed shadow-sm ${
//                                 isCustomer
//                                   ? "rounded-br-sm bg-[#63854a] text-white"
//                                   : "rounded-bl-sm border border-gray-100 bg-white text-gray-800"
//                               }`}
//                             >
//                               <p className="whitespace-pre-wrap break-words">
//                                 {item.message}
//                               </p>

//                               <div
//                                 className={`mt-1.5 flex items-center justify-end gap-1 text-[9px] ${
//                                   isCustomer ? "text-white/65" : "text-gray-400"
//                                 }`}
//                               >
//                                 {formatTime(item.createdAt)}
//                                 {isCustomer && <CheckCheck size={12} />}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       );
//                     })}

//                     {typing && (
//                       <div className="mb-3 flex justify-start">
//                         <div className="rounded-2xl rounded-bl-sm border border-gray-100 bg-white px-4 py-3 shadow-sm">
//                           <div className="flex items-center gap-1.5">
//                             <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#63854a]" />
//                             <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#63854a] [animation-delay:120ms]" />
//                             <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#63854a] [animation-delay:240ms]" />
//                             <span className="ml-1 text-[10px] text-gray-400">
//                               Support is typing
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {error && (
//                       <div className="mb-3 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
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
//                     <div className="shrink-0 border-t border-gray-100 bg-white p-4">
//                       <div className="text-center">
//                         <p className="text-xs font-bold text-gray-700">
//                           This conversation has ended.
//                         </p>
//                         <button
//                           type="button"
//                           onClick={reopenChat}
//                           className="mt-2 text-xs font-extrabold text-[#63854a] hover:underline"
//                         >
//                           Start a new conversation
//                         </button>
//                       </div>
//                     </div>
//                   ) : (
//                     <form
//                       onSubmit={sendMessage}
//                       className="flex shrink-0 items-center gap-2 border-t border-gray-100 bg-white p-3 sm:p-4"
//                     >
//                       <input
//                         value={message}
//                         onChange={(e) => handleTyping(e.target.value)}
//                         placeholder={
//                           connected
//                             ? "Type your message..."
//                             : "Message (will send when connected)..."
//                         }
//                         maxLength={4000}
//                         aria-label="Type your message"
//                         className="min-w-0 flex-1 rounded-full border border-gray-200 bg-[#f7f8f6] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#63854a] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10"
//                       />

//                       <button
//                         type="submit"
//                         disabled={sending || !message.trim()}
//                         aria-label="Send message"
//                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#63854a] text-white shadow-md shadow-[#63854a]/20 transition hover:bg-[#52743b] disabled:cursor-not-allowed disabled:opacity-40"
//                       >
//                         {sending ? (
//                           <LoaderCircle size={18} className="animate-spin" />
//                         ) : (
//                           <Send size={17} />
//                         )}
//                       </button>
//                     </form>
//                   )}

//                   <footer className="shrink-0 border-t border-gray-50 bg-white py-2 text-center">
//                     <p className="text-[9px] text-gray-400">
//                       Powered by customer support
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
// };

// export default ChatWidget;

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
//   ShoppingBag,
//   Package,
//   CreditCard,
//   Truck,
//   RotateCcw,
//   Sparkles,
//   ShieldCheck,
//   Wifi,
//   WifiOff,
//   LoaderCircle,
//   CheckCheck,
//   ArrowRight,
//   Plus,
//   LifeBuoy,
//   Bot,
// } from "lucide-react";
// import { createChatSocket } from "../../services/chatSocket";

// const API = import.meta.env.VITE_APP_BACKEND_API_URL;

// const QUICK_ACTIONS = [
//   { label: "Track my order", text: "I want to track my order", Icon: Package },
//   {
//     label: "Product enquiry",
//     text: "I have a product enquiry",
//     Icon: ShoppingBag,
//   },
//   {
//     label: "Payment issue",
//     text: "I need help with a payment",
//     Icon: CreditCard,
//   },
//   { label: "Delivery help", text: "I need help with delivery", Icon: Truck },
//   {
//     label: "Return / refund",
//     text: "I need help with a return or refund",
//     Icon: RotateCcw,
//   },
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

// export default function ChatWidget({ shopId, client }) {
//   const [open, setOpen] = useState(false);
//   const [minimized, setMinimized] = useState(false);
//   const [step, setStep] = useState("welcome");
//   const [category, setCategory] = useState("support");
//   const [form, setForm] = useState({
//     name: client?.name || "",
//     email: client?.email || "",
//     phone: client?.phone || "",
//   });
//   const [conversation, setConversation] = useState(null);
//   const [customerToken, setCustomerToken] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [message, setMessage] = useState("");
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
//   const storageKey = `store-chat:${shopId}`;
//   const authHeaders = useMemo(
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
//     if (!incoming?._id) return false;
//     let inserted = false;
//     setMessages((old) => {
//       if (old.some((item) => String(item._id) === String(incoming._id)))
//         return old;
//       inserted = true;
//       return [...old, incoming].sort(
//         (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
//       );
//     });
//     return inserted;
//   }, []);

//   // Restore the active visitor session for this store.
//   useEffect(() => {
//     if (!shopId) return;
//     try {
//       const saved = sessionStorage.getItem(storageKey);
//       if (!saved) return;
//       const data = JSON.parse(saved);
//       if (data?.conversation?._id && data?.customerToken) {
//         setConversation(data.conversation);
//         setCustomerToken(data.customerToken);
//         setCategory(data.conversation.category || "support");
//         setStep("chat");
//       }
//     } catch {
//       sessionStorage.removeItem(storageKey);
//     }
//   }, [shopId, storageKey]);

//   useEffect(() => {
//     if (!client) return;
//     setForm((old) => ({
//       name: old.name || client.name || "",
//       email: old.email || client.email || "",
//       phone: old.phone || client.phone || "",
//     }));
//   }, [client]);

//   // Load history and merge it with any live messages received during the request.
//   useEffect(() => {
//     if (!conversation?._id || !customerToken || !shopId) return;
//     let cancelled = false;
//     (async () => {
//       try {
//         setHistoryLoading(true);
//         const res = await axios.get(
//           `${API}/api/chat/${shopId}/${conversation._id}/messages`,
//           { headers: authHeaders },
//         );
//         if (cancelled || !res.data?.success) return;
//         setMessages((old) => {
//           const map = new Map();
//           [...(res.data.messages || []), ...old].forEach(
//             (item) => item?._id && map.set(String(item._id), item),
//           );
//           return [...map.values()].sort(
//             (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
//           );
//         });
//       } catch (err) {
//         if (!cancelled)
//           setError(
//             err.response?.data?.message || "Unable to load chat history.",
//           );
//       } finally {
//         if (!cancelled) setHistoryLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [conversation?._id, customerToken, shopId, authHeaders]);

//   // A single socket connection for this conversation. It remains connected while the panel is minimized.
//   useEffect(() => {
//     if (!conversation?._id || !customerToken || !shopId) return;
//     const socket = createChatSocket();
//     socketRef.current = socket;
//     const join = () =>
//       socket.emit(
//         "chat:customer-join",
//         {
//           conversationId: conversation._id,
//           shopId,
//           customerToken,
//         },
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
//     const onMessage = (incoming) => {
//       if (String(incoming?.conversationId) !== String(conversation._id)) return;
//       const inserted = addMessage(incoming);
//       if (inserted && incoming.senderType !== "customer") {
//         if (!openRef.current) setUnread((n) => n + 1);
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
//       if (String(data?.conversationId) === String(conversation._id))
//         setConversation((old) => (old ? { ...old, status: data.status } : old));
//     };
//     const disconnected = () => {
//       setConnected(false);
//       setTyping(false);
//     };
//     socket.on("connect", join);
//     socket.on("disconnect", disconnected);
//     socket.on("connect_error", disconnected);
//     socket.on("chat:new-message", onMessage);
//     socket.on("chat:typing", onTyping);
//     socket.on("chat:status-updated", onStatus);
//     socket.connect();
//     return () => {
//       clearTimeout(typingTimer.current);
//       socket.off("connect", join);
//       socket.off("disconnect", disconnected);
//       socket.off("connect_error", disconnected);
//       socket.off("chat:new-message", onMessage);
//       socket.off("chat:typing", onTyping);
//       socket.off("chat:status-updated", onStatus);
//       socket.disconnect();
//       if (socketRef.current === socket) socketRef.current = null;
//     };
//   }, [conversation?._id, customerToken, shopId, addMessage]);

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages, typing, scrollToBottom]);
//   useEffect(() => {
//     if (!open || minimized || step !== "chat") return;
//     const id = setTimeout(() => inputRef.current?.focus(), 150);
//     return () => clearTimeout(id);
//   }, [open, minimized, step]);

//   const startChat = async (event) => {
//     event.preventDefault();
//     if (!form.name.trim() || starting) return;
//     setError("");
//     setStarting(true);
//     try {
//       const res = await axios.post(`${API}/api/chat/${shopId}/start`, {
//         ...form,
//         category,
//         subject:
//           category === "sales" ? "Product / Sales enquiry" : "Customer support",
//       });
//       if (
//         !res.data?.success ||
//         !res.data?.conversation?._id ||
//         !res.data?.customerToken
//       )
//         throw new Error(res.data?.message || "Invalid chat session response.");
//       setConversation(res.data.conversation);
//       setCustomerToken(res.data.customerToken);
//       setMessages([]);
//       setUnread(0);
//       setStep("chat");
//       sessionStorage.setItem(
//         storageKey,
//         JSON.stringify({
//           conversation: res.data.conversation,
//           customerToken: res.data.customerToken,
//         }),
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || err.message || "Unable to start chat.",
//       );
//     } finally {
//       setStarting(false);
//     }
//   };

//   const sendMessage = async (event, quickText) => {
//     event?.preventDefault();
//     const clean = String(quickText ?? message).trim();
//     if (
//       !clean ||
//       !conversation?._id ||
//       sending ||
//       conversation.status === "resolved"
//     )
//       return;
//     setError("");
//     setSending(true);
//     if (!quickText) setMessage("");
//     clearTimeout(typingTimer.current);
//     socketRef.current?.emit("chat:typing", {
//       conversationId: conversation._id,
//       isTyping: false,
//     });
//     try {
//       const res = await axios.post(
//         `${API}/api/chat/${shopId}/${conversation._id}/messages`,
//         { message: clean },
//         { headers: authHeaders },
//       );
//       if (!res.data?.success || !res.data?.message)
//         throw new Error(res.data?.message || "Message could not be sent.");
//       addMessage(res.data.message);
//       setShowQuickActions(false);
//     } catch (err) {
//       if (!quickText) setMessage(clean);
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
//     setMessage(value);
//     if (!conversation?._id) return;
//     socketRef.current?.emit("chat:typing", {
//       conversationId: conversation._id,
//       isTyping: Boolean(value.trim()),
//     });
//     clearTimeout(typingTimer.current);
//     typingTimer.current = setTimeout(
//       () =>
//         socketRef.current?.emit("chat:typing", {
//           conversationId: conversation._id,
//           isTyping: false,
//         }),
//       1200,
//     );
//   };

//   const closeConversation = async () => {
//     if (
//       !conversation?._id ||
//       conversation.status === "resolved" ||
//       !window.confirm("End this conversation?")
//     )
//       return;
//     try {
//       setError("");
//       await axios.patch(
//         `${API}/api/chat/${shopId}/${conversation._id}/close`,
//         {},
//         { headers: authHeaders },
//       );
//       const updated = { ...conversation, status: "resolved" };
//       setConversation(updated);
//       sessionStorage.setItem(
//         storageKey,
//         JSON.stringify({ conversation: updated, customerToken }),
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Unable to close this conversation.",
//       );
//     }
//   };

//   const newConversation = () => {
//     setConversation(null);
//     setCustomerToken("");
//     setMessages([]);
//     setMessage("");
//     setUnread(0);
//     setError("");
//     setShowQuickActions(true);
//     setStep("welcome");
//     sessionStorage.removeItem(storageKey);
//   };
//   const openChat = () => {
//     setOpen(true);
//     setMinimized(false);
//     setUnread(0);
//     if (conversation?._id)
//       socketRef.current?.emit(
//         "chat:read",
//         { conversationId: conversation._id },
//         () => {},
//       );
//   };

//   if (!shopId) return null;

//   return (
//     <>
//       <style>{`
//         @keyframes cw-enter { from { opacity:0; transform:translateY(16px) scale(.975) } to { opacity:1; transform:translateY(0) scale(1) } }
//         @keyframes cw-msg { from { opacity:0; transform:translateY(8px) scale(.99) } to { opacity:1; transform:translateY(0) scale(1) } }
//         @keyframes cw-dot { 0%,60%,100% { transform:translateY(0); opacity:.4 } 30% { transform:translateY(-4px); opacity:1 } }
//         @keyframes cw-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(99,133,74,.25) } 50% { box-shadow:0 0 0 9px rgba(99,133,74,0) } }
//         .cw-enter { animation:cw-enter .24s cubic-bezier(.2,.8,.2,1) both }
//         .cw-msg { animation:cw-msg .2s ease-out both }
//         .cw-dot { animation:cw-dot 1s ease-in-out infinite }
//         .cw-dot:nth-child(2) { animation-delay:.14s } .cw-dot:nth-child(3) { animation-delay:.28s }
//         .cw-pulse { animation:cw-pulse 2.2s infinite }
//         @media(prefers-reduced-motion:reduce){.cw-enter,.cw-msg,.cw-dot,.cw-pulse{animation:none!important;transition:none!important}}
//       `}</style>

//       {!open && (
//         <button
//           type="button"
//           onClick={openChat}
//           aria-label="Open support chat"
//           className="cw-pulse fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#63854a] text-white shadow-[0_12px_35px_rgba(35,75,31,.32)] transition hover:-translate-y-1 hover:bg-[#52743b] active:scale-95 sm:bottom-6 sm:right-6"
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
//           aria-label="Customer support chat"
//           className={`cw-enter fixed z-[1000] flex flex-col overflow-hidden border border-gray-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,.24)] ${minimized ? "bottom-3 right-3 h-[66px] w-[calc(100%-24px)] rounded-2xl sm:bottom-6 sm:right-6 sm:w-[390px]" : "inset-0 h-[100dvh] w-full rounded-none sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(700px,calc(100dvh-48px))] sm:w-[400px] sm:rounded-[26px]"}`}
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
//                 <h3 className="truncate text-sm font-extrabold">
//                   We're here to help
//                 </h3>
//                 <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/65">
//                   {connected ? (
//                     <Wifi size={11} className="text-emerald-300" />
//                   ) : (
//                     <WifiOff size={11} />
//                   )}{" "}
//                   {connected
//                     ? "Live connection"
//                     : conversation
//                       ? "Reconnecting..."
//                       : "Customer care"}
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
//                         <Sparkles size={11} /> CUSTOMER CARE
//                       </span>
//                       <h2 className="mt-4 max-w-[280px] text-[27px] font-black leading-[1.08]">
//                         Hello
//                         {form.name.trim()
//                           ? `, ${form.name.trim().split(" ")[0]}`
//                           : ""}
//                         .
//                         <span className="block text-[#b9d99a]">
//                           How can we help?
//                         </span>
//                       </h2>
//                       <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-white/65">
//                         Choose a topic and our support assistant will guide you.
//                       </p>
//                     </div>
//                   </div>
//                   <div className="-mt-3 flex-1 rounded-t-[26px] bg-[#f8faf7] px-5 pb-6 pt-5">
//                     <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.14em] text-gray-500">
//                       Choose a topic
//                     </p>
//                     <div className="grid grid-cols-2 gap-2.5">
//                       <button
//                         type="button"
//                         onClick={() => setCategory("sales")}
//                         className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 ${category === "sales" ? "border-[#63854a] bg-[#edf4e7] shadow-sm" : "border-gray-200 bg-white hover:border-[#b5c9a6]"}`}
//                       >
//                         <span
//                           className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${category === "sales" ? "bg-[#63854a] text-white" : "bg-[#edf4e7] text-[#63854a]"}`}
//                         >
//                           <ShoppingBag size={18} />
//                         </span>
//                         <span className="block text-xs font-extrabold text-gray-900">
//                           Sales & products
//                         </span>
//                         <span className="mt-1 block text-[10px] text-gray-500">
//                           Products and pricing
//                         </span>
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => setCategory("support")}
//                         className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 ${category === "support" ? "border-[#63854a] bg-[#edf4e7] shadow-sm" : "border-gray-200 bg-white hover:border-[#b5c9a6]"}`}
//                       >
//                         <span
//                           className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${category === "support" ? "bg-[#63854a] text-white" : "bg-[#edf4e7] text-[#63854a]"}`}
//                         >
//                           <LifeBuoy size={18} />
//                         </span>
//                         <span className="block text-xs font-extrabold text-gray-900">
//                           Order support
//                         </span>
//                         <span className="mt-1 block text-[10px] text-gray-500">
//                           Orders and assistance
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
//                           Email address{" "}
//                           <span className="font-normal text-gray-400">
//                             (optional)
//                           </span>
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
//                           className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>
//                       <div>
//                         <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
//                           Phone number
//                         </label>
//                         <input
//                           type="tel"
//                           value={form.phone}
//                           onChange={(e) =>
//                             setForm((previous) => ({
//                               ...previous,
//                               phone: e.target.value,
//                             }))
//                           }
//                           placeholder="Enter phone number"
//                           maxLength={20}
//                           autoComplete="tel"
//                           className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
//                         />
//                       </div>
//                       {error && (
//                         <p
//                           role="alert"
//                           className="rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-[11px] text-rose-600"
//                         >
//                           {error}
//                         </p>
//                       )}
//                       <button
//                         type="submit"
//                         disabled={starting || !form.name.trim()}
//                         className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#63854a] py-3.5 text-xs font-extrabold text-white shadow-lg shadow-[#63854a]/15 transition hover:bg-[#52743b] disabled:opacity-50"
//                       >
//                         {starting ? (
//                           <>
//                             <LoaderCircle size={15} className="animate-spin" />{" "}
//                             Connecting...
//                           </>
//                         ) : (
//                           <>
//                             Start chatting <ArrowRight size={15} />
//                           </>
//                         )}
//                       </button>
//                     </form>
//                     <p className="mt-4 text-center text-[9px] text-gray-400">
//                       <ShieldCheck size={11} className="mr-1 inline" /> Your
//                       conversation is linked to this store.
//                     </p>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 py-2.5">
//                     <div className="min-w-0">
//                       <p className="truncate text-[11px] font-extrabold text-gray-800">
//                         {category === "sales"
//                           ? "Sales & product help"
//                           : "Customer support"}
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
//                         onClick={closeConversation}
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
//                       Messages are saved securely in this conversation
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
//                       const customer = item.senderType === "customer";
//                       const bot = item.senderType === "bot";
//                       if (item.senderType === "system")
//                         return (
//                           <div
//                             key={item._id}
//                             className="cw-msg my-2 text-center text-[9px] text-gray-400"
//                           >
//                             {item.message}
//                           </div>
//                         );
//                       return (
//                         <div
//                           key={item._id}
//                           className={`cw-msg mb-3 flex ${customer ? "justify-end" : "justify-start"}`}
//                         >
//                           {!customer && (
//                             <div
//                               className={`mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${bot ? "bg-violet-100 text-violet-600" : "bg-[#eaf1e4] text-[#63854a]"}`}
//                             >
//                               {bot ? (
//                                 <Bot size={14} />
//                               ) : (
//                                 <Headphones size={14} />
//                               )}
//                             </div>
//                           )}
//                           <div className="max-w-[84%] sm:max-w-[82%]">
//                             {!customer && (
//                               <p className="mb-1 ml-1 flex items-center gap-1 text-[9px] font-bold text-gray-400">
//                                 {bot
//                                   ? "Automated assistant"
//                                   : item.senderName || "Support team"}
//                                 {bot && (
//                                   <Sparkles
//                                     size={10}
//                                     className="text-violet-400"
//                                   />
//                                 )}
//                               </p>
//                             )}
//                             <div
//                               className={`rounded-[18px] px-3.5 py-2.5 text-[12px] leading-[1.55] shadow-sm ${customer ? "rounded-br-[5px] bg-[#63854a] text-white" : bot ? "rounded-bl-[5px] border border-violet-100 bg-white text-gray-800" : "rounded-bl-[5px] border border-gray-100 bg-white text-gray-800"}`}
//                             >
//                               <p className="whitespace-pre-wrap break-words">
//                                 {item.message}
//                               </p>
//                               <div
//                                 className={`mt-1.5 flex items-center justify-end gap-1 text-[9px] ${customer ? "text-white/65" : "text-gray-400"}`}
//                               >
//                                 {timeLabel(item.createdAt)}
//                                 {customer && <CheckCheck size={11} />}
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
//                             <i className="cw-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
//                             <i className="cw-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
//                             <i className="cw-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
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
//                         <div className="cw-msg mb-3 ml-9">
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
//                         onClick={newConversation}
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
//                           value={message}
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
//                         disabled={sending || !message.trim()}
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
//                       CUSTOMER CARE · SECURE CHAT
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
  MessageCircle,
  X,
  Minus,
  Send,
  Headphones,
  ShoppingBag,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Wifi,
  WifiOff,
  LoaderCircle,
  CheckCheck,
  ArrowRight,
  Plus,
  LifeBuoy,
  Bot,
  Headset,
} from "lucide-react";
import { createChatSocket } from "../../services/chatSocket";
import { useSocket } from "../../../Context/Socket_Context";
import { motion, AnimatePresence } from "framer-motion";
const API = import.meta.env.VITE_APP_BACKEND_API_URL;

const QUICK_ACTIONS = [
  { label: "Track my order", text: "I want to track my order", Icon: Package },
  {
    label: "Product enquiry",
    text: "I have a product enquiry",
    Icon: ShoppingBag,
  },
  {
    label: "Payment issue",
    text: "I need help with a payment",
    Icon: CreditCard,
  },
  { label: "Delivery help", text: "I need help with delivery", Icon: Truck },
  {
    label: "Return / refund",
    text: "I need help with a return or refund",
    Icon: RotateCcw,
  },
  {
    label: "Talk to a person",
    text: "I want to talk to a support agent",
    Icon: Headphones,
  },
];

const timeLabel = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

export default function ChatWidget({
  shopId: shopIdProp,
  Shop,
  shop,
  client,
  Client,
  user,
  currentUser,
}) {
  const { socket, socketReady } = useSocket();
  // Support the common prop shapes used by storefront landing pages.
  const shopId = shopIdProp || Shop?._id || Shop?.id || shop?._id || shop?.id;
  const visitor = client || Client || user || currentUser || null;
  console.log(visitor);
  const visitorName =
    visitor?.firstname || visitor?.fullName || visitor?.clientName || "";
  const visitorEmail = visitor?.email || visitor?.emailAddress || "";
  const visitorPhone = visitor?.mobilenumber || visitor?.phoneNumber || "";
  const isLoggedIn = Boolean(
    visitor?._id ||
    visitor?.id ||
    visitor?.clientId ||
    visitor?.email ||
    visitor?.emailAddress,
  );
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [step, setStep] = useState("welcome");
  const [category, setCategory] = useState("support");
  const [form, setForm] = useState({
    name: visitorName,
    email: visitorEmail,
    phone: visitorPhone,
  });
  const [conversation, setConversation] = useState(null);
  const [customerToken, setCustomerToken] = useState("");
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);
  const [starting, setStarting] = useState(false);
  const [sending, setSending] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [unread, setUnread] = useState(0);
  const [error, setError] = useState("");
  const [showQuickActions, setShowQuickActions] = useState(true);

  const socketRef = useRef(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimer = useRef(null);
  const openRef = useRef(open);
  const storageKey = `store-chat:${shopId}`;
  const authHeaders = useMemo(
    () => ({ "x-chat-token": customerToken }),
    [customerToken],
  );

  useEffect(() => {
    openRef.current = open;
  }, [open]);
  const scrollToBottom = useCallback((behavior = "smooth") => {
    requestAnimationFrame(() =>
      bottomRef.current?.scrollIntoView({ behavior, block: "end" }),
    );
  }, []);
  const addMessage = useCallback((incoming) => {
    if (!incoming?._id) return false;
    let inserted = false;
    setMessages((old) => {
      if (old.some((item) => String(item._id) === String(incoming._id)))
        return old;
      inserted = true;
      return [...old, incoming].sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      );
    });
    return inserted;
  }, []);

  // Restore the active visitor session for this store.
  useEffect(() => {
    if (!shopId) return;
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (!saved) return;
      const data = JSON.parse(saved);
      if (data?.conversation?._id && data?.customerToken) {
        setConversation(data.conversation);
        setCustomerToken(data.customerToken);
        setCategory(data.conversation.category || "support");
        setStep("chat");
      }
    } catch {
      sessionStorage.removeItem(storageKey);
    }
  }, [shopId, storageKey]);

  useEffect(() => {
    if (!visitor) return;
    setForm((old) => ({
      name: old.name || visitorName,
      email: old.email || visitorEmail,
      phone: old.phone || visitorPhone,
    }));
  }, [visitor, visitorName, visitorEmail, visitorPhone]);

  // Load history and merge it with any live messages received during the request.
  useEffect(() => {
    if (!conversation?._id || !customerToken || !shopId) return;
    let cancelled = false;
    (async () => {
      try {
        setHistoryLoading(true);
        const res = await axios.get(
          `${API}/api/chat/${shopId}/${conversation._id}/messages`,
          { headers: authHeaders },
        );
        if (cancelled || !res.data?.success) return;
        setMessages((old) => {
          const map = new Map();
          [...(res.data.messages || []), ...old].forEach(
            (item) => item?._id && map.set(String(item._id), item),
          );
          return [...map.values()].sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
          );
        });
      } catch (err) {
        if (!cancelled)
          setError(
            err.response?.data?.message || "Unable to load chat history.",
          );
      } finally {
        if (!cancelled) setHistoryLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [conversation?._id, customerToken, shopId, authHeaders]);

  // A single socket connection for this conversation. It remains connected while the panel is minimized.
  useEffect(() => {
    if (!conversation?._id || !customerToken || !shopId) return;
    const socket = createChatSocket();
    socketRef.current = socket;
    const join = () =>
      socket.emit(
        "chat:customer-join",
        {
          conversationId: conversation._id,
          shopId,
          customerToken,
        },
        (result) => {
          if (!result?.success) {
            setConnected(false);
            setError(result?.message || "Unable to verify this chat session.");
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
    const onMessage = (incoming) => {
      if (String(incoming?.conversationId) !== String(conversation._id)) return;
      const inserted = addMessage(incoming);
      if (inserted && incoming.senderType !== "customer") {
        if (!openRef.current) setUnread((n) => n + 1);
        else
          socket.emit(
            "chat:read",
            { conversationId: conversation._id },
            () => {},
          );
      }
    };
    const onTyping = (data) => {
      if (
        String(data?.conversationId) === String(conversation._id) &&
        ["admin", "superadmin", "bot"].includes(data.senderType)
      )
        setTyping(Boolean(data.isTyping));
    };
    const onStatus = (data) => {
      if (String(data?.conversationId) === String(conversation._id))
        setConversation((old) => (old ? { ...old, status: data.status } : old));
    };
    const disconnected = () => {
      setConnected(false);
      setTyping(false);
    };
    socket.on("connect", join);
    socket.on("disconnect", disconnected);
    socket.on("connect_error", disconnected);
    socket.on("chat:new-message", onMessage);
    socket.on("chat:typing", onTyping);
    socket.on("chat:status-updated", onStatus);
    socket.connect();
    return () => {
      clearTimeout(typingTimer.current);
      socket.off("connect", join);
      socket.off("disconnect", disconnected);
      socket.off("connect_error", disconnected);
      socket.off("chat:new-message", onMessage);
      socket.off("chat:typing", onTyping);
      socket.off("chat:status-updated", onStatus);
      socket.disconnect();
      if (socketRef.current === socket) socketRef.current = null;
    };
  }, [conversation?._id, customerToken, shopId, addMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing, scrollToBottom]);
  useEffect(() => {
    if (!open || minimized || step !== "chat") return;
    const id = setTimeout(() => inputRef.current?.focus(), 150);
    return () => clearTimeout(id);
  }, [open, minimized, step]);

  const startChat = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || starting) return;
    setError("");
    if (!API) {
      setError("Chat service is not configured. Please contact the store.");
      return;
    }
    setStarting(true);
    try {
      const res = await axios.post(`${API}/api/chat/${shopId}/start`, {
        ...form,
        category,
        subject:
          category === "sales" ? "Product / Sales enquiry" : "Customer support",
      });
      if (
        !res.data?.success ||
        !res.data?.conversation?._id ||
        !res.data?.customerToken
      )
        throw new Error(res.data?.message || "Invalid chat session response.");
      setConversation(res.data.conversation);
      setCustomerToken(res.data.customerToken);
      setMessages([]);
      setUnread(0);
      setStep("chat");
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          conversation: res.data.conversation,
          customerToken: res.data.customerToken,
        }),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Unable to start chat.",
      );
    } finally {
      setStarting(false);
    }
  };

  const sendMessage = async (event, quickText) => {
    event?.preventDefault();
    const clean = String(quickText ?? message).trim();
    if (
      !clean ||
      !conversation?._id ||
      sending ||
      conversation.status === "resolved"
    )
      return;
    setError("");
    setSending(true);
    if (!quickText) setMessage("");
    clearTimeout(typingTimer.current);
    socketRef.current?.emit("chat:typing", {
      conversationId: conversation._id,
      isTyping: false,
    });
    try {
      const res = await axios.post(
        `${API}/api/chat/${shopId}/${conversation._id}/messages`,
        { message: clean },
        { headers: authHeaders },
      );
      if (!res.data?.success || !res.data?.message)
        throw new Error(res.data?.message || "Message could not be sent.");
      addMessage(res.data.message);
      setShowQuickActions(false);
    } catch (err) {
      if (!quickText) setMessage(clean);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Message could not be sent.",
      );
    } finally {
      setSending(false);
    }
  };

  const handleTyping = (value) => {
    setMessage(value);
    if (!conversation?._id) return;
    socketRef.current?.emit("chat:typing", {
      conversationId: conversation._id,
      isTyping: Boolean(value.trim()),
    });
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(
      () =>
        socketRef.current?.emit("chat:typing", {
          conversationId: conversation._id,
          isTyping: false,
        }),
      1200,
    );
  };

  const closeConversation = async () => {
    if (
      !conversation?._id ||
      conversation.status === "resolved" ||
      !window.confirm("End this conversation?")
    )
      return;
    try {
      setError("");
      await axios.patch(
        `${API}/api/chat/${shopId}/${conversation._id}/close`,
        {},
        { headers: authHeaders },
      );
      const updated = { ...conversation, status: "resolved" };
      setConversation(updated);
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({ conversation: updated, customerToken }),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to close this conversation.",
      );
    }
  };

  const newConversation = () => {
    setConversation(null);
    setCustomerToken("");
    setMessages([]);
    setMessage("");
    setUnread(0);
    setError("");
    setShowQuickActions(true);
    setStep("welcome");
    sessionStorage.removeItem(storageKey);
  };
  const openChat = () => {
    setOpen(true);
    setMinimized(false);
    setUnread(0);
    if (conversation?._id)
      socketRef.current?.emit(
        "chat:read",
        { conversationId: conversation._id },
        () => {},
      );
  };
  // const [unread, setUnread] = useState(0);
  const [latestMessage, setLatestMessage] = useState("");
  const [showNotification, setShowNotification] = useState(false);
  const handleIncomingMessage = (message) => {
    if (!open) {
      setUnread((prev) => prev + 1);

      setLatestMessage(
        message?.message || message?.text || "You have received a new message",
      );

      setShowNotification(true);
    }
  };

  useEffect(() => {
    if (!socket || !socketReady) return;

    const handleIncomingMessage = (message) => {
      // Don't show unread notification for an open chat
      if (open) return;

      const messageText =
        message?.message ||
        message?.text ||
        message?.content ||
        "You received a new message";

      setUnread((prev) => prev + 1);
      setLatestMessage(messageText);
      setShowNotification(true);
    };

    // Use the exact event name emitted by your backend
    socket.on("receive_message", handleIncomingMessage);

    return () => {
      socket.off("receive_message", handleIncomingMessage);
    };
  }, [socket, socketReady, open]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setShowNotification(false);
      setLatestMessage("");
    }
  }, [open]);
  if (!shopId) return null;

  return (
    <>
      <style>{`
        @keyframes cw-enter { from { opacity:0; transform:translateY(16px) scale(.975) } to { opacity:1; transform:translateY(0) scale(1) } }
        @keyframes cw-msg { from { opacity:0; transform:translateY(8px) scale(.99) } to { opacity:1; transform:translateY(0) scale(1) } }
        @keyframes cw-dot { 0%,60%,100% { transform:translateY(0); opacity:.4 } 30% { transform:translateY(-4px); opacity:1 } }
        @keyframes cw-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(99,133,74,.25) } 50% { box-shadow:0 0 0 9px rgba(99,133,74,0) } }
        .cw-enter { animation:cw-enter .24s cubic-bezier(.2,.8,.2,1) both }
        .cw-msg { animation:cw-msg .2s ease-out both }
        .cw-dot { animation:cw-dot 1s ease-in-out infinite }
        .cw-dot:nth-child(2) { animation-delay:.14s } .cw-dot:nth-child(3) { animation-delay:.28s }
        .cw-pulse { animation:cw-pulse 2.2s infinite }
        @media(prefers-reduced-motion:reduce){.cw-enter,.cw-msg,.cw-dot,.cw-pulse{animation:none!important;transition:none!important}}
      `}</style>

      {/* {!open && (
        <button
          type="button"
          onClick={openChat}
          aria-label="Open support chat"
          className="cw-pulse fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#63854a] text-white shadow-[0_12px_35px_rgba(35,75,31,.32)] transition hover:-translate-y-1 hover:bg-[#52743b] active:scale-95 sm:bottom-6 sm:right-6"
        >
          <MessageCircle size={25} />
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
          onClick={openChat}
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

      {!open && (
        <>
          {/* NEW MESSAGE NOTIFICATION */}
          <AnimatePresence>
            {showNotification && unread > 0 && (
              <motion.button
                type="button"
                onClick={openChat}
                initial={{ opacity: 0, x: 25, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="fixed bottom-[88px] right-4 z-[998]
            flex max-w-[calc(100vw-32px)] items-center gap-3
            rounded-2xl border border-[#f3c5df]
            bg-white/95 px-4 py-3
            shadow-[0_8px_30px_rgba(194,55,143,0.18)]
            backdrop-blur-xl sm:bottom-[105px] sm:right-6"
              >
                <span
                  className="relative flex h-10 w-10 shrink-0
            items-center justify-center rounded-xl
            bg-gradient-to-br from-[#f45ca5] to-[#813a9e] text-white"
                >
                  <Headset size={21} />
                  <span
                    className="absolute -right-1 -top-1 h-3 w-3
              rounded-full border-2 border-white bg-emerald-400"
                  />
                </span>

                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-xs font-extrabold text-[#bd3287]">
                    New message received
                  </span>
                  <span className="mt-1 block max-w-[190px] truncate text-xs text-[#66546c]">
                    {latestMessage}
                  </span>
                </span>

                <span
                  className="flex h-6 min-w-6 shrink-0 items-center
            justify-center rounded-full bg-gradient-to-r
            from-[#f45ca5] to-[#813a9e] px-1.5
            text-[11px] font-bold text-white"
                >
                  {unread > 9 ? "9+" : unread}
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* FLOATING CHAT BUTTON */}
          <motion.button
            type="button"
            onClick={openChat}
            aria-label={`Open support chat${unread > 0 ? `, ${unread} unread messages` : ""}`}
            className="group fixed bottom-4 right-4 z-[999]
        flex h-14 w-14 items-center justify-center
        rounded-full border-2 border-white
        bg-gradient-to-br from-[#f45ca5] via-[#d83291] to-[#813a9e]
        text-white
        shadow-[0_10px_30px_rgba(194,55,143,0.35)]
        transition-all duration-300
        hover:-translate-y-1 hover:scale-110
        active:scale-95
        sm:bottom-6 sm:right-6"
            animate={unread > 0 ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={
              unread > 0
                ? { duration: 1.5, repeat: Infinity }
                : { duration: 0.2 }
            }
          >
            {/* Glow */}
            <span
              className="absolute -inset-1 rounded-full
        bg-gradient-to-r from-[#f9a8d4] to-[#c4a1fa]
        opacity-40 blur-md transition group-hover:opacity-80"
            />

            {/* Icon */}
            <Headset
              size={25}
              strokeWidth={2.2}
              className="relative z-10 transition-transform
          duration-300 group-hover:rotate-[-8deg]"
            />

            {/* Online indicator */}
            <span
              className="absolute right-0 top-0 z-20
        h-3.5 w-3.5 rounded-full border-2
        border-white bg-emerald-400"
            />

            {/* Unread count */}
            {unread > 0 && (
              <span
                className="absolute -right-1 -top-2 z-30
          flex h-5 min-w-5 items-center justify-center
          rounded-full border-2 border-white
          bg-gradient-to-r from-[#ff477e] to-[#e32982]
          px-1 text-[10px] font-extrabold text-white
          shadow-md"
              >
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </motion.button>
        </>
      )}

      {open && (
        <section
          aria-label="Customer support chat"
          className={`cw-enter fixed z-[1000] flex flex-col overflow-hidden border border-gray-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,.24)] ${minimized ? "bottom-3 right-3 h-[66px] w-[calc(100%-24px)] rounded-xl sm:bottom-6 sm:right-6 sm:w-[390px]" : "inset-0 h-[100dvh] w-full rounded-none sm:inset-auto sm:bottom-1 sm:right-6 sm:h-[min(700px,calc(100dvh-48px))] sm:w-[400px] sm:rounded-[16px]"}`}
        >
          <header className="relative flex shrink-0 items-center justify-between overflow-hidden bg-[#17251b] px-4 py-3.5 text-white">
            <div className="pointer-events-none absolute -right-8 -top-16 h-40 w-40 rounded-full bg-[#63854a]/30 blur-2xl" />
            <div className="relative flex min-w-0 items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#63854a]">
                <Headphones size={20} />
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#17251b] ${connected ? "bg-emerald-400" : "bg-amber-400"}`}
                />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-extrabold">
                  We're here to help
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/65">
                  {connected ? (
                    <Wifi size={11} className="text-emerald-300" />
                  ) : (
                    <WifiOff size={11} />
                  )}{" "}
                  {connected
                    ? "Live connection"
                    : conversation
                      ? "Reconnecting..."
                      : "Customer care"}
                </p>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setMinimized((v) => !v)}
                aria-label="Minimize chat"
                className="rounded-xl p-2 text-white/75 hover:bg-white/10"
              >
                <Minus size={18} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setMinimized(false);
                }}
                aria-label="Close chat"
                className="rounded-xl p-2 text-white/75 hover:bg-white/10"
              >
                <X size={19} />
              </button>
            </div>
          </header>

          {!minimized && (
            <>
              {step === "welcome" ? (
                <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f8faf7]">
                  <div className="relative overflow-hidden bg-[#17251b] px-5 pb-0 pt-1 text-white">
                    <div className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full border-[26px] border-white/[.045]" />
                    <div className="relative">
                      <span className=" absolute -right-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[9px] font-extrabold tracking-[.16em] text-[#c7e2ad]">
                        <Sparkles size={11} /> CUSTOMER CARE
                      </span>
                      <h2 className="mt-1 max-w-[280px] text-[27px] font-black leading-[1.08]">
                        Hello
                        {form.name.trim()
                          ? `, ${form.name.trim().split(" ")[0]}`
                          : ""}
                        .
                        <span className="block text-[#b9d99a]">
                          How can we help?
                        </span>
                      </h2>
                      <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-white/65">
                        Choose a topic. You can chat as a guest or use your
                        saved account details.
                      </p>
                    </div>
                  </div>
                  <div className="-mt-3 flex-1 rounded-t-[26px] bg-[#f8faf7] px-5 pb-6 pt-5">
                    <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.14em] text-gray-500">
                      Choose a topic
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setCategory("sales")}
                        className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 ${category === "sales" ? "border-[#63854a] bg-[#edf4e7] shadow-sm" : "border-gray-200 bg-white hover:border-[#b5c9a6]"}`}
                      >
                        <span
                          className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${category === "sales" ? "bg-[#63854a] text-white" : "bg-[#edf4e7] text-[#63854a]"}`}
                        >
                          <ShoppingBag size={18} />
                        </span>
                        <span className="block text-xs font-extrabold text-gray-900">
                          Sales & products
                        </span>
                        <span className="mt-1 block text-[10px] text-gray-500">
                          Products and pricing
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCategory("support")}
                        className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 ${category === "support" ? "border-[#63854a] bg-[#edf4e7] shadow-sm" : "border-gray-200 bg-white hover:border-[#b5c9a6]"}`}
                      >
                        <span
                          className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${category === "support" ? "bg-[#63854a] text-white" : "bg-[#edf4e7] text-[#63854a]"}`}
                        >
                          <LifeBuoy size={18} />
                        </span>
                        <span className="block text-xs font-extrabold text-gray-900">
                          Order support
                        </span>
                        <span className="mt-1 block text-[10px] text-gray-500">
                          Orders and assistance
                        </span>
                      </button>
                    </div>
                    <form onSubmit={startChat} className="mt-5 space-y-3">
                      {!isLoggedIn && (
                        <div className="rounded-xl border border-[#e2eadb] bg-white px-3 py-2.5">
                          <p className="text-[10px] font-bold text-[#4f713d]">
                            Continue as a guest
                          </p>
                          <p className="mt-0.5 text-[9px] leading-relaxed text-gray-500">
                            Add your contact details so the store team can
                            reply.
                          </p>
                        </div>
                      )}
                      <div>
                        <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
                          Your name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="Enter your name"
                          autoComplete="name"
                          maxLength={100}
                          required
                          className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
                          Email address{" "}
                          <span className="font-normal text-gray-400">
                            {isLoggedIn ? "(optional)" : "*"}
                          </span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          required={!isLoggedIn}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, email: e.target.value }))
                          }
                          placeholder="you@example.com"
                          autoComplete="email"
                          maxLength={150}
                          className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] font-bold text-gray-700">
                          Phone number
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((previous) => ({
                              ...previous,
                              phone: e.target.value,
                            }))
                          }
                          placeholder="Enter phone number"
                          maxLength={20}
                          autoComplete="tel"
                          className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
                        />
                      </div>
                      {error && (
                        <p
                          role="alert"
                          className="rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-[11px] text-rose-600"
                        >
                          {error}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={starting || !form.name.trim()}
                        className="flex w-full items-center justify-center gap-2 rounded-md bg-[#63854a] py-3.5 text-xs font-extrabold text-white shadow-lg shadow-[#63854a]/15 transition hover:bg-[#52743b] disabled:opacity-50"
                      >
                        {starting ? (
                          <>
                            <LoaderCircle size={15} className="animate-spin" />{" "}
                            Connecting...
                          </>
                        ) : (
                          <>
                            Start chatting <ArrowRight size={15} />
                          </>
                        )}
                      </button>
                    </form>
                    <p className="mt-4 text-center text-[9px] text-gray-400">
                      <ShieldCheck size={11} className="mr-1 inline" /> Your
                      conversation is linked to this store.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-extrabold text-gray-800">
                        {category === "sales"
                          ? "Sales & product help"
                          : "Customer support"}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[9px] text-gray-400">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${conversation?.status === "resolved" ? "bg-gray-300" : connected ? "bg-emerald-500" : "bg-amber-400"}`}
                        />
                        {conversation?.status === "resolved"
                          ? "Conversation closed"
                          : connected
                            ? "Replies appear here instantly"
                            : "Connecting to support"}
                      </p>
                    </div>
                    {conversation?.status !== "resolved" && (
                      <button
                        type="button"
                        onClick={closeConversation}
                        className="rounded-lg px-2 py-1.5 text-[9px] font-bold text-gray-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        End chat
                      </button>
                    )}
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f6f8f5] px-3.5 py-4 sm:px-4">
                    <div className="mx-auto mb-4 flex max-w-[92%] items-center gap-2 rounded-full border border-gray-100 bg-white px-3 py-2 text-[9px] text-gray-500 shadow-sm">
                      <ShieldCheck
                        size={12}
                        className="shrink-0 text-[#63854a]"
                      />{" "}
                      Messages are saved securely in this conversation
                    </div>
                    {historyLoading && messages.length === 0 && (
                      <div className="flex justify-center py-6">
                        <LoaderCircle
                          size={20}
                          className="animate-spin text-[#63854a]"
                        />
                      </div>
                    )}
                    {messages.map((item) => {
                      const customer = item.senderType === "customer";
                      const bot = item.senderType === "bot";
                      if (item.senderType === "system")
                        return (
                          <div
                            key={item._id}
                            className="cw-msg my-2 text-center text-[9px] text-gray-400"
                          >
                            {item.message}
                          </div>
                        );
                      return (
                        <div
                          key={item._id}
                          className={`cw-msg mb-3 flex ${customer ? "justify-end" : "justify-start"}`}
                        >
                          {!customer && (
                            <div
                              className={`mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${bot ? "bg-violet-100 text-violet-600" : "bg-[#eaf1e4] text-[#63854a]"}`}
                            >
                              {bot ? (
                                <Bot size={14} />
                              ) : (
                                <Headphones size={14} />
                              )}
                            </div>
                          )}
                          <div className="max-w-[84%] sm:max-w-[82%]">
                            {!customer && (
                              <p className="mb-1 ml-1 flex items-center gap-1 text-[9px] font-bold text-gray-400">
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
                              className={`rounded-[18px] px-3.5 py-2.5 text-[12px] leading-[1.55] shadow-sm ${customer ? "rounded-br-[5px] bg-[#63854a] text-white" : bot ? "rounded-bl-[5px] border border-violet-100 bg-white text-gray-800" : "rounded-bl-[5px] border border-gray-100 bg-white text-gray-800"}`}
                            >
                              <p className="whitespace-pre-wrap break-words">
                                {item.message}
                              </p>
                              <div
                                className={`mt-1.5 flex items-center justify-end gap-1 text-[9px] ${customer ? "text-white/65" : "text-gray-400"}`}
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
                        <div className="rounded-2xl rounded-bl-[5px] border border-gray-100 bg-white px-3.5 py-3 shadow-sm">
                          <div className="flex items-center gap-1.5">
                            <i className="cw-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                            <i className="cw-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                            <i className="cw-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                            <span className="ml-1 text-[9px] text-gray-400">
                              Typing
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    {showQuickActions &&
                      messages.length < 3 &&
                      conversation?.status !== "resolved" && (
                        <div className="cw-msg mb-3 ml-9">
                          <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                            Popular questions
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {QUICK_ACTIONS.map(({ label, text, Icon }) => (
                              <button
                                key={label}
                                type="button"
                                disabled={sending}
                                onClick={() => sendMessage(null, text)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#dce7d4] bg-white px-2.5 py-2 text-[9px] font-semibold text-[#4f713d] transition hover:border-[#63854a] hover:bg-[#edf4e7] disabled:opacity-50"
                              >
                                <Icon size={11} />
                                {label}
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
                  {conversation?.status === "resolved" ? (
                    <div className="shrink-0 border-t border-gray-100 bg-white px-4 py-4 text-center">
                      <p className="text-xs font-bold text-gray-700">
                        This conversation has ended.
                      </p>
                      <button
                        type="button"
                        onClick={newConversation}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#63854a]"
                      >
                        <Plus size={13} /> Start a new conversation
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={sendMessage}
                      className="flex shrink-0 items-end gap-2 border-t border-gray-100 bg-white p-3 sm:p-3.5"
                    >
                      <div className="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-[#f8faf7] focus-within:border-[#9bb68a] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#63854a]/10">
                        <textarea
                          ref={inputRef}
                          rows={1}
                          value={message}
                          onChange={(e) => {
                            handleTyping(e.target.value);
                            e.target.style.height = "auto";
                            e.target.style.height = `${Math.min(e.target.scrollHeight, 104)}px`;
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              sendMessage(e);
                            }
                          }}
                          placeholder="Write your message..."
                          maxLength={4000}
                          aria-label="Write a message"
                          className="max-h-[104px] min-h-[42px] w-full resize-none bg-transparent px-3.5 py-3 text-xs leading-relaxed outline-none placeholder:text-gray-400"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={sending || !message.trim()}
                        aria-label="Send message"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#63854a] text-white shadow-md shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#52743b] active:scale-95 disabled:opacity-40"
                      >
                        {sending ? (
                          <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                          <Send size={17} />
                        )}
                      </button>
                    </form>
                  )}
                  <footer className="shrink-0 border-t border-gray-50 bg-white py-1.5 text-center">
                    <p className="text-[8px] tracking-wide text-gray-400">
                      CUSTOMER CARE · SECURE CHAT
                    </p>
                  </footer>
                </>
              )}
            </>
          )}
        </section>
      )}
    </>
  );
}
