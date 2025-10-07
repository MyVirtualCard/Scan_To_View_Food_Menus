// import { useEffect, useState, useRef, useContext } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import { AppContext } from "../../Context/Global_Context";
// import {
//   Send,
//   Image as ImageIcon,
//   Smile,
//   X,
//   RotateCcw,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import Lottie from "lottie-react";
// import botAnime from "../assets/Lottie_Animation/chatbot.json";
// import logo from "../assets/logo/shop4ufav.png";
// import EmojiPicker from "emoji-picker-react";

// export default function ClientSupport({ user }) {
//   const { backendUrl } = useContext(AppContext);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);
//   const [showEmoji, setShowEmoji] = useState(false);
//   const [previewImage, setPreviewImage] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [errorUpload, setErrorUpload] = useState(null);

//   const chatEndRef = useRef(null);
//   const socketRef = useRef(null);
//   const typingTimerRef = useRef(null);
//   const lastTypingEmitRef = useRef(0);
//   const fileInputRef = useRef(null);
//   const containerRef = useRef(null);

//   // Scroll behavior with "user pinned" detection
//   const scrollToBottom = (force = false) => {
//     if (!containerRef.current) return;
//     const { scrollHeight, scrollTop, clientHeight } = containerRef.current;
//     const atBottom = scrollHeight - scrollTop <= clientHeight + 100;
//     if (force || atBottom) {
//       chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   // Socket setup
//   useEffect(() => {
//     if (!user?.id) return;

//     const socket = io(backendUrl, {
//       transports: ["websocket"],
//       withCredentials: true,
//     });
//     socketRef.current = socket;

//     socket.on("connect", () => {
//       socket.emit("join", { room: `user:${user.id}` });
//     });

//     socket.on("support:message", (msg) => {
//       if (msg.userId === user.id) {
//         setMessages((prev) => [...prev, msg]);
//         setIsTyping(false);
//       }
//     });

//     socket.on("support:typing", (payload) => {
//       if (payload?.userId !== user.id) return;
//       setIsTyping(true);
//       window.clearTimeout(typingTimerRef.current);
//       typingTimerRef.current = window.setTimeout(
//         () => setIsTyping(false),
//         2000
//       );
//     });

//     return () => {
//       socket.disconnect();
//       window.clearTimeout(typingTimerRef.current);
//     };
//   }, [backendUrl, user?.id]);

