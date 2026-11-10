// import React, { useCallback, useEffect, useRef, useState } from "react";
// import axios from "axios";
// import {
//   MessageCircle,
//   Search,
//   Send,
//   Headphones,
//   ShoppingBag,
//   User,
//   Clock3,
//   LoaderCircle,
//   ArrowLeft,
//   Wifi,
//   WifiOff,
//   Building2,
//   ShieldCheck,
//   RefreshCw,
//   CheckCheck,
//   MessagesSquare,
// } from "lucide-react";
// import { createChatSocket } from "../../../services/chatSocket";

// const API = import.meta.env.VITE_APP_BACKEND_API_URL;

// const ChatDashboard = ({ adminToken, mode = "superadmin" }) => {
//   const [conversations, setConversations] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [messages, setMessages] = useState([]);

//   const [status, setStatus] = useState("open");
//   const [scope, setScope] = useState("all");
//   const [search, setSearch] = useState("");
//   const [message, setMessage] = useState("");

//   const [loading, setLoading] = useState(false);
//   const [historyLoading, setHistoryLoading] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [typing, setTyping] = useState(false);
//   const [connected, setConnected] = useState(false);
//   const [mobileConversation, setMobileConversation] = useState(false);
//   const [error, setError] = useState("");

//   const socketRef = useRef(null);
//   const selectedIdRef = useRef(null);
//   const bottomRef = useRef(null);
//   const typingTimer = useRef(null);
//   const fetchingRef = useRef(false);

//   const authHeaders = {
//     Authorization: `Bearer ${adminToken}`,
//   };

//   useEffect(() => {
//     selectedIdRef.current = selected?._id || null;
//   }, [selected?._id]);

//   const scrollBottom = useCallback(() => {
//     requestAnimationFrame(() => {
//       bottomRef.current?.scrollIntoView({
//         behavior: "smooth",
//         block: "end",
//       });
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

//   // GLOBAL CONVERSATION API
//   const fetchConversations = useCallback(
//     async (showLoader = true) => {
//       if (!adminToken || fetchingRef.current) return;

//       fetchingRef.current = true;

//       try {
//         if (showLoader) setLoading(true);

//         const params = new URLSearchParams({
//           status,
//           scope,
//           page: "1",
//           limit: "50",
//         });

//         if (search.trim()) {
//           params.set("search", search.trim());
//         }

//         const response = await axios.get(
//           `${API}/api/superadmin/chat/conversations?${params}`,
//           { headers: authHeaders },
//         );

//         if (response.data.success) {
//           const records = response.data.conversations || [];

//           setConversations(records);

//           // Keep selected conversation synchronized with server.
//           const activeId = selectedIdRef.current;

//           if (activeId) {
//             const updated = records.find(
//               (item) => String(item._id) === String(activeId),
//             );

//             if (updated) {
//               setSelected((previous) => ({
//                 ...previous,
//                 ...updated,
//               }));
//             }
//           }
//         }
//       } catch (err) {
//         console.error("Global conversation loading failed:", err);
//         setError(
//           err.response?.data?.message || "Unable to load conversations.",
//         );
//       } finally {
//         fetchingRef.current = false;
//         setLoading(false);
//       }
//     },
//     [adminToken, status, scope, search],
//   );

//   useEffect(() => {
//     fetchConversations();
//   }, [fetchConversations]);

//   // ONE GLOBAL SUPER ADMIN SOCKET
//   useEffect(() => {
//     if (!adminToken) return;

//     const socket = createChatSocket();
//     socketRef.current = socket;

//     const joinSuperAdmin = () => {
//       socket.emit("chat:superadmin-join", { token: adminToken }, (result) => {
//         if (!result?.success) {
//           console.error("Super Admin chat access denied:", result?.message);
//           setConnected(false);
//           return;
//         }

//         setConnected(true);
//         fetchConversations(false);

//         // Rejoin currently opened conversation after reconnect.
//         const activeId = selectedIdRef.current;

//         if (activeId) {
//           socket.emit(
//             "chat:superadmin-open",
//             { conversationId: activeId },
//             (joinResult) => {
//               if (!joinResult?.success) {
//                 console.error(joinResult?.message);
//               }
//             },
//           );
//         }
//       });
//     };

//     const handleDisconnect = () => {
//       setConnected(false);
//       setTyping(false);
//     };

//     const handleNewConversation = () => {
//       fetchConversations(false);
//     };

//     const handleConversationUpdated = (data) => {
//       setConversations((previous) => {
//         const existing = previous.find(
//           (item) => String(item._id) === String(data.conversationId),
//         );

//         if (!existing) {
//           fetchConversations(false);
//           return previous;
//         }

//         return previous
//           .map((item) =>
//             String(item._id) === String(data.conversationId)
//               ? {
//                   ...item,
//                   lastMessage: data.lastMessage,
//                   lastMessageAt: data.lastMessageAt,
//                   unreadCount: data.unreadCount || item.unreadCount,
//                 }
//               : item,
//           )
//           .sort(
//             (a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt),
//           );
//       });

//       if (String(data.conversationId) === String(selectedIdRef.current)) {
//         setSelected((previous) =>
//           previous
//             ? {
//                 ...previous,
//                 lastMessage: data.lastMessage,
//                 lastMessageAt: data.lastMessageAt,
//                 unreadCount: data.unreadCount || previous.unreadCount,
//               }
//             : previous,
//         );
//       }
//     };

//     const handleNewMessage = (incoming) => {
//       if (String(incoming.conversationId) !== String(selectedIdRef.current)) {
//         fetchConversations(false);
//         return;
//       }

//       addMessage(incoming);

//       // Mark the currently open conversation as read.
//       socket.emit("chat:read", {
//         conversationId: incoming.conversationId,
//       });

//       fetchConversations(false);
//     };

//     const handleTyping = (data) => {
//       if (String(data.conversationId) !== String(selectedIdRef.current)) {
//         return;
//       }

//       if (data.senderType === "customer" || data.senderType === "admin") {
//         setTyping(Boolean(data.isTyping));
//       }
//     };

