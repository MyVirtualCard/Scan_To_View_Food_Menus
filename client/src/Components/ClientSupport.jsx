
// LiveChatVirtualized.jsx
// import React, { useEffect, useState, useRef, useCallback, useContext } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import { AppContext } from "../../Context/Global_Context";
// import { Send, Image as ImageIcon, Smile, X, Loader2 } from "lucide-react";
// import { Virtuoso } from "react-virtuoso";
// import EmojiPicker from "emoji-picker-react";
// import Lottie from "lottie-react";

// import botAnime from "../assets/Lottie_Animation/chatbot.json";
// import logo from "../assets/logo/shop4ufav.png";

// const MAX_FILE_SIZE = 6 * 1024 * 1024;

// const TypingDots = React.memo(() => (
//   <div className="flex items-center gap-1">
//     {[0, 1, 2].map((i) => (
//       <span key={i} className={`dot delay-${i}`} />
//     ))}
//     <style jsx>{`
//       .dot { width:6px; height:6px; border-radius:50%; background:#10b981; animation:bounce 0.9s infinite; }
//       .delay-1 { animation-delay:0.15s; } .delay-2 { animation-delay:0.3s; }
//       @keyframes bounce { 0%,100% { transform:translateY(0); opacity:0.6; } 50% { transform:translateY(-4px); opacity:1; } }
//     `}</style>
//   </div>
// ));

// export default function LiveChat({ user }) {
//   const { backendUrl } = useContext(AppContext);

//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);
//   const [showEmoji, setShowEmoji] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [errorUpload, setErrorUpload] = useState(null);
//   const [previewImage, setPreviewImage] = useState(null);

//   const socketRef = useRef(null);
//   const fileInputRef = useRef(null);
//   const lastTypingEmitRef = useRef(0);
//   const typingTimerRef = useRef(null);
//   const reconnectTimerRef = useRef(null);

//   // Socket connection
//   useEffect(() => {
//     if (!user?.id) return;
//     let mounted = true;

//     const connectSocket = () => {
//       const socket = io(backendUrl, { transports: ["websocket"], withCredentials: true, reconnection: false });
//       socketRef.current = socket;

//       socket.on("connect", () => {
//         clearTimeout(reconnectTimerRef.current);
//         socket.emit("join", { room: `user:${user.id}` });
//       });

//       socket.on("support:message", (msg) => {
//         if (!mounted || msg.userId !== user.id) return;
//         setMessages((prev) => {
//           const idx = prev.findIndex((m) => m.tempId === msg.tempId || m._id === msg._id);
//           if (idx !== -1) {
//             const clone = [...prev];
//             clone[idx] = { ...msg, status: "sent" };
//             return clone;
//           }
//           return [...prev, { ...msg, status: "sent" }];
//         });
//         setIsTyping(false);
//       });

//       socket.on("support:typing", (payload) => {
//         if (!mounted || payload?.userId !== user.id) return;
//         setIsTyping(true);
//         clearTimeout(typingTimerRef.current);
//         typingTimerRef.current = setTimeout(() => setIsTyping(false), 2000);
//       });

//       socket.on("disconnect", () => {
//         if (!mounted) return;
//         reconnectTimerRef.current = setTimeout(connectSocket, 3000);
//       });
//     };

//     connectSocket();
//     return () => {
//       mounted = false;
//       socketRef.current?.disconnect();
//       clearTimeout(reconnectTimerRef.current);
//       clearTimeout(typingTimerRef.current);
//     };
//   }, [backendUrl, user?.id]);

//   // Fetch chat history
//   useEffect(() => {
//     if (!user?.id) return;
//     setLoading(true);
//     axios.get(`${backendUrl}/api/chat/history/${user.id}`, { withCredentials: true })
//       .then(({ data }) => {
//         const normalized = (data?.data || []).map((m) => ({ ...m, status: "sent" }));
//         setMessages(normalized);
//       })
//       .catch(console.error)
//       .finally(() => setLoading(false));
//   }, [backendUrl, user?.id]);