//   // Fetch history
//   const fetchUserMsg = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get(
//         `${backendUrl}/api/chat/history/${user.id}`,
//         {
//           withCredentials: true,
//         }
//       );
//       setMessages(data?.data || []);
//     } catch (e) {
//       console.error(e);
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => {
//     if (!user?.id) return;
//     fetchUserMsg();
//   }, [backendUrl, user?.id]);

//   useEffect(() => scrollToBottom(), [messages, isTyping]);

//   // Typing event
//   const emitTyping = () => {
//     const now = Date.now();
//     if (!socketRef.current) return;
//     if (now - lastTypingEmitRef.current > 800) {
//       socketRef.current.emit("client:typing", {
//         userId: user.id,
//         room: `user:${user.id}`,
//       });
//       lastTypingEmitRef.current = now;
//     }
//   };

//   // Emoji picker
//   const onEmojiClick = (emojiObject) => {
//     setInput((prev) => prev + emojiObject.emoji);
//   };

//   // Input handler
//   const onChangeInput = (e) => {
//     setInput(e.target.value);
//     emitTyping();
//   };

//   // Send message
//   const handleSend = async (file = null) => {
//     if ((!input.trim() && !file) || !user?.id) return;

//     setErrorUpload(null);

//     const optimistic = {
//       tempId: Date.now(),
//       userId: user.id,
//       username: user?.username,
//       sender: "client",
//       message: input,
//       image: file ? URL.createObjectURL(file) : null,
//       createdAt: new Date().toISOString(),
//       _local: true,
//     };

//     setMessages((p) => [...p, optimistic]);
//     setInput("");

//     try {
//       setUploading(!!file);
//       setUploadProgress(0);

//       const formData = new FormData();
//       formData.append("userId", user.id);
//       formData.append("sender", "client");
//       formData.append("username", user?.username);
//       if (input.trim()) formData.append("message", input.trim());
//       if (file) formData.append("image", file);

//       const { data } = await axios.post(
//         `${backendUrl}/api/chat/send`,
//         formData,
//         {
//           withCredentials: true,
//           onUploadProgress: (e) => {
//             if (file) {
//               setUploadProgress(Math.round((e.loaded * 100) / e.total));
//             }
//           },
//         }
//       );

//       const saved = data?.data || optimistic;

//       setMessages((prev) => {
//         const idx = prev.findIndex((m) => m.tempId === optimistic.tempId);
//         if (idx === -1) return prev;
//         const clone = [...prev];
//         clone[idx] = saved;
//         return clone;
//       });

//       socketRef.current?.emit("client:message", {
//         ...saved,
//         room: `user:${user.id}`,
//       });

//       fetchUserMsg();
//     } catch (e) {
//       console.error("Send failed", e);
//       setErrorUpload("Failed to send. Try again?");
//     } finally {
//       setUploading(false);
//       setUploadProgress(0);
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     handleSend(file);
//   };

//   // Format time
//   const formatTime = (dateStr) => {
//     const d = new Date(dateStr);
//     return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//   };

//   // Image gallery navigation
//   const allImages = messages.filter((m) => m.image).map((m) => m.image);
//   const currentIndex = allImages.indexOf(previewImage);
//   const prevImage = () => {
//     if (currentIndex > 0) setPreviewImage(allImages[currentIndex - 1]);
//   };
//   const nextImage = () => {
//     if (currentIndex < allImages.length - 1)
//       setPreviewImage(allImages[currentIndex + 1]);
//   };

//   return (
//     <div className="w-full sm:w-[100%] h-[90vh] flex items-center justify-center bg-gray-100">
//       <div className="relative flex flex-col w-full max-w-md h-[90vh] bg-white/90 backdrop-blur sm:rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
//         {/* Header */}
//         <div className="relative p-4">
//           <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500" />
//           <div className="relative z-10 flex items-center gap-1 text-white">
//             <img src={logo} alt="Logo" className="w-12 h-12 rounded-full" />
//             <div className="flex-1">
//               <h2 className="font-semibold leading-tight">Live Support</h2>
//               <p className="text-xs text-white/80">
//                 Typically replies in a few minutes
//               </p>
//             </div>
//             <span className="text-[10px] bg-white/30 px-2 py-0.5 rounded-full">
//               Online
//             </span>
//           </div>
//         </div>

//         {/* Messages */}
//         <div
//           ref={containerRef}
//           className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-50 to-white p-4"
//         >
//           {loading && (
//             <p className="text-center text-gray-500">Loading messages...</p>
//           )}

//           {!loading && messages.length === 0 && (
//             <div className="h-full flex items-center justify-center">
//               <div className="text-center text-gray-500">
//                 <Lottie
//                   animationData={botAnime}
//                   loop
//                   className="w-20 h-20 mx-auto mb-3"
//                 />
//                 <p>Say Hi to start the conversation!</p>
//               </div>
//             </div>
//           )}

//          {!loading &&
//   messages.map((msg, i) => {
//     const mine = msg.sender === "client";
//     return (
//       <motion.div
//         key={msg._id || `${msg.sender}-${i}`}
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.2 }}
//         className={`mb-3 flex ${mine ? "justify-end" : "justify-start"}`}
//       >
//         <div
//           className={`flex items-end gap-2 max-w-[80%] ${
//             mine ? "flex-row-reverse" : ""
//           }`}
//         >
//           {/* Bot Avatar */}
//           {!mine && (
//             <Lottie
//               animationData={botAnime}
//               loop
//               className="w-8 h-8 shrink-0"
//             />
//           )}

//           {/* Message Bubble */}
//           <div
//             className={`relative px-4 py-2 rounded-2xl shadow-md break-words ${
//               mine
//                 ? "bg-emerald-500 text-white rounded-tr-none"
//                 : "bg-white border border-emerald-200 text-gray-900 rounded-tl-none"
//             }`}
//             style={{ wordBreak: "break-word" }}
//           >
//             {/* Text Message */}
//             {msg.message && (
//               <p className="text-sm leading-snug">
//                 {msg.message}
//               </p>
//             )}