//     const handleStatus = (data) => {
//       setConversations((previous) =>
//         previous.map((item) =>
//           String(item._id) === String(data.conversationId)
//             ? { ...item, status: data.status }
//             : item,
//         ),
//       );

//       setSelected((previous) =>
//         previous?._id === data.conversationId ||
//         String(previous?._id) === String(data.conversationId)
//           ? { ...previous, status: data.status }
//           : previous,
//       );
//     };

//     socket.on("connect", joinSuperAdmin);
//     socket.on("disconnect", handleDisconnect);
//     socket.on("connect_error", handleDisconnect);
//     socket.on("chat:new-conversation", handleNewConversation);
//     socket.on("chat:conversation-updated", handleConversationUpdated);
//     socket.on("chat:new-message", handleNewMessage);
//     socket.on("chat:typing", handleTyping);
//     socket.on("chat:status-updated", handleStatus);

//     socket.connect();

//     return () => {
//       clearTimeout(typingTimer.current);

//       socket.off("connect", joinSuperAdmin);
//       socket.off("disconnect", handleDisconnect);
//       socket.off("connect_error", handleDisconnect);
//       socket.off("chat:new-conversation", handleNewConversation);
//       socket.off("chat:conversation-updated", handleConversationUpdated);
//       socket.off("chat:new-message", handleNewMessage);
//       socket.off("chat:typing", handleTyping);
//       socket.off("chat:status-updated", handleStatus);

//       socket.disconnect();

//       if (socketRef.current === socket) {
//         socketRef.current = null;
//       }
//     };
//   }, [adminToken, addMessage, fetchConversations]);

//   useEffect(() => {
//     scrollBottom();
//   }, [messages, typing, scrollBottom]);

//   // OPEN CONVERSATION
//   const openConversation = async (conversation) => {
//     setSelected(conversation);
//     selectedIdRef.current = conversation._id;
//     setMobileConversation(true);
//     setMessages([]);
//     setTyping(false);
//     setError("");

//     const socket = socketRef.current;

//     if (socket?.connected) {
//       socket.emit(
//         "chat:superadmin-open",
//         { conversationId: conversation._id },
//         (result) => {
//           if (!result?.success) {
//             console.error("Conversation room access denied:", result?.message);
//           }
//         },
//       );
//     }

//     try {
//       setHistoryLoading(true);

//       const response = await axios.get(
//         `${API}/api/superadmin/chat/conversations/${conversation._id}/messages`,
//         { headers: authHeaders },
//       );

//       if (response.data.success) {
//         setMessages(response.data.messages || []);

//         setSelected(response.data.conversation || conversation);

//         socket?.emit("chat:read", {
//           conversationId: conversation._id,
//         });

//         fetchConversations(false);
//         scrollBottom();
//       }
//     } catch (err) {
//       console.error("Message loading failed:", err);
//       setError(err.response?.data?.message || "Unable to load messages.");
//     } finally {
//       setHistoryLoading(false);
//     }
//   };

//   // SEND SUPER ADMIN REPLY
//   const sendMessage = async (event) => {
//     event.preventDefault();

//     const cleanMessage = message.trim();

//     if (!cleanMessage || !selected || sending) return;

//     if (selected.status === "resolved") {
//       setError("Reopen this conversation before replying.");
//       return;
//     }

//     try {
//       setSending(true);
//       setError("");
//       setMessage("");

//       const response = await axios.post(
//         `${API}/api/superadmin/chat/conversations/${selected._id}/messages`,
//         { message: cleanMessage },
//         { headers: authHeaders },
//       );

//       if (!response.data.success || !response.data.message) {
//         throw new Error(response.data.message || "Unable to send reply");
//       }

//       // Socket echo and REST response are deduplicated.
//       addMessage(response.data.message);
//       fetchConversations(false);
//     } catch (err) {
//       setMessage(cleanMessage);
//       setError(
//         err.response?.data?.message || err.message || "Unable to send reply.",
//       );
//     } finally {
//       setSending(false);
//     }
//   };

//   // UPDATE STATUS
//   const updateStatus = async (nextStatus) => {
//     if (!selected) return;

//     try {
//       const response = await axios.patch(
//         `${API}/api/superadmin/chat/conversations/${selected._id}/status`,
//         { status: nextStatus },
//         { headers: authHeaders },
//       );

//       if (response.data.success) {
//         setSelected(response.data.conversation);
//         fetchConversations(false);
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Unable to update conversation status.",
//       );
//     }
//   };

//   // TYPING INDICATOR
//   const handleTyping = (value) => {
//     setMessage(value);

//     if (!selected) return;

//     socketRef.current?.emit("chat:typing", {
//       conversationId: selected._id,
//       isTyping: Boolean(value.trim()),
//     });

//     clearTimeout(typingTimer.current);

//     typingTimer.current = setTimeout(() => {
//       socketRef.current?.emit("chat:typing", {
//         conversationId: selected._id,
//         isTyping: false,
//       });
//     }, 1200);
//   };

//   const formatTime = (date) => {
//     if (!date) return "";

//     return new Date(date).toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const formatDate = (date) => {
//     if (!date) return "";

//     return new Date(date).toLocaleDateString([], {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const getConversationName = (item) => {
//     if (item.scope === "platform") {
//       return (
//         item.requester?.name || item.customer?.name || "Store administrator"
//       );
//     }

//     return item.customer?.name || "Guest customer";
//   };

//   const getUnreadCount = (item) => {
//     return item.unreadCount?.superadmin || 0;
//   };

//   const scopeLabel = (item) =>
//     item.scope === "platform" ? "Store support" : "Customer chat";

//   const scopeIcon = (item) =>
//     item.scope === "platform" ? (
//       <Building2 size={13} />
//     ) : (
//       <ShoppingBag size={13} />
//     );

//   const totalUnread = conversations.reduce(
//     (total, item) => total + getUnreadCount(item),
//     0,
//   );

