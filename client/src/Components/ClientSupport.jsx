import { useEffect, useState, useRef, useContext } from "react";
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
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import botAnime from "../assets/Lottie_Animation/chatbot.json";
import logo from "../assets/logo/shop4ufav.png";
import EmojiPicker from "emoji-picker-react";

export default function ClientSupport({ user }) {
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

  const chatEndRef = useRef(null);
  const socketRef = useRef(null);
  const typingTimerRef = useRef(null);
  const lastTypingEmitRef = useRef(0);
  const fileInputRef = useRef(null);
  const containerRef = useRef(null);

  // Scroll behavior with "user pinned" detection
  const scrollToBottom = (force = false) => {
    if (!containerRef.current) return;
    const { scrollHeight, scrollTop, clientHeight } = containerRef.current;
    const atBottom = scrollHeight - scrollTop <= clientHeight + 100;
    if (force || atBottom) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Socket setup
  useEffect(() => {
    if (!user?.id) return;

    const socket = io(backendUrl, {
      transports: ["websocket"],
      withCredentials: true,
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      socket.emit("join", { room: `user:${user.id}` });
    });

    socket.on("support:message", (msg) => {
      if (msg.userId === user.id) {
        setMessages((prev) => [...prev, msg]);
        setIsTyping(false);
      }
    });

    socket.on("support:typing", (payload) => {
      if (payload?.userId !== user.id) return;
      setIsTyping(true);
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = window.setTimeout(
        () => setIsTyping(false),
        2000
      );
    });

    return () => {
      socket.disconnect();
      window.clearTimeout(typingTimerRef.current);
    };
  }, [backendUrl, user?.id]);

  // Fetch history
  const fetchUserMsg = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${backendUrl}/api/chat/history/${user.id}`,
        {
          withCredentials: true,
        }
      );
      setMessages(data?.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!user?.id) return;
    fetchUserMsg();
  }, [backendUrl, user?.id]);

  useEffect(() => scrollToBottom(), [messages, isTyping]);

  // Typing event
  const emitTyping = () => {
    const now = Date.now();
    if (!socketRef.current) return;
    if (now - lastTypingEmitRef.current > 800) {
      socketRef.current.emit("client:typing", {
        userId: user.id,
        room: `user:${user.id}`,
      });
      lastTypingEmitRef.current = now;
    }
  };

  // Emoji picker
  const onEmojiClick = (emojiObject) => {
    setInput((prev) => prev + emojiObject.emoji);
  };

  // Input handler
  const onChangeInput = (e) => {
    setInput(e.target.value);
    emitTyping();
  };

  // Send message
  const handleSend = async (file = null) => {
    if ((!input.trim() && !file) || !user?.id) return;

    setErrorUpload(null);

    const optimistic = {
      tempId: Date.now(),
      userId: user.id,
      username: user?.username,
      sender: "client",
      message: input,
      image: file ? URL.createObjectURL(file) : null,
      createdAt: new Date().toISOString(),
      _local: true,
    };

    setMessages((p) => [...p, optimistic]);
    setInput("");

    try {
      setUploading(!!file);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append("userId", user.id);
      formData.append("sender", "client");
      formData.append("username", user?.username);
      if (input.trim()) formData.append("message", input.trim());
      if (file) formData.append("image", file);

      const { data } = await axios.post(
        `${backendUrl}/api/chat/send`,
        formData,
        {
          withCredentials: true,
          onUploadProgress: (e) => {
            if (file) {
              setUploadProgress(Math.round((e.loaded * 100) / e.total));
            }
          },
        }
      );

      const saved = data?.data || optimistic;

      setMessages((prev) => {
        const idx = prev.findIndex((m) => m.tempId === optimistic.tempId);
        if (idx === -1) return prev;
        const clone = [...prev];
        clone[idx] = saved;
        return clone;
      });

      socketRef.current?.emit("client:message", {
        ...saved,
        room: `user:${user.id}`,
      });

      fetchUserMsg();
    } catch (e) {
      console.error("Send failed", e);
      setErrorUpload("Failed to send. Try again?");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    handleSend(file);
  };

  // Format time
  const formatTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Image gallery navigation
  const allImages = messages.filter((m) => m.image).map((m) => m.image);
  const currentIndex = allImages.indexOf(previewImage);
  const prevImage = () => {
    if (currentIndex > 0) setPreviewImage(allImages[currentIndex - 1]);
  };
  const nextImage = () => {
    if (currentIndex < allImages.length - 1)
      setPreviewImage(allImages[currentIndex + 1]);
  };

  return (
    <div className="w-full h-[90vh] flex items-center justify-center bg-gray-100">
      <div className="relative flex flex-col w-full max-w-md h-[90vh] bg-white/90 backdrop-blur rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
        {/* Header */}
        <div className="relative p-4">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500" />
          <div className="relative z-10 flex items-center gap-1 text-white">
            <img src={logo} alt="Logo" className="w-12 h-12 rounded-full" />
            <div className="flex-1">
              <h2 className="font-semibold leading-tight">Live Support</h2>
              <p className="text-xs text-white/80">
                Typically replies in a few minutes
              </p>
            </div>
            <span className="text-[10px] bg-white/30 px-2 py-0.5 rounded-full">
              Online
            </span>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-50 to-white p-4"
        >
          {loading && (
            <p className="text-center text-gray-500">Loading messages...</p>
          )}

          {!loading && messages.length === 0 && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Lottie
                  animationData={botAnime}
                  loop
                  className="w-20 h-20 mx-auto mb-3"
                />
                <p>Say Hi to start the conversation!</p>
              </div>
            </div>
          )}

          {!loading &&
            messages.map((msg, i) => {
              const mine = msg.sender === "client";
              return (
                <motion.div
                  key={msg._id || `${msg.sender}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`mb-3 flex ${
                    mine ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex items-start gap-1 max-w-[90%] ${
                      mine ? "flex-row-reverse" : ""
                    }`}
                  >
                    {!mine && (
                      <Lottie
                        animationData={botAnime}
                        loop
                        className="w-8 h-8 shrink-0"
                      />
                    )}
                    <div
                      className={[
                        "px-4 py-2 rounded-md shadow text-sm leading-snug break-words relative",
                        mine
                          ? "bg-emerald-500 text-white rounded-br-none"
                          : "bg-white border border-emerald-100 text-gray-900 rounded-bl-none",
                      ].join(" ")}
                    >
                      {msg.message && (
                        <p className="flex justify-between place-items-center gap-2 min-w-[250px]">
                          {msg.message}{" "}
                          <small>{formatTime(msg.createdAt)}</small>
                        </p>
                      )}
                      {msg.image && (
                        <>
                          <img
                            src={msg.image}
                            alt="sent"
                            className="mb-2 rounded-lg max-w-[180px] border cursor-pointer"
                            onClick={() => setPreviewImage(msg.image)}
                          />
                          <p className="text-[10px] opacity-100 absolute bottom-0 right-2">
                            {formatTime(msg.createdAt)}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

          {isTyping && (
            <div className="flex items-center gap-2 mb-2 text-gray-500">
              <Lottie animationData={botAnime} loop className="w-7 h-7" />
              <motion.div
                className="flex gap-1"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
              </motion.div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-emerald-100 relative">
          {showEmoji && (
            <div
              className="absolute bottom-14 left-3 z-20 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <EmojiPicker onEmojiClick={onEmojiClick} />
            </div>
          )}

          <div
            className="relative flex items-center gap-2 bg-slate-50 border border-emerald-100 rounded-full px-3 py-2 shadow-sm"
            onClick={() => setShowEmoji(false)}
          >
            <button
              className="p-1 rounded-full hover:bg-white/70 transition"
              onClick={() => fileInputRef.current.click()}
            >
              <ImageIcon size={18} />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept="image/*"
              onChange={handleFileChange}
            />

            <button
              className="p-1 rounded-full hover:bg-white/70 transition"
              onClick={(e) => {
                e.stopPropagation();
                setShowEmoji((s) => !s);
              }}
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
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSend()}
              className="ml-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-2 shadow"
              aria-label="Send"
            >
              <Send size={18} />
            </motion.button>
          </div>

          {/* Uploading feedback */}
          {uploading && (
            <div className="mt-2 text-xs text-gray-600 flex items-center gap-2">
              Uploading… {uploadProgress}%
            </div>
          )}
          {errorUpload && (
            <div className="mt-2 text-xs text-red-500 flex items-center gap-2">
              {errorUpload}
              <button
                onClick={() => handleSend()}
                className="flex items-center gap-1 text-emerald-600 hover:underline"
              >
                <RotateCcw size={14} /> Retry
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
            {/* Navigation */}
            {currentIndex > 0 && (
              <button
                onClick={prevImage}
                className="absolute left-4 text-white bg-black/50 p-2 rounded-full"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            {currentIndex < allImages.length - 1 && (
              <button
                onClick={nextImage}
                className="absolute right-4 text-white bg-black/50 p-2 rounded-full"
              >
                <ChevronRight size={24} />
              </button>
            )}
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full"
            >
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