//   const emitTyping = useCallback(() => {
//     const now = Date.now();
//     if (socketRef.current && user?.id && now - lastTypingEmitRef.current > 800) {
//       socketRef.current.emit("client:typing", { userId: user.id, room: `user:${user.id}` });
//       lastTypingEmitRef.current = now;
//     }
//   }, [user?.id]);

//   const handleInputChange = (e) => { setInput(e.target.value); emitTyping(); };
//   const handleEmoji = (emoji) => setInput((prev) => prev + emoji.emoji);

//   const pushOptimistic = (text, file) => {
//     const msg = { tempId: `tmp_${Date.now()}`, userId: user.id, username: user.username, sender: "client", message: text, image: file ? URL.createObjectURL(file) : null, createdAt: new Date().toISOString(), status: "pending" };
//     setMessages((prev) => [...prev, msg]);
//     return msg;
//   };

//   const sendMessage = async (text, file, optimistic) => {
//     setErrorUpload(null);
//     setUploading(!!file);
//     try {
//       const form = new FormData();
//       form.append("userId", user.id);
//       form.append("sender", "client");
//       form.append("username", user.username);
//       if (text) form.append("message", text);
//       if (file) form.append("image", file);

//       const { data } = await axios.post(`${backendUrl}/api/chat/send`, form, {
//         withCredentials: true,
//         onUploadProgress: (e) => file && setUploadProgress(Math.round((e.loaded * 100) / e.total)),
//       });

//       const saved = { ...(data?.data || {}), status: "sent" };
//       setMessages((prev) => prev.map((m) => (m.tempId === optimistic.tempId ? saved : m)));
//       socketRef.current?.emit("client:message", { ...saved, room: `user:${user.id}` });
//     } catch (err) {
//       console.error("Send failed:", err);
//       setErrorUpload("Send failed. Retry?");
//       setMessages((prev) => prev.map((m) => (m.tempId === optimistic.tempId ? { ...m, status: "failed" } : m)));
//     } finally { setUploading(false); setUploadProgress(0); }
//   };

//   const handleSend = async (file = null) => {
//     if ((!input.trim() && !file) || !user?.id) return;
//     if (file && file.size > MAX_FILE_SIZE) return setErrorUpload("File too large (max 6MB)");
//     const text = input.trim();
//     setInput("");
//     const optimistic = pushOptimistic(text, file);
//     await sendMessage(text, file, optimistic);
//   };

//   const handleRetry = (msg) => { setMessages((prev) => prev.map((m) => (m.tempId === msg.tempId ? { ...m, status: "pending" } : m))); sendMessage(msg.message, null, msg); };

//   // File/paste/drop
//   useEffect(() => {
//     const onPaste = (e) => { const item = [...e.clipboardData.items].find(i => i.type.startsWith("image/")); if (item) handleSend(item.getAsFile()); };
//     const onDrop = (e) => { e.preventDefault(); const file = e.dataTransfer.files?.[0]; if (file) handleSend(file); };
//     const onDragOver = (e) => e.preventDefault();
//     document.addEventListener("paste", onPaste);
//     window.addEventListener("drop", onDrop);
//     window.addEventListener("dragover", onDragOver);
//     return () => { document.removeEventListener("paste", onPaste); window.removeEventListener("drop", onDrop); window.removeEventListener("dragover", onDragOver); };
//   }, []);

//   const formatTime = (d) => new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

//   return (
//     <div className="w-full sm:w-[100%] h-[90vh] flex justify-center items-center bg-gray-100">
//       <div className="relative flex flex-col w-full max-w-md h-[90vh] bg-white sm:rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
//         {/* Header */}
//         <div className="p-4 bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 text-white flex items-center gap-3">
//           <img src={logo} alt="Logo" className="w-12 h-12 rounded-full object-cover" />
//           <div className="flex-1">
//             <h2 className="font-semibold">Live Support</h2>
//             <p className="text-xs text-white/80">Typically replies in a few minutes</p>
//           </div>
//           <span className="text-[10px] bg-white/30 px-2 py-0.5 rounded-full">Online</span>
//         </div>