//   return (
//     <div className="flex h-[calc(100dvh-105px)] min-h-[570px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
//       {/* PAGE HEADER */}
//       <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-4 sm:px-6">
//         <div className="flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4e7] text-[#63854a]">
//             <MessagesSquare size={22} />
//           </div>

//           <div>
//             <h2 className="text-lg font-extrabold tracking-tight text-gray-900">
//               Global Support Inbox
//             </h2>
//             <p className="mt-0.5 text-[11px] text-gray-500">
//               Customer conversations across all stores
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="hidden rounded-xl bg-[#f6f8f5] px-3 py-2 sm:block">
//             <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
//               Unread
//             </p>
//             <p className="text-sm font-extrabold text-gray-900">
//               {totalUnread}
//             </p>
//           </div>

//           <div
//             className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-bold ${
//               connected
//                 ? "bg-emerald-50 text-emerald-700"
//                 : "bg-red-50 text-red-600"
//             }`}
//           >
//             {connected ? <Wifi size={13} /> : <WifiOff size={13} />}
//             {connected ? "Live connected" : "Disconnected"}
//           </div>

//           <button
//             type="button"
//             onClick={() => fetchConversations()}
//             className="rounded-xl border border-gray-200 p-2.5 text-gray-500 transition hover:bg-gray-50"
//             title="Refresh inbox"
//           >
//             <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
//           </button>
//         </div>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="flex min-h-0 flex-1">
//         {/* SIDEBAR */}
//         <aside
//           className={`flex w-full shrink-0 flex-col border-r border-gray-100 bg-white md:w-[330px] lg:w-[360px] ${
//             mobileConversation ? "hidden md:flex" : "flex"
//           }`}
//         >
//           <div className="space-y-3 border-b border-gray-100 p-4">
//             <div className="relative">
//               <Search
//                 size={16}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               />
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search customer, email or store..."
//                 className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-9 pr-3 text-xs outline-none transition focus:border-[#63854a] focus:bg-white"
//               />
//             </div>

//             {/* STATUS */}
//             <div className="flex gap-1.5 overflow-x-auto">
//               {["open", "pending", "resolved", "all"].map((item) => (
//                 <button
//                   key={item}
//                   type="button"
//                   onClick={() => {
//                     setStatus(item);
//                     setSelected(null);
//                     selectedIdRef.current = null;
//                     setMobileConversation(false);
//                     setMessages([]);
//                   }}
//                   className={`whitespace-nowrap rounded-full px-3 py-2 text-[10px] font-bold capitalize transition ${
//                     status === item
//                       ? "bg-[#63854a] text-white"
//                       : "bg-gray-100 text-gray-500 hover:bg-gray-200"
//                   }`}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>

//             {/* SCOPE */}
//             <div className="grid grid-cols-3 gap-1 rounded-xl bg-gray-100 p-1">
//               {[
//                 ["all", "All chats"],
//                 ["store", "Customers"],
//                 ["platform", "Store support"],
//               ].map(([value, label]) => (
//                 <button
//                   key={value}
//                   type="button"
//                   onClick={() => {
//                     setScope(value);
//                     setSelected(null);
//                     selectedIdRef.current = null;
//                     setMobileConversation(false);
//                     setMessages([]);
//                   }}
//                   className={`rounded-lg px-1.5 py-2 text-[9px] font-extrabold transition sm:text-[10px] ${
//                     scope === value
//                       ? "bg-white text-[#63854a] shadow-sm"
//                       : "text-gray-500"
//                   }`}
//                 >
//                   {label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* CONVERSATION LIST */}
//           <div className="min-h-0 flex-1 overflow-y-auto">
//             {loading && conversations.length === 0 ? (
//               <div className="flex justify-center py-12">
//                 <LoaderCircle
//                   size={24}
//                   className="animate-spin text-[#63854a]"
//                 />
//               </div>
//             ) : conversations.length === 0 ? (
//               <div className="px-5 py-14 text-center">
//                 <MessageCircle size={34} className="mx-auto text-gray-300" />
//                 <p className="mt-3 text-sm font-bold text-gray-700">
//                   No conversations found
//                 </p>
//                 <p className="mt-1 text-xs text-gray-400">
//                   New customer and store support chats appear here.
//                 </p>
//               </div>
//             ) : (
//               conversations.map((item) => {
//                 const active = String(selected?._id) === String(item._id);

//                 const unreadCount = getUnreadCount(item);

//                 return (
//                   <button
//                     type="button"
//                     key={item._id}
//                     onClick={() => openConversation(item)}
//                     className={`w-full border-b border-gray-50 p-4 text-left transition hover:bg-[#f8faf7] ${
//                       active
//                         ? "border-l-[3px] border-l-[#63854a] bg-[#f1f6ed]"
//                         : "border-l-[3px] border-l-transparent"
//                     }`}
//                   >
//                     <div className="flex items-start gap-3">
//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf4e7] text-[#63854a]">
//                         {item.scope === "platform" ? (
//                           <Building2 size={18} />
//                         ) : (
//                           <User size={18} />
//                         )}
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-xs font-extrabold text-gray-900">
//                             {getConversationName(item)}
//                           </p>

//                           <span className="shrink-0 text-[9px] text-gray-400">
//                             {formatTime(item.lastMessageAt)}
//                           </span>
//                         </div>

//                         <p className="mt-1 truncate text-[10px] text-gray-500">
//                           {item.lastMessage || "New conversation"}
//                         </p>

//                         <div className="mt-2 flex flex-wrap items-center gap-1.5">
//                           <span
//                             className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[9px] font-bold ${
//                               item.scope === "platform"
//                                 ? "bg-violet-50 text-violet-700"
//                                 : "bg-blue-50 text-blue-700"
//                             }`}
//                           >
//                             {scopeIcon(item)}
//                             {scopeLabel(item)}
//                           </span>

//                           {item.category && item.scope !== "platform" && (
//                             <span className="rounded-md bg-gray-100 px-2 py-1 text-[9px] font-semibold capitalize text-gray-500">
//                               {item.category}
//                             </span>
//                           )}
//                         </div>