//             {/* Image Message */}
//             {msg.image && (
//               <img
//                 src={msg.image}
//                 alt="sent"
//                 className="mt-2 w-full max-w-xs rounded-lg border object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
//                 onClick={() => setPreviewImage(msg.image)}
//               />
//             )}

//             {/* Timestamp */}
//             <span className="absolute text-[10px] opacity-50 bottom-1 right-3">
//               {formatTime(msg.createdAt)}
//             </span>
//           </div>
//         </div>
//       </motion.div>
//     );
//   })}


//           {isTyping && (
//             <div className="flex items-center gap-2 mb-2 text-gray-500">
//               <Lottie animationData={botAnime} loop className="w-7 h-7" />
//               <motion.div
//                 className="flex gap-1"
//                 initial={{ opacity: 0.4 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ repeat: Infinity, duration: 1 }}
//               >
//                 <span className="w-2 h-2 bg-emerald-400 rounded-full" />
//                 <span className="w-2 h-2 bg-emerald-400 rounded-full" />
//                 <span className="w-2 h-2 bg-emerald-400 rounded-full" />
//               </motion.div>
//             </div>
//           )}

//           <div ref={chatEndRef} />
//         </div>

//         {/* Input */}
//         <div className="p-3 bg-white border-t border-emerald-100 relative">
//           {showEmoji && (
//             <div
//               className="absolute bottom-14 left-3 z-20 shadow-lg"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <EmojiPicker onEmojiClick={onEmojiClick} />
//             </div>
//           )}

//           <div
//             className="relative flex items-center gap-2 bg-slate-50 border border-emerald-100 rounded-full px-3 py-2 shadow-sm"
//             onClick={() => setShowEmoji(false)}
//           >
//             <button
//               className="p-1 rounded-full hover:bg-white/70 transition"
//               onClick={() => fileInputRef.current.click()}
//             >
//               <ImageIcon size={18} />
//             </button>
//             <input
//               type="file"
//               ref={fileInputRef}
//               hidden
//               accept="image/*"
//               onChange={handleFileChange}
//             />

//             <button
//               className="p-1 rounded-full hover:bg-white/70 transition"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setShowEmoji((s) => !s);
//               }}
//             >
//               <Smile size={18} />
//             </button>

//             <motion.input
//               type="text"
//               value={input}
//               onChange={onChangeInput}
//               onKeyDown={(e) => e.key === "Enter" && handleSend()}
//               placeholder="Type your message…"
//               whileFocus={{ scale: 1.01 }}
//               transition={{ duration: 0.15 }}
//               className="flex-1 bg-transparent outline-none text-sm px-1"
//             />

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => handleSend()}
//               className="ml-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-2 shadow"
//               aria-label="Send"
//             >
//               <Send size={18} />
//             </motion.button>
//           </div>

//           {/* Uploading feedback */}
//           {uploading && (
//             <div className="mt-2 text-xs text-gray-600 flex items-center gap-2">
//               Uploading… {uploadProgress}%
//             </div>
//           )}
//           {errorUpload && (
//             <div className="mt-2 text-xs text-red-500 flex items-center gap-2">
//               {errorUpload}
//               <button
//                 onClick={() => handleSend()}
//                 className="flex items-center gap-1 text-emerald-600 hover:underline"
//               >
//                 <RotateCcw size={14} /> Retry
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Full Image Preview */}
//       <AnimatePresence>
//         {previewImage && (
//           <motion.div
//             key="preview"
//             className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.img
//               src={previewImage}
//               alt="preview"
//               className="max-h-full max-w-full object-contain"
//               initial={{ scale: 0.9 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.9 }}
//             />
//             {/* Navigation */}
//             {currentIndex > 0 && (
//               <button
//                 onClick={prevImage}
//                 className="absolute left-4 text-white bg-black/50 p-2 rounded-full"
//               >
//                 <ChevronLeft size={24} />
//               </button>
//             )}
//             {currentIndex < allImages.length - 1 && (
//               <button
//                 onClick={nextImage}
//                 className="absolute right-4 text-white bg-black/50 p-2 rounded-full"
//               >
//                 <ChevronRight size={24} />
//               </button>
//             )}
//             <button
//               onClick={() => setPreviewImage(null)}
//               className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full"
//             >
//               <X size={24} />
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }


// LiveChat.jsx
import React, { useEffect, useState, useRef, useContext, useCallback } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { AppContext } from "../../Context/Global_Context";
import {
  Send,
  Image as ImageIcon,
  Smile,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import botAnime from "../assets/Lottie_Animation/chatbot.json";
import logo from "../assets/logo/shop4ufav.png";
import EmojiPicker from "emoji-picker-react";

/**
 * Usage:
 * <LiveChat user={user} />
 *
 * Backend assumptions (adapt if needed):
 * - GET  /api/chat/history/:userId -> { data: [...] }
 * - POST /api/chat/send (form-data) -> { data: savedMessage }
 * - Socket events:
 *    - server -> "support:message"  (payload is message object)
 *    - server -> "support:typing"   (payload { userId })
 *    - client -> "client:typing"    (send when user types)
 *    - client -> "client:message"   (when message saved, optional)
 */

const MAX_FILE_SIZE = 6 * 1024 * 1024; // 6 MB

const messageVariants = {
  hidden: { opacity: 0, y: 8 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="w-2 h-2 rounded-full animate-bounce" />
      <span className="w-2 h-2 rounded-full animate-bounce200" />
      <span className="w-2 h-2 rounded-full animate-bounce400" />
      <style jsx>{`
        .animate-bounce { animation: typing 0.9s infinite; background: #10b981; }
        .animate-bounce200 { animation: typing 0.9s .15s infinite; background: #10b981; }
        .animate-bounce400 { animation: typing 0.9s .3s infinite; background: #10b981; }
        @keyframes typing {
          0% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(-5px); opacity: 1; }
          100% { transform: translateY(0); opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}

export default function LiveChat({ user }) {
  const { backendUrl } = useContext(AppContext);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorUpload, setErrorUpload] = useState(null);

  const socketRef = useRef(null);
  const containerRef = useRef(null);
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const typingTimerRef = useRef(null);
  const lastTypingEmitRef = useRef(0);
  const reconnectAttemptsRef = useRef(0);
  const pinnedRef = useRef(false);

  // Scroll: detect if user scrolled up (pinned)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      pinnedRef.current = scrollHeight - scrollTop > clientHeight + 100;
    };
    el.addEventListener("scroll", handler);
    return () => el.removeEventListener("scroll", handler);
  }, []);

  const scrollToBottom = useCallback((force = false) => {
    if (!containerRef.current) return;
    const { scrollHeight, scrollTop, clientHeight } = containerRef.current;
    const atBottom = scrollHeight - scrollTop <= clientHeight + 100;
    if (force || atBottom) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Socket with reconnect/backoff
  useEffect(() => {
    if (!user?.id) return;
    let mounted = true;

    const connect = () => {
      const socket = io(backendUrl, {
        transports: ["websocket"],
        withCredentials: true,
        reconnection: false,
      });

      socketRef.current = socket;

      socket.on("connect", () => {
        reconnectAttemptsRef.current = 0;
        socket.emit("join", { room: `user:${user.id}` });
      });

      socket.on("support:message", (msg) => {
        if (!mounted) return;
        if (msg.userId !== user.id) return;
        // reconcile optimistic message by tempId or append if new
        setMessages((prev) => {
          const idx = prev.findIndex((m) => m.tempId === msg.tempId || m._id === msg._id);
          if (idx !== -1) {
            const clone = [...prev];
            clone[idx] = { ...msg, status: "sent" };
            return clone;
          }
          return [...prev, { ...msg, status: "sent" }];
        });
        setIsTyping(false);
      });

      socket.on("support:typing", (payload) => {
        if (!mounted) return;
        if (payload?.userId !== user.id) return;
        setIsTyping(true);
        window.clearTimeout(typingTimerRef.current);
        typingTimerRef.current = window.setTimeout(() => setIsTyping(false), 2000);
      });

      socket.on("disconnect", () => {
        // try reconnect with exponential backoff
        reconnectAttemptsRef.current += 1;
        const delay = Math.min(30000, 500 * 2 ** reconnectAttemptsRef.current);
        setTimeout(() => {
          if (!mounted) return;
          connect();
        }, delay);
      });

      socket.io.on("error", () => {
        socket.disconnect();
      });
    };

    connect();

    return () => {
      mounted = false;
      if (socketRef.current) socketRef.current.disconnect();
      window.clearTimeout(typingTimerRef.current);
    };
  }, [backendUrl, user?.id]);

  // Fetch history
  const fetchUserMsg = useCallback(async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/chat/history/${user.id}`, { withCredentials: true });
      // normalize: add status 'sent'
      const normalized = (data?.data || []).map((m) => ({ ...m, status: "sent" }));
      setMessages(normalized);
      // scroll after a slight delay so dom has rendered
      setTimeout(() => scrollToBottom(true), 50);
    } catch (e) {
      console.error("Failed to load chat history", e);
    } finally {
      setLoading(false);
    }
  }, [backendUrl, user?.id, scrollToBottom]);

  useEffect(() => {
    fetchUserMsg();
  }, [fetchUserMsg]);

  useEffect(() => {
    if (!pinnedRef.current) scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  // Typing emit (throttled)
  const emitTyping = () => {
    const now = Date.now();
    if (!socketRef.current || !user?.id) return;
    if (now - lastTypingEmitRef.current > 800) {
      socketRef.current.emit("client:typing", { userId: user.id, room: `user:${user.id}` });
      lastTypingEmitRef.current = now;
    }
  };

  const onEmojiClick = (emojiObject) => setInput((p) => p + emojiObject.emoji);

  const onChangeInput = (e) => {
    setInput(e.target.value);
    emitTyping();
  };

  // Utility: add optimistic message
  const pushOptimisticMessage = (payload) => {
    const optimistic = {
      tempId: `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      userId: user.id,
      username: user?.username,
      sender: "client",
      message: payload.message || "",
      image: payload.image ? URL.createObjectURL(payload.image) : null,
      createdAt: new Date().toISOString(),
      _local: true,
      status: "pending",
    };
    setMessages((p) => [...p, optimistic]);
    return optimistic;
  };

  // Send message (text or file)
  const sendMessageToServer = async ({ message = "", file = null, optimistic }) => {
    try {
      setErrorUpload(null);
      setUploading(!!file);
      setUploadProgress(0);

      const fd = new FormData();
      fd.append("userId", user.id);
      fd.append("sender", "client");
      fd.append("username", user?.username);
      if (message.trim()) fd.append("message", message.trim());
      if (file) fd.append("image", file);

      const { data } = await axios.post(`${backendUrl}/api/chat/send`, fd, {
        withCredentials: true,
        onUploadProgress: (e) => {
          if (file && e.total) setUploadProgress(Math.round((e.loaded * 100) / e.total));
        },
      });

      const saved = { ...(data?.data || {}), status: "sent" };

      // replace optimistic message if tempId matches
      setMessages((prev) => {
        const idx = prev.findIndex((m) => m.tempId === optimistic?.tempId);
        if (idx !== -1) {
          const clone = [...prev];
          clone[idx] = saved;
          return clone;
        }
        return [...prev, saved];
      });

      // notify server via socket (if needed)
      socketRef.current?.emit("client:message", { ...saved, room: `user:${user.id}` });

    } catch (err) {
      console.error("Send failed", err);
      setErrorUpload("Send failed. Tap retry.");
      // mark optimistic as failed
      setMessages((prev) => prev.map((m) => (m.tempId === optimistic?.tempId ? { ...m, status: "failed" } : m)));
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSend = async (file = null) => {
    if ((!input.trim() && !file) || !user?.id) return;
    if (file && file.size > MAX_FILE_SIZE) {
      setErrorUpload("File too large. Max 6MB.");
      return;
    }
    const text = input;
    setInput("");
    const optimistic = pushOptimisticMessage({ message: text, image: file });
    await sendMessageToServer({ message: text, file, optimistic });
  };

  const handleRetry = async (msg) => {
    if (!msg || !msg.tempId) return;
    // if original had image, we cannot recreate blob URL, prompt user to reattach; for simplicity we retry text only if message exists
    const file = null;
    const message = msg.message || "";
    // mark pending
    setMessages((prev) => prev.map((m) => (m.tempId === msg.tempId ? { ...m, status: "pending" } : m)));
    await sendMessageToServer({ message, file, optimistic: msg });
  };

  // Handle file input change + drag & drop + paste
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleSend(file);
    e.target.value = "";
  };

  useEffect(() => {
    const el = document;
    const onPaste = (ev) => {
      if (!ev.clipboardData) return;
      const items = Array.from(ev.clipboardData.items);
      const fileItem = items.find((it) => it.type.startsWith("image/"));
      if (fileItem) {
        const blob = fileItem.getAsFile();
        if (blob) handleSend(blob);
      }
    };
    const onDrop = (ev) => {
      ev.preventDefault();
      const file = ev.dataTransfer.files?.[0];
      if (file) handleSend(file);
    };
    const onDragOver = (ev) => ev.preventDefault();

    el.addEventListener("paste", onPaste);
    window.addEventListener("drop", onDrop);
    window.addEventListener("dragover", onDragOver);

    return () => {
      el.removeEventListener("paste", onPaste);
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("dragover", onDragOver);
    };
  }, []);

  // keyboard navigation for preview
  useEffect(() => {
    if (!previewImage) return;
    const onKey = (e) => {
      const allImages = messages.filter((m) => m.image).map((m) => m.image);
      const idx = allImages.indexOf(previewImage);
      if (e.key === "ArrowLeft" && idx > 0) setPreviewImage(allImages[idx - 1]);
      if (e.key === "ArrowRight" && idx < allImages.length - 1) setPreviewImage(allImages[idx + 1]);
      if (e.key === "Escape") setPreviewImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewImage, messages]);

  // format time smarter
  const formatTime = (d) => {
    try {
      const date = new Date(d);
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  };

  // image gallery helpers
  const allImages = messages.filter((m) => m.image).map((m) => m.image);
  const currentIndex = previewImage ? allImages.indexOf(previewImage) : -1;
  const prevImage = () => { if (currentIndex > 0) setPreviewImage(allImages[currentIndex - 1]); };
  const nextImage = () => { if (currentIndex < allImages.length - 1) setPreviewImage(allImages[currentIndex + 1]); };

  return (
    <div className="w-full sm:w-[100%] h-[90vh] flex items-center justify-center bg-gray-100">
      <div className="relative flex flex-col w-full max-w-md h-[90vh] bg-white/95 sm:rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
        {/* Header */}
        <div className="relative p-4">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500" />
          <div className="relative z-10 flex items-center gap-3 text-white">
            <img src={logo} alt="Logo" className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <h2 className="font-semibold leading-tight">Live Support</h2>
              <p className="text-xs text-white/90">Typically replies in a few minutes</p>
            </div>
            <span className="text-[10px] bg-white/30 px-2 py-0.5 rounded-full">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-50 to-white p-4"
          role="log"
          aria-live="polite"
        >
          {loading && <p className="text-center text-gray-500">Loading messages...</p>}

          {!loading && messages.length === 0 && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Lottie animationData={botAnime} loop className="w-20 h-20 mx-auto mb-3" />
                <p>Say Hi to start the conversation!</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => {
                const mine = msg.sender === "client";
                return (
                  <motion.div
                    key={msg._id || msg.tempId || `${msg.sender}-${i}`}
                    variants={messageVariants}
                    initial="hidden"
                    animate="enter"
                    exit="exit"
                    transition={{ duration: 0.18 }}
                    className={`flex ${mine ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`flex items-end gap-2 max-w-[86%] ${mine ? "flex-row-reverse" : ""}`}>
                      {/* Avatar for other */}
                      {!mine && (
                        <Lottie animationData={botAnime} loop className="w-8 h-8 shrink-0" />
                      )}

                      <div className={`${mine ? "bg-emerald-500 text-white" : "bg-white border border-emerald-100 text-gray-900"} relative px-4 py-2 rounded-lg shadow break-words`}>
                        {msg.message && <p className="text-sm leading-snug whitespace-pre-wrap">{msg.message}</p>}

                        {msg.image && (
                          <img
                            src={msg.image}
                            alt="sent"
                            className="mt-2 w-full max-w-xs rounded-lg border object-cover cursor-pointer hover:scale-101 transition-transform duration-200"
                            onClick={() => setPreviewImage(msg.image)}
                          />
                        )}

                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] opacity-60">{formatTime(msg.createdAt)}</span>
                          {msg._local || msg.status === "pending" ? (
                            <span className="text-[10px] opacity-60 flex items-center gap-1">
                              <Loader2 className="animate-spin w-3 h-3" />
                              <span>Sending</span>
                            </span>
                          ) : msg.status === "failed" ? (
                            <button
                              onClick={() => handleRetry(msg)}
                              className="text-[10px] text-red-500 flex items-center gap-1"
                              aria-label="Retry message"
                            >
                              <RotateCcw size={12} /> Retry
                            </button>
                          ) : (
                            <span className="text-[10px] opacity-60">Sent</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {isTyping && (
              <div className="flex items-center gap-2 mb-2 text-gray-500">
                <Lottie animationData={botAnime} loop className="w-7 h-7" />
                <TypingDots />
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-emerald-100 relative">
          {showEmoji && (
            <div className="absolute bottom-14 left-3 z-20 shadow-lg" onClick={(e) => e.stopPropagation()}>
              <EmojiPicker onEmojiClick={onEmojiClick} />
            </div>
          )}

          <div className="relative flex items-center gap-2 bg-slate-50 border border-emerald-100 rounded-full px-3 py-2 shadow-sm">
            <button
              className="p-1 rounded-full hover:bg-white/70 transition"
              onClick={() => fileInputRef.current.click()}
              aria-label="Attach image"
            >
              <ImageIcon size={18} />
            </button>
            <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleFileChange} />

            <button
              className="p-1 rounded-full hover:bg-white/70 transition"
              onClick={(e) => { e.stopPropagation(); setShowEmoji((s) => !s); }}
              aria-label="Emoji"
            >
              <Smile size={18} />
            </button>

            <motion.input
              type="text"
              value={input}
              onChange={onChangeInput}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message…"
              whileFocus={{ scale: 1.01 }}
              transition={{ duration: 0.15 }}
              className="flex-1 bg-transparent outline-none text-sm px-1"
              aria-label="Message input"
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSend()}
              className="ml-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-2 shadow flex items-center justify-center"
              aria-label="Send"
            >
              {uploading ? <Loader2 className="animate-spin w-4 h-4" /> : <Send size={18} />}
            </motion.button>
          </div>

          {/* Upload & error */}
          {uploading && (
            <div className="mt-2 text-xs text-gray-600 flex items-center gap-2">
              <div className="w-full bg-emerald-100 rounded-full overflow-hidden h-2">
                <div style={{ width: `${uploadProgress}%` }} className="h-2 bg-emerald-500 transition-all" />
              </div>
              <span className="min-w-[42px] text-right">{uploadProgress}%</span>
            </div>
          )}
          {errorUpload && (
            <div className="mt-2 text-xs text-red-500 flex items-center gap-2">
              <span>{errorUpload}</span>
              <button onClick={() => setErrorUpload(null)} className="ml-2 text-emerald-600 hover:underline flex items-center gap-1">
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Full Image Preview */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            key="preview"
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={previewImage}
              alt="preview"
              className="max-h-full max-w-full object-contain"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
            {currentIndex > 0 && (
              <button onClick={prevImage} className="absolute left-4 text-white bg-black/50 p-2 rounded-full" aria-label="Previous image">
                <ChevronLeft size={24} />
              </button>
            )}
            {currentIndex < allImages.length - 1 && (
              <button onClick={nextImage} className="absolute right-4 text-white bg-black/50 p-2 rounded-full" aria-label="Next image">
                <ChevronRight size={24} />
              </button>
            )}
            <button onClick={() => setPreviewImage(null)} className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full" aria-label="Close preview">
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