//         {/* Virtualized Messages */}
//         <div className="flex-1 bg-gradient-to-b from-slate-50 to-white p-4">
//           {loading && <p className="text-center text-gray-500">Loading messages...</p>}
//           {!loading && messages.length === 0 && (
//             <div className="h-full flex flex-col items-center justify-center text-gray-500">
//               <Lottie animationData={botAnime} loop className="w-20 h-20 mb-3" />
//               <p>Say Hi to start the conversation!</p>
//             </div>
//           )}

//           <Virtuoso
//             data={messages}
//             itemContent={(index, msg) => {
//               const mine = msg.sender === "client";
//               return (
//                 <div className={`flex ${mine ? "justify-end" : "justify-start"} mb-2`}>
//                   <div className={`flex items-end gap-2 max-w-[85%] ${mine ? "flex-row-reverse" : ""}`}>
//                     {!mine && <Lottie animationData={botAnime} loop className="w-8 h-8 shrink-0" />}
//                     <div className={`rounded-lg shadow px-4 py-2 ${mine ? "bg-emerald-500 text-white" : "bg-white border border-emerald-100"}`}>
//                       {msg.message && <p className="text-sm whitespace-pre-wrap">{msg.message}</p>}
//                       {msg.image && <img src={msg.image} onClick={() => setPreviewImage(msg.image)} className="mt-2 w-full max-w-xs rounded-lg border object-cover cursor-pointer hover:scale-101 transition-transform" />}
//                       <div className="flex items-center gap-2 mt-1 text-[10px] opacity-70">
//                         <span>{formatTime(msg.createdAt)}</span>
//                         {msg.status === "pending" && <Loader2 className="w-3 h-3 animate-spin" />}
//                         {msg.status === "failed" && <button onClick={() => handleRetry(msg)} className="text-red-500 flex items-center gap-1">Retry</button>}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }}
//             followOutput
//             style={{ height: "100%" }}
//           />

//           {isTyping && <div className="flex items-center gap-2 mt-2 text-gray-500"><Lottie animationData={botAnime} loop className="w-7 h-7" /><TypingDots /></div>}
//         </div>

//         {/* Input */}
//         <div className="p-3 bg-white border-t border-emerald-100 relative">
//           {showEmoji && <div className="absolute bottom-14 left-3 z-20 shadow-lg" onClick={(e) => e.stopPropagation()}><EmojiPicker onEmojiClick={handleEmoji} /></div>}
//           <div className="flex items-center gap-2 bg-slate-50 border border-emerald-100 rounded-full px-3 py-2 shadow-sm">
//             <button onClick={() => fileInputRef.current.click()} className="p-1 rounded-full hover:bg-white/70"><ImageIcon size={18} /></button>
//             <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSend(f); e.target.value = ""; }} />
//             <button onClick={() => setShowEmoji((s) => !s)} className="p-1 rounded-full hover:bg-white/70"><Smile size={18} /></button>
//             <input value={input} onChange={handleInputChange} onKeyDown={(e) => e.key === "Enter" && handleSend()} placeholder="Type your message..." className="flex-1 bg-transparent outline-none text-sm px-1" />
//             <button onClick={() => handleSend()} className="ml-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-2 shadow">{uploading ? <Loader2 className="animate-spin w-4 h-4" /> : <Send size={18} />}</button>
//           </div>

//           {uploading && <div className="mt-2 text-xs text-gray-600 flex items-center gap-2"><div className="w-full bg-emerald-100 rounded-full overflow-hidden h-2"><div style={{ width: `${uploadProgress}%` }} className="h-2 bg-emerald-500 transition-all" /></div><span>{uploadProgress}%</span></div>}
//           {errorUpload && <div className="mt-2 text-xs text-red-500 flex items-center gap-2"><span>{errorUpload}</span><button onClick={() => setErrorUpload(null)} className="text-gray-400 hover:text-gray-700"><X size={12} /></button></div>}
//         </div>