//                         <div className="mt-2 flex items-center justify-between gap-2">
//                           <p className="flex min-w-0 items-center gap-1 truncate text-[9px] text-gray-400">
//                             <Building2 size={10} />
//                             {item.shopName ||
//                               item.shop?.shopName ||
//                               item.shop?.name ||
//                               `Store ${String(item.shopId || "").slice(-6)}`}
//                           </p>

//                           {unreadCount > 0 && (
//                             <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[#63854a] px-1.5 text-[9px] font-extrabold text-white">
//                               {unreadCount}
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </button>
//                 );
//               })
//             )}
//           </div>
//         </aside>

//         {/* CHAT PANEL */}
//         <main
//           className={`min-w-0 flex-1 flex-col bg-[#f7f9f6] ${
//             mobileConversation ? "flex" : "hidden md:flex"
//           }`}
//         >
//           {!selected ? (
//             <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
//               <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#edf4e7] text-[#63854a]">
//                 <MessagesSquare size={35} />
//               </div>

//               <h3 className="mt-5 text-lg font-extrabold text-gray-900">
//                 Super Admin Inbox
//               </h3>

//               <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
//                 Select a customer conversation or store support request to view
//                 messages and reply in real time.
//               </p>

//               <div className="mt-6 flex flex-wrap justify-center gap-2">
//                 <span className="rounded-full bg-white px-3 py-2 text-[10px] font-bold text-gray-500 shadow-sm">
//                   <ShoppingBag size={12} className="mr-1 inline" />
//                   Customer chats
//                 </span>
//                 <span className="rounded-full bg-white px-3 py-2 text-[10px] font-bold text-gray-500 shadow-sm">
//                   <Building2 size={12} className="mr-1 inline" />
//                   Store support
//                 </span>
//               </div>
//             </div>
//           ) : (
//             <>
//               {/* CHAT HEADER */}
//               <header className="flex shrink-0 items-center justify-between gap-2 border-b border-gray-200 bg-white px-3 py-3 sm:px-5">
//                 <div className="flex min-w-0 items-center gap-2.5">
//                   <button
//                     type="button"
//                     onClick={() => setMobileConversation(false)}
//                     className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 md:hidden"
//                   >
//                     <ArrowLeft size={19} />
//                   </button>

//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf4e7] text-[#63854a]">
//                     {selected.scope === "platform" ? (
//                       <Building2 size={19} />
//                     ) : (
//                       <User size={19} />
//                     )}
//                   </div>

//                   <div className="min-w-0">
//                     <h3 className="truncate text-sm font-extrabold text-gray-900">
//                       {getConversationName(selected)}
//                     </h3>

//                     <p className="mt-0.5 truncate text-[10px] text-gray-500">
//                       {selected.scope === "platform"
//                         ? "Store administrator support"
//                         : selected.customer?.email || "Guest customer"}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex shrink-0 items-center gap-2">
//                   <span
//                     className={`hidden rounded-full px-2.5 py-1.5 text-[9px] font-bold sm:inline-flex ${
//                       selected.scope === "platform"
//                         ? "bg-violet-50 text-violet-700"
//                         : "bg-blue-50 text-blue-700"
//                     }`}
//                   >
//                     {scopeLabel(selected)}
//                   </span>

//                   <select
//                     value={selected.status}
//                     onChange={(e) => updateStatus(e.target.value)}
//                     className="max-w-[105px] rounded-lg border border-gray-200 bg-white px-2 py-2 text-[10px] font-bold capitalize outline-none focus:border-[#63854a]"
//                   >
//                     <option value="open">Open</option>
//                     <option value="pending">Pending</option>
//                     <option value="resolved">Resolved</option>
//                   </select>
//                 </div>
//               </header>

//               {/* STORE INFORMATION */}
//               <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-gray-200 bg-white px-4 py-2.5 text-[10px] text-gray-500 sm:px-5">
//                 <span className="flex items-center gap-1.5">
//                   <Building2 size={12} />
//                   {selected.shopName ||
//                     selected.shop?.shopName ||
//                     selected.shop?.name ||
//                     `Store ${String(selected.shopId || "").slice(-6)}`}
//                 </span>

//                 {selected.scope === "platform" ? (
//                   <span className="flex items-center gap-1.5">
//                     <ShieldCheck size={12} />
//                     Platform support request
//                   </span>
//                 ) : (
//                   <span className="flex items-center gap-1.5">
//                     <User size={12} />
//                     {selected.customer?.isGuest
//                       ? "Guest customer"
//                       : "Registered customer"}
//                   </span>
//                 )}

//                 {selected.customer?.phone && (
//                   <span>{selected.customer.phone}</span>
//                 )}

//                 <span className="flex items-center gap-1">
//                   <Clock3 size={12} />
//                   {formatDate(selected.createdAt)}
//                 </span>
//               </div>

//               {/* MESSAGES */}
//               <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
//                 <div className="mx-auto w-fit rounded-full bg-white px-4 py-2 text-[9px] text-gray-400 shadow-sm">
//                   Conversation started
//                 </div>

//                 {historyLoading && messages.length === 0 && (
//                   <div className="flex justify-center py-8">
//                     <LoaderCircle
//                       size={22}
//                       className="animate-spin text-[#63854a]"
//                     />
//                   </div>
//                 )}

//                 {messages.map((item) => {
//                   const isSuperAdmin = item.senderType === "superadmin";

//                   const isSystem = item.senderType === "system";

//                   if (isSystem) {
//                     return (
//                       <div
//                         key={item._id}
//                         className="text-center text-[10px] text-gray-400"
//                       >
//                         {item.message}
//                       </div>
//                     );
//                   }

//                   return (
//                     <div
//                       key={item._id}
//                       className={`flex ${
//                         isSuperAdmin ? "justify-end" : "justify-start"
//                       }`}
//                     >
//                       <div className="max-w-[88%] sm:max-w-[72%]">
//                         <p
//                           className={`mb-1 text-[9px] font-bold text-gray-400 ${
//                             isSuperAdmin ? "text-right" : "text-left"
//                           }`}
//                         >
//                           {isSuperAdmin
//                             ? "You · Super Admin"
//                             : item.senderName ||
//                               (item.senderType === "admin"
//                                 ? "Store administrator"
//                                 : "Customer")}
//                         </p>

//                         <div
//                           className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${
//                             isSuperAdmin
//                               ? "rounded-br-sm bg-[#63854a] text-white"
//                               : "rounded-bl-sm border border-gray-100 bg-white text-gray-800"
//                           }`}
//                         >
//                           <p className="whitespace-pre-wrap break-words">
//                             {item.message}
//                           </p>

//                           <p
//                             className={`mt-2 flex items-center justify-end gap-1 text-[9px] ${
//                               isSuperAdmin ? "text-white/70" : "text-gray-400"
//                             }`}
//                           >
//                             {formatTime(item.createdAt)}
//                             {isSuperAdmin && <CheckCheck size={12} />}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}

//                 {typing && (
//                   <div className="w-fit rounded-xl bg-white px-4 py-3 text-xs text-gray-500 shadow-sm">
//                     Customer / store administrator is typing...
//                   </div>
//                 )}

//                 <div ref={bottomRef} />
//               </div>

//               {/* ERROR */}
//               {error && (
//                 <div className="shrink-0 border-t border-red-100 bg-red-50 px-4 py-2 text-xs text-red-600">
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

//               {/* REPLY */}
//               {selected.status === "resolved" ? (
//                 <div className="shrink-0 border-t border-gray-200 bg-white p-4 text-center text-xs text-gray-500">
//                   This conversation is resolved. Change its status to Open or
//                   Pending to continue.
//                 </div>
//               ) : (
//                 <form
//                   onSubmit={sendMessage}
//                   className="flex shrink-0 items-center gap-2 border-t border-gray-200 bg-white p-3 sm:gap-3 sm:p-4"
//                 >
//                   <input
//                     value={message}
//                     onChange={(e) => handleTyping(e.target.value)}
//                     placeholder="Write a reply..."
//                     maxLength={4000}
//                     className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#63854a] focus:bg-white"
//                   />

//                   <button
//                     type="submit"
//                     disabled={sending || !message.trim()}
//                     className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#63854a] text-white transition hover:bg-[#52743b] disabled:opacity-40"
//                   >
//                     {sending ? (
//                       <LoaderCircle size={18} className="animate-spin" />
//                     ) : (
//                       <Send size={18} />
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
// };

// export default ChatDashboard;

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
  CheckCheck,
  Clock3,
  Filter,
  Headphones,
  Inbox,
  LoaderCircle,
  MessageCircle,
  MessagesSquare,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  User,
  Wifi,
  WifiOff,
} from "lucide-react";
import { createChatSocket } from "../../../services/chatSocket";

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

const text = (value, fallback = "") =>
  typeof value === "string" && value.trim() ? value.trim() : fallback;
const idOf = (item) => String(item?._id || item?.id || item || "");
const personOf = (item) =>
  item?.scope === "platform"
    ? item?.requester || item?.customer || {}
    : item?.customer || item?.requester || {};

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
  )
    return "public";
  if (
    ["shopowner", "shop-owner", "storeowner", "store-owner", "owner"].includes(
      role,
    )
  )
    return "shopowner";
  if (["admin", "store-admin", "shop-admin"].includes(role)) return "admin";
  if (
    item?.customer?.isGuest === true ||
    item?.isGuest === true ||
    !item?.customer?.clientId
  )
    return "guest";
  return "customer";
}

const META = {
  customer: {
    label: "Customer",
    Icon: ShoppingBag,
    badge: "bg-blue-50 text-blue-700",
  },
  guest: { label: "Guest", Icon: User, badge: "bg-amber-50 text-amber-700" },
  shopowner: {
    label: "Shop owner",
    Icon: Building2,
    badge: "bg-violet-50 text-violet-700",
  },
  admin: {
    label: "Admin",
    Icon: ShieldCheck,
    badge: "bg-indigo-50 text-indigo-700",
  },
  public: {
    label: "Public",
    Icon: MessageCircle,
    badge: "bg-emerald-50 text-emerald-700",
  },
};

// const nameOf = (item) =>
//   text(
//     personOf(item)?.name,
//     item?.scope === "platform" ? "Public enquiry" : "Unknown visitor",
//   );
const nameOf = (item) =>
  item?.customer?.name?.trim() ||
  item?.requester?.name?.trim() ||
  item?.customerName?.trim() ||
  item?.name?.trim() ||
  "Unknown visitor";
const emailOf = (item) => text(personOf(item)?.email, "No email provided");
const storeOf = (item) =>
  text(
    item?.shopName ||
      item?.shop?.shopName ||
      item?.shop?.name ||
      item?.store?.name,
    item?.shopId ? `Store #${String(item.shopId).slice(-6)}` : "Platform",
  );