//         {/* Image Preview */}
//         {previewImage && <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center">
//           <button onClick={() => setPreviewImage(null)} className="absolute top-6 right-6 text-white"><X size={28} /></button>
//           <img src={previewImage} alt="Preview" className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg" />
//         </div>}
//       </div>
//     </div>
//   );
// }


// LiveChatVirtualized.jsx
import React, { useEffect, useState, useRef, useCallback, useContext, memo } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { AppContext } from "../../Context/Global_Context";
import { Send, Image as ImageIcon, Smile, X, Loader2 } from "lucide-react";
import { Virtuoso } from "react-virtuoso";
import EmojiPicker from "emoji-picker-react";
import Lottie from "lottie-react";

import botAnime from "../assets/Lottie_Animation/chatbot.json";
import logo from "../assets/logo/shop4ufav.png";

const MAX_FILE_SIZE = 6 * 1024 * 1024;

// Memoized typing dots
const TypingDots = memo(() => (
  <div className="flex items-center gap-1">
    {[0, 1, 2].map((i) => (
      <span key={i} className={`dot delay-${i}`} />
    ))}
    <style jsx>{`
      .dot { width:6px; height:6px; border-radius:50%; background:#10b981; animation:bounce 0.9s infinite; }
      .delay-1 { animation-delay:0.15s; } .delay-2 { animation-delay:0.3s; }
      @keyframes bounce { 0%,100% { transform:translateY(0); opacity:0.6; } 50% { transform:translateY(-4px); opacity:1; } }
    `}</style>
  </div>
));

// Memoized bot avatar (single Lottie instance)
const BotAvatar = memo(() => <Lottie animationData={botAnime} loop className="w-8 h-8 shrink-0" />);

export default function LiveChat({ user }) {
  const { backendUrl } = useContext(AppContext);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorUpload, setErrorUpload] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const socketRef = useRef(null);
  const fileInputRef = useRef(null);
  const lastTypingEmitRef = useRef(0);
  const typingTimerRef = useRef(null);
  const reconnectTimerRef = useRef(null);
  const mountedRef = useRef(true);

  // ------------------- Socket connection -------------------
  useEffect(() => {
    if (!user?.id) return;
    mountedRef.current = true;

    const connectSocket = () => {
      const socket = io(backendUrl, { transports: ["websocket"], withCredentials: true, reconnection: false });
      socketRef.current = socket;

      socket.on("connect", () => {
        clearTimeout(reconnectTimerRef.current);
        socket.emit("join", { room: `user:${user.id}` });
      });

      socket.on("support:message", (msg) => {
        if (!mountedRef.current || msg.userId !== user.id) return;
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
        if (!mountedRef.current || payload?.userId !== user.id) return;
        setIsTyping(true);
        clearTimeout(typingTimerRef.current);
        typingTimerRef.current = setTimeout(() => setIsTyping(false), 2000);
      });

      socket.on("disconnect", () => {
        if (!mountedRef.current) return;
        reconnectTimerRef.current = setTimeout(connectSocket, 3000);
      });
    };

    connectSocket();

    return () => {
      mountedRef.current = false;
      socketRef.current?.off("support:message");
      socketRef.current?.off("support:typing");
      socketRef.current?.disconnect();
      clearTimeout(reconnectTimerRef.current);
      clearTimeout(typingTimerRef.current);
    };
  }, [backendUrl, user?.id]);

  // ------------------- Fetch chat history -------------------
  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    axios.get(`${backendUrl}/api/chat/history/${user.id}`, { withCredentials: true })
      .then(({ data }) => {
        const normalized = (data?.data || []).map((m) => ({ ...m, status: "sent" }));
        setMessages(normalized);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [backendUrl, user?.id]);

  // ------------------- Typing -------------------
  const emitTyping = useCallback(() => {
    const now = Date.now();
    if (socketRef.current && user?.id && now - lastTypingEmitRef.current > 800) {
      socketRef.current.emit("client:typing", { userId: user.id, room: `user:${user.id}` });
      lastTypingEmitRef.current = now;
    }
  }, [user?.id]);

  const handleInputChange = (e) => { setInput(e.target.value); emitTyping(); };
  const handleEmoji = (emoji) => setInput((prev) => prev + emoji.emoji);

  // ------------------- Send Message -------------------
  const pushOptimistic = (text, file) => {
    const msg = {
      tempId: `tmp_${Date.now()}`,
      userId: user.id,
      username: user.username,
      sender: "client",
      message: text,
      image: file ? URL.createObjectURL(file) : null,
      createdAt: new Date().toISOString(),
      status: "pending"
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  };

  const sendMessage = async (text, file, optimistic) => {
    setErrorUpload(null);
    setUploading(!!file);
    try {
      const form = new FormData();
      form.append("userId", user.id);
      form.append("sender", "client");
      form.append("username", user.username);
      if (text) form.append("message", text);
      if (file) form.append("image", file);

      const { data } = await axios.post(`${backendUrl}/api/chat/send`, form, {
        withCredentials: true,
        onUploadProgress: (e) => file && setUploadProgress(Math.round((e.loaded * 100) / e.total)),
      });

      const saved = { ...(data?.data || {}), status: "sent" };
      setMessages((prev) => prev.map((m) => (m.tempId === optimistic.tempId ? saved : m)));
      socketRef.current?.emit("client:message", { ...saved, room: `user:${user.id}` });
    } catch (err) {
      console.error("Send failed:", err);
      setErrorUpload("Send failed. Retry?");
      setMessages((prev) => prev.map((m) => (m.tempId === optimistic.tempId ? { ...m, status: "failed" } : m)));
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSend = async (file = null) => {
    if ((!input.trim() && !file) || !user?.id) return;
    if (file && file.size > MAX_FILE_SIZE) return setErrorUpload("File too large (max 6MB)");
    const text = input.trim();
    setInput("");
    const optimistic = pushOptimistic(text, file);
    await sendMessage(text, file, optimistic);
  };

  const handleRetry = (msg) => {
    setMessages((prev) => prev.map((m) => (m.tempId === msg.tempId ? { ...m, status: "pending" } : m)));
    sendMessage(msg.message, null, msg);
  };

  // ------------------- File/Paste/Drop -------------------
  useEffect(() => {
    const onPaste = (e) => {
      const item = [...e.clipboardData.items].find(i => i.type.startsWith("image/"));
      if (item) handleSend(item.getAsFile());
    };
    const onDrop = (e) => { e.preventDefault(); const file = e.dataTransfer.files?.[0]; if (file) handleSend(file); };
    const onDragOver = (e) => e.preventDefault();
    document.addEventListener("paste", onPaste);
    window.addEventListener("drop", onDrop);
    window.addEventListener("dragover", onDragOver);
    return () => {
      document.removeEventListener("paste", onPaste);
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("dragover", onDragOver);
    };
  }, []);

  const formatTime = (d) => new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="w-full sm:w-[100%] h-[90vh] flex justify-center items-center bg-gray-100">
      <div className="relative flex flex-col w-full max-w-md h-[100%] bg-white sm:rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 text-white flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-12 h-12 rounded-full object-cover" />
          <div className="flex-1">
            <h2 className="font-semibold">Live Support</h2>
            <p className="text-xs text-white/80">Typically replies in a few minutes</p>
          </div>
          <span className="text-[10px] bg-white/30 px-2 py-0.5 rounded-full">Online</span>
        </div>

        {/* Virtualized Messages */}
        <div className="flex-1 bg-gradient-to-b from-slate-50 to-white p-4">
          {loading && <p className="text-center text-gray-500">Loading messages...</p>}
          {!loading && messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-500">
              <Lottie animationData={botAnime} loop className="w-20 h-20 mb-3" />
              <p>Say Hi to start the conversation!</p>
            </div>
          )}

          <Virtuoso
            data={messages}
            itemContent={(index, msg) => {
              const mine = msg.sender === "client";
              return (
                <div className={`flex ${mine ? "justify-end" : "justify-start"} mb-2`}>
                  <div className={`flex items-end gap-2 max-w-[85%] ${mine ? "flex-row-reverse" : ""}`}>
                    {!mine && <img src={logo} alt="bot" className="w-8 h-8 rounded-full shrink-0" />}
                    <div className={`rounded-lg shadow px-4 py-2 ${mine ? "bg-emerald-500 text-white" : "bg-white border border-emerald-100"}`}>
                      {msg.message && <p className="text-sm whitespace-pre-wrap">{msg.message}</p>}
                      {msg.image && <img src={msg.image} onClick={() => setPreviewImage(msg.image)} className="mt-2 w-full max-w-xs rounded-lg border object-cover cursor-pointer hover:scale-101 transition-transform" />}
                      <div className="flex items-center gap-2 mt-1 text-[10px] opacity-70">
                        <span>{formatTime(msg.createdAt)}</span>
                        {msg.status === "pending" && <Loader2 className="w-3 h-3 animate-spin" />}
                        {msg.status === "failed" && <button onClick={() => handleRetry(msg)} className="text-red-500 flex items-center gap-1">Retry</button>}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
            followOutput="smooth"
            style={{ height: "100%" }}
          />

          {isTyping && (
            <div className="flex items-center gap-2 mt-2 text-gray-500">
              <BotAvatar />
              <TypingDots />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-emerald-100 absolute bottom-0 w-full">
          {showEmoji && (
            <div className="absolute bottom-14 left-3 z-20 shadow-lg" onClick={(e) => e.stopPropagation()}>
              <EmojiPicker onEmojiClick={handleEmoji} />
            </div>
          )}
          <div className="flex items-center gap-2 bg-slate-50 border border-emerald-100 rounded-full px-3 py-2 shadow-sm">
            <button onClick={() => fileInputRef.current.click()} className="p-1 rounded-full hover:bg-white/70"><ImageIcon size={18} /></button>
            <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSend(f); e.target.value = ""; }} />
            <button onClick={() => setShowEmoji((s) => !s)} className="p-1 rounded-full hover:bg-white/70"><Smile size={18} /></button>
            <input value={input} onChange={handleInputChange} onKeyDown={(e) => e.key === "Enter" && handleSend()} placeholder="Type your message..." className="flex-1 bg-transparent outline-none text-sm px-1" />
            <button onClick={() => handleSend()} className="ml-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-2 shadow">{uploading ? <Loader2 className="animate-spin w-4 h-4" /> : <Send size={18} />}</button>
          </div>

          {uploading && (
            <div className="mt-2 text-xs text-gray-600 flex items-center gap-2">
              <div className="w-full bg-emerald-100 rounded-full overflow-hidden h-2">
                <div style={{ width: `${uploadProgress}%` }} className="h-2 bg-emerald-500 transition-all" />
              </div>
              <span>{uploadProgress}%</span>
            </div>
          )}

          {errorUpload && (
            <div className="mt-2 text-xs text-red-500 flex items-center gap-2">
              <span>{errorUpload}</span>
              <button onClick={() => setErrorUpload(null)} className="text-gray-400 hover:text-gray-700"><X size={12} /></button>
            </div>
          )}
        </div>

        {/* Image Preview */}
        {previewImage && (
          <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center">
            <button onClick={() => setPreviewImage(null)} className="absolute top-6 right-6 text-white"><X size={28} /></button>
            <img src={previewImage} alt="Preview" className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg" />
          </div>
        )}
      </div>
    </div>
  );
}