const clock = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};
const dateText = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString([], {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};
const unreadOf = (item) => Number(item?.unreadCount?.superadmin || 0);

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
  const messageIdsRef = useRef(new Set());

  const headers = useMemo(
    () => ({ Authorization: `Bearer ${adminToken}` }),
    [adminToken],
  );

  useEffect(() => {
    selectedIdRef.current = selected?._id || null;
  }, [selected?._id]);

  const addMessage = useCallback((incoming) => {
    if (!incoming?._id) return;
    const id = String(incoming._id);
    if (messageIdsRef.current.has(id)) return;
    messageIdsRef.current.add(id);
    setMessages((old) =>
      [...old, incoming].sort(
        (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
      ),
    );
  }, []);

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
        if (search.trim()) params.set("search", search.trim());
        if (priority !== "all") params.set("priority", priority);
        const response = await axios.get(`${ROOT}/conversations?${params}`, {
          headers,
        });
        if (requestId !== requestRef.current) return;
        if (!response.data?.success)
          throw new Error(response.data?.message || "Unable to load inbox.");
        const records = response.data.conversations || [];
        setConversations((old) =>
          nextPage > 1
            ? [
                ...new Map(
                  [...old, ...records].map((item) => [idOf(item), item]),
                ).values(),
              ]
            : records,
        );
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
        const active = selectedIdRef.current;
        const latest = records.find((item) => idOf(item) === String(active));
        if (latest)
          setSelected((old) => (old ? { ...old, ...latest } : latest));
      } catch (err) {
        if (requestId === requestRef.current)
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load inbox.",
          );
      } finally {
        if (requestId === requestRef.current && !silent) setLoading(false);
      }
    },
    [adminToken, headers, status, scope, search, priority],
  );

  useEffect(() => {
    fetchRef.current = fetchConversations;
  }, [fetchConversations]);

  useEffect(() => {
    const timer = setTimeout(
      () => fetchConversations({ nextPage: 1 }),
      search ? 300 : 0,
    );
    return () => clearTimeout(timer);
  }, [fetchConversations]);

  // A single authenticated socket for the entire dashboard. Changing filters does not reconnect it.
  useEffect(() => {
    if (!adminToken) return;
    const socket = createChatSocket();
    socketRef.current = socket;

    const join = () =>
      socket.emit("chat:superadmin-join", { token: adminToken }, (result) => {
        if (!result?.success) {
          setConnected(false);
          setError(result?.message || "Super Admin socket access denied.");
          return;
        }
        setConnected(true);
        fetchRef.current?.({ silent: true, nextPage: 1 });
        if (selectedIdRef.current) {
          socket.emit(
            "chat:superadmin-open",
            { conversationId: selectedIdRef.current },
            () => {},
          );
        }
      });
    const disconnect = () => {
      setConnected(false);
      setTyping(false);
    };
    const refresh = () => fetchRef.current?.({ silent: true, nextPage: 1 });
    const onMessage = (item) => {
      if (String(item?.conversationId) === String(selectedIdRef.current)) {
        addMessage(item);
        socket.emit(
          "chat:read",
          { conversationId: item.conversationId },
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
      const id = String(data?.conversationId || "");
      setConversations((old) =>
        old.map((item) =>
          idOf(item) === id ? { ...item, status: data.status } : item,
        ),
      );
      setSelected((old) =>
        old && idOf(old) === id ? { ...old, status: data.status } : old,
      );
    };
    const onUpdated = (data) => {
      if (data?._id || data?.conversationId) refresh();
      const id = String(data?.conversationId || data?._id || "");
      if (id === String(selectedIdRef.current))
        setSelected((old) => (old ? { ...old, ...data } : old));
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
      if (socketRef.current === socket) socketRef.current = null;
    };
  }, [adminToken, addMessage]);

  const openConversation = async (item) => {
    const id = idOf(item);
    selectedIdRef.current = id;
    setSelected(item);
    setMobileDetail(true);
    setMessages([]);
    messageIdsRef.current.clear();
    setTyping(false);
    setError("");
    setDraft("");
    socketRef.current?.emit(
      "chat:superadmin-open",
      { conversationId: id },
      () => {},
    );
    try {
      setHistoryLoading(true);
      const response = await axios.get(`${ROOT}/conversations/${id}/messages`, {
        headers,
      });
      if (String(selectedIdRef.current) !== id) return;
      if (!response.data?.success)
        throw new Error(response.data?.message || "Unable to load messages.");
      const history = response.data.messages || [];
      history.forEach(
        (item) => item?._id && messageIdsRef.current.add(String(item._id)),
      );
      setMessages(history);
      setSelected(response.data.conversation || item);
      socketRef.current?.emit("chat:read", { conversationId: id }, () => {});
      fetchRef.current?.({ silent: true, nextPage: 1 });
    } catch (err) {
      if (String(selectedIdRef.current) === id)
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load messages.",
        );
    } finally {
      setHistoryLoading(false);
    }
  };

  const sendMessage = async (event) => {
    event.preventDefault();
    const clean = draft.trim();
    if (!clean || !selected || sending || selected.status === "resolved")
      return;
    try {
      setSending(true);
      setError("");
      const response = await axios.post(
        `${ROOT}/conversations/${idOf(selected)}/messages`,
        { message: clean },
        { headers },
      );
      if (!response.data?.success || !response.data?.message)
        throw new Error(response.data?.message || "Unable to send reply.");
      addMessage(response.data.message);
      setDraft("");
      fetchRef.current?.({ silent: true, nextPage: 1 });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Unable to send reply.",
      );
    } finally {
      setSending(false);
    }
  };

  const updateStatus = async (nextStatus) => {
    if (!selected) return;
    const previous = selected.status;
    setSelected((old) => (old ? { ...old, status: nextStatus } : old));
    try {
      const response = await axios.patch(
        `${ROOT}/conversations/${idOf(selected)}/status`,
        { status: nextStatus },
        { headers },
      );
      if (!response.data?.success)
        throw new Error(response.data?.message || "Status update failed.");
      if (response.data.conversation) setSelected(response.data.conversation);
      fetchRef.current?.({ silent: true, nextPage: 1 });
    } catch (err) {
      setSelected((old) => (old ? { ...old, status: previous } : old));
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to update status.",
      );
    }
  };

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

  const filtered = useMemo(
    () =>
      conversations.filter(
        (item) => audience === "all" || audienceOf(item) === audience,
      ),
    [conversations, audience],
  );
  const counts = useMemo(() => {
    const value = Object.fromEntries(AUDIENCES.map((item) => [item.id, 0]));
    conversations.forEach((item) => {
      value.all += 1;
      const type = audienceOf(item);
      if (value[type] !== undefined) value[type] += 1;
    });
    return value;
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
  const selectedType = selected ? audienceOf(selected) : "customer";
  const selectedMeta = META[selectedType];
  const SelectedIcon = selectedMeta.Icon;
  const person = selected ? personOf(selected) : {};
  const resolved = selected?.status === "resolved";

  return (
    <div className="flex h-[calc(100dvh-112px)] min-h-[600px] flex-col overflow-hidden rounded-md border border-slate-200 bg-[#f8faf7] text-slate-800 shadow-sm">
      <style>{`
        @keyframes inbox-in { from {opacity:0;transform:translateY(5px)} to {opacity:1;transform:translateY(0)} }
        .inbox-in {animation:inbox-in .18s ease-out both}
        .inbox-scroll {scrollbar-width:thin;scrollbar-color:#dbe3d6 transparent}
        .inbox-scroll::-webkit-scrollbar {width:5px;height:5px}
        .inbox-scroll::-webkit-scrollbar-thumb {background:#dbe3d6;border-radius:8px}
        @media(prefers-reduced-motion:reduce){.inbox-in{animation:none}}
      `}</style>

      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-2 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e7] text-[#63854a]">
            <MessagesSquare size={20} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              Unified Support Center
            </h1>
            <p className="mt-0.5 text-[10px] text-slate-500">
              Super Admin · Stores, users and public enquiries
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[9px] font-bold ${connected ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}
          >
            {connected ? <Wifi size={12} /> : <WifiOff size={12} />}
            {connected ? "Live" : "Offline"}
          </span>
          <button
            type="button"
            onClick={() => fetchConversations({ nextPage: 1 })}
            className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
            title="Refresh"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </header>

      <section className="grid shrink-0 grid-cols-2 gap-2 border-b border-slate-200 bg-white px-3 py-3 sm:grid-cols-4 sm:px-5">
        {[
          [
            "Loaded chats",
            counts.all,
            MessagesSquare,
            "bg-slate-100 text-slate-700",
          ],
          ["Open", openTotal, Activity, "bg-emerald-50 text-emerald-700"],
          ["Pending", pendingTotal, Clock3, "bg-amber-50 text-amber-700"],
          [
            "Unread",
            unreadTotal,
            MessageCircle,
            "bg-violet-50 text-violet-700",
          ],
        ].map(([label, value, Icon, color]) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-xl border border-slate-100 px-3 py-2"
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}
            >
              <Icon size={15} />
            </span>
            <span>
              <span className="block text-[8px] font-bold uppercase tracking-wider text-slate-400">
                {label}
              </span>
              <strong className="mt-0.5 block text-base leading-none text-slate-900">
                {value}
              </strong>
            </span>
          </div>
        ))}
      </section>

      <div className="flex min-h-0 flex-1">
        <aside
          className={`flex w-full shrink-0 flex-col border-r border-slate-200 bg-white md:w-[315px] lg:w-[355px] ${mobileDetail ? "hidden md:flex" : "flex"}`}
        >
          <div className="shrink-0 space-y-3 border-b border-slate-100 p-3.5">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, email, store..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-[11px] outline-none focus:border-[#8da77b] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10"
              />
            </div>
            <div className="inbox-scroll flex gap-1 overflow-x-auto pb-0.5">
              {STATUSES.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setStatus(value)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-[9px] font-bold capitalize ${status === value ? "bg-[#63854a] text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
                >
                  {value}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                <Filter size={11} /> Audience
              </span>
              <select
                value={scope}
                onChange={(event) => setScope(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[9px] text-slate-600 outline-none"
              >
                <option value="all">All scopes</option>
                <option value="store">Store chats</option>
                <option value="platform">Platform chats</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {AUDIENCES.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAudience(id)}
                  className={`flex min-w-0 items-center justify-center gap-1 rounded-lg border px-1 py-2 text-[8px] font-bold transition sm:text-[9px] ${audience === id ? "border-[#b8cba9] bg-[#eff5eb] text-[#52743c]" : "border-slate-100 text-slate-500 hover:bg-slate-50"}`}
                >
                  <Icon size={11} className="shrink-0" />
                  <span className="truncate">{label}</span>
                  <span className="opacity-70">{counts[id]}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-slate-400">
                {filtered.length} loaded · {total} total
              </span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[9px] text-slate-500 outline-none"
              >
                <option value="all">All priorities</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="normal">Normal</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="inbox-scroll min-h-0 flex-1 overflow-y-auto">
            {loading && conversations.length === 0 ? (
              <div className="flex justify-center py-12">
                <LoaderCircle
                  size={22}
                  className="animate-spin text-[#63854a]"
                />
              </div>
            ) : filtered.length === 0 ? (
              <div className="px-5 py-14 text-center">
                <Inbox size={30} className="mx-auto text-slate-300" />
                <p className="mt-3 text-xs font-bold text-slate-700">
                  No matching conversations
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Try a different filter or search.
                </p>
              </div>
            ) : (
              filtered.map((item) => {
                const type = audienceOf(item);
                const badge = META[type];
                const Icon = badge.Icon;
                const active = idOf(selected) === idOf(item);
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => openConversation(item)}
                    className={`inbox-in w-full border-b border-slate-100 border-l-[3px] p-3.5 text-left transition ${active ? "border-l-[#63854a] bg-[#f2f7ee]" : "border-l-transparent hover:bg-slate-50"}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        <Icon size={16} />
                        {unreadOf(item) > 0 && (
                          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-rose-500" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[11px] font-extrabold text-slate-900">
                            {nameOf(item)}
                          </p>
                          <span className="shrink-0 text-[8px] text-slate-400">
                            {clock(item.lastMessageAt)}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[10px] text-slate-500">
                          {item.lastMessage ||
                            item.subject ||
                            "Conversation started"}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-1">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[8px] font-bold ${badge.badge}`}
                          >
                            <Icon size={9} />
                            {badge.label}
                          </span>
                          <span className="rounded-md bg-slate-100 px-1.5 py-1 text-[8px] font-semibold capitalize text-slate-500">
                            {item.status || "open"}
                          </span>
                          {item.priority && item.priority !== "normal" && (
                            <span className="rounded-md bg-rose-50 px-1.5 py-1 text-[8px] font-bold capitalize text-rose-600">
                              {item.priority}
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="truncate text-[8px] text-slate-400">
                            {storeOf(item)}
                          </span>
                          {unreadOf(item) > 0 && (
                            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#63854a] px-1 text-[8px] font-extrabold text-white">
                              {unreadOf(item)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
            {hasMore && (
              <button
                type="button"
                disabled={loading}
                onClick={() => fetchConversations({ nextPage: page + 1 })}
                className="w-full px-3 py-3 text-[10px] font-bold text-[#63854a] disabled:opacity-50"
              >
                {loading ? "Loading..." : "Load more conversations"}
              </button>
            )}
          </div>
        </aside>

        <main
          className={`min-w-0 flex-1 flex-col bg-[#f6f8f5] ${mobileDetail ? "flex" : "hidden md:flex"}`}
        >
          {!selected ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf1e4] text-[#63854a]">
                <MessagesSquare size={28} />
              </div>
              <h2 className="mt-4 text-sm font-extrabold text-slate-900">
                Unified support inbox
              </h2>
              <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-slate-500">
                Select a conversation to review its history, identify the sender
                type and respond in real time.
              </p>
            </div>
          ) : (
            <>
              <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileDetail(false)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
                    aria-label="Back"
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${selectedMeta.badge}`}
                  >
                    <SelectedIcon size={17} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-xs font-extrabold text-slate-900">
                      {nameOf(selected)}
                    </h2>
                    <p className="truncate text-[9px] text-slate-500">
                      {emailOf(selected)} · {storeOf(selected)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    className={`hidden rounded-lg px-2 py-1.5 text-[8px] font-bold sm:inline-flex ${selectedMeta.badge}`}
                  >
                    {selectedMeta.label}
                  </span>
                  <select
                    value={selected.status || "open"}
                    onChange={(event) => updateStatus(event.target.value)}
                    className="max-w-[100px] rounded-lg border border-slate-200 bg-white px-2 py-2 text-[9px] font-bold capitalize outline-none focus:border-[#63854a]"
                  >
                    <option value="open">Open</option>
                    <option value="pending">Pending</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </header>
              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-slate-200 bg-white px-4 py-2.5 text-[9px] text-slate-500 sm:px-5">
                <span className="flex items-center gap-1">
                  <Building2 size={11} />
                  {storeOf(selected)}
                </span>
                <span className="flex items-center gap-1">
                  <User size={11} />
                  {person?.isGuest ? "Guest visitor" : selectedMeta.label}
                </span>
                {person?.phone && <span>{person.phone}</span>}
                <span className="flex items-center gap-1">
                  <Clock3 size={11} />
                  Started {dateText(selected.createdAt)}
                </span>
                {selected.category && (
                  <span className="capitalize">Topic: {selected.category}</span>
                )}
              </div>
              <div className="inbox-scroll min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-5 sm:py-5">
                <div className="mx-auto w-fit rounded-full border border-slate-100 bg-white px-3 py-1.5 text-[8px] text-slate-400 shadow-sm">
                  Conversation started · {dateText(selected.createdAt)}
                </div>
                {historyLoading && messages.length === 0 && (
                  <div className="flex justify-center py-8">
                    <LoaderCircle
                      size={20}
                      className="animate-spin text-[#63854a]"
                    />
                  </div>
                )}
                {messages.map((item) => {
                  const mine = item.senderType === "superadmin";
                  const system = item.senderType === "system";
                  const bot = item.senderType === "bot";
                  if (system)
                    return (
                      <p
                        key={item._id}
                        className="text-center text-[9px] text-slate-400"
                      >
                        {item.message}
                      </p>
                    );
                  return (
                    <div
                      key={item._id}
                      className={`inbox-in flex ${mine ? "justify-end" : "justify-start"}`}
                    >
                      <div className="max-w-[88%] sm:max-w-[72%]">
                        <p
                          className={`mb-1 flex items-center gap-1 text-[8px] font-bold text-slate-400 ${mine ? "justify-end" : ""}`}
                        >
                          {mine ? (
                            "You · Super Admin"
                          ) : bot ? (
                            <>
                              <Bot size={10} /> Automated assistant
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
                          className={`rounded-2xl px-3.5 py-2.5 text-[11px] leading-relaxed shadow-sm ${mine ? "rounded-br-sm bg-[#63854a] text-white" : bot ? "rounded-bl-sm border border-violet-100 bg-white text-slate-800" : "rounded-bl-sm border border-slate-100 bg-white text-slate-800"}`}
                        >
                          <p className="whitespace-pre-wrap break-words">
                            {item.message}
                          </p>
                          <p
                            className={`mt-1.5 flex items-center justify-end gap-1 text-[8px] ${mine ? "text-white/65" : "text-slate-400"}`}
                          >
                            {clock(item.createdAt)}
                            {mine && <CheckCheck size={10} />}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {typing && (
                  <div className="w-fit rounded-xl border border-slate-100 bg-white px-3 py-2 text-[9px] text-slate-500">
                    Typing...
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
              {error && (
                <div className="shrink-0 border-t border-rose-100 bg-rose-50 px-4 py-2 text-[10px] text-rose-600">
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
              {resolved ? (
                <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4 text-center text-[10px] text-slate-500">
                  This conversation is resolved. Change its status to Open to
                  reply.
                </div>
              ) : (
                <form
                  onSubmit={sendMessage}
                  className="flex shrink-0 items-end gap-2 border-t border-slate-200 bg-white p-3 sm:p-4"
                >
                  <textarea
                    value={draft}
                    onChange={(event) => handleDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        sendMessage(event);
                      }
                    }}
                    rows={1}
                    maxLength={4000}
                    placeholder="Write a reply... (Enter to send)"
                    className="max-h-28 min-h-[42px] min-w-0 flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-[11px] outline-none transition focus:border-[#8da77b] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10"
                  />
                  <button
                    type="submit"
                    disabled={sending || !draft.trim()}
                    className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#63854a] text-white shadow-sm transition hover:bg-[#52743b] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Send reply"
                  >
                    {sending ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                  </button>
                </form>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
