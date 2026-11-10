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
} from "lucide-react";
import { createChatSocket } from "../../services/chatSocket";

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

const normalizeMessage = (item) => ({
  ...item,
  _id: String(item?._id || item?.id || ""),
});

export default function GuestChatWidget({
  shopId,
  shopName = "Customer Care",
}) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [step, setStep] = useState("welcome");
  const [category, setCategory] = useState("support");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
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
  const messageIdsRef = useRef(new Set());
  const storageKey = `store-guest-chat:${shopId}`;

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
    const item = normalizeMessage(incoming);
    if (!item._id || messageIdsRef.current.has(item._id)) return false;
    messageIdsRef.current.add(item._id);
    setMessages((old) =>
      [...old, item].sort(
        (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
      ),
    );
    return true;
  }, []);

  // Restore only this browser's guest session. No customer login is required.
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
        setForm(
          data.form || {
            name: data.conversation.customer?.name || "",
            email: "",
            phone: "",
          },
        );
        setStep("chat");
      }
    } catch {
      sessionStorage.removeItem(storageKey);
    }
  }, [shopId, storageKey]);

  // Fetch message history and merge with messages that arrive over the socket.
  useEffect(() => {
    if (!conversation?._id || !customerToken || !shopId) return;
    let cancelled = false;

    (async () => {
      setHistoryLoading(true);
      try {
        const res = await axios.get(
          `${API}/api/chat/${shopId}/${conversation._id}/messages`,
          { headers: authHeaders },
        );
        if (cancelled || !res.data?.success) return;

        const history = (res.data.messages || []).map(normalizeMessage);
        history.forEach(
          (item) => item._id && messageIdsRef.current.add(item._id),
        );
        setMessages((old) => {
          const map = new Map();
          [...history, ...old].forEach((item) => {
            if (item?._id) map.set(String(item._id), item);
          });
          return [...map.values()].sort(
            (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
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

  // Realtime guest connection.
  useEffect(() => {
    if (!conversation?._id || !customerToken || !shopId) return;
    const socket = createChatSocket();
    socketRef.current = socket;

    const join = () => {
      socket.emit(
        "chat:customer-join",
        { conversationId: conversation._id, shopId, customerToken },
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
    };

    const onMessage = (incoming) => {
      if (String(incoming?.conversationId) !== String(conversation._id)) return;
      const inserted = addMessage(incoming);
      if (inserted && incoming.senderType !== "customer") {
        if (!openRef.current) setUnread((count) => count + 1);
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
      if (String(data?.conversationId) === String(conversation._id)) {
        setConversation((old) => (old ? { ...old, status: data.status } : old));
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
  }, [conversation?._id, customerToken, shopId, addMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing, scrollToBottom]);

  useEffect(() => {
    if (!open || minimized || step !== "chat") return;
    const id = setTimeout(() => inputRef.current?.focus(), 120);
    return () => clearTimeout(id);
  }, [open, minimized, step]);

  const startChat = async (event) => {
    event.preventDefault();
    if (!shopId || !form.name.trim() || starting) return;

    setStarting(true);
    setError("");
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        category,
        subject:
          category === "sales" ? "Product / Sales enquiry" : "Customer support",
        isGuest: true,
      };

      const res = await axios.post(`${API}/api/chat/${shopId}/start`, payload);
      if (
        !res.data?.success ||
        !res.data?.conversation?._id ||
        !res.data?.customerToken
      ) {
        throw new Error(
          res.data?.message || "The chat session could not be created.",
        );
      }

      const nextConversation = res.data.conversation;
      const nextToken = res.data.customerToken;
      setConversation(nextConversation);
      setCustomerToken(nextToken);
      setMessages([]);
      messageIdsRef.current.clear();
      setUnread(0);
      setShowQuickActions(true);
      setStep("chat");

      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          conversation: nextConversation,
          customerToken: nextToken,
          form,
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
      if (!res.data?.success || !res.data?.message) {
        throw new Error(res.data?.message || "Message could not be sent.");
      }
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
    typingTimer.current = setTimeout(() => {
      socketRef.current?.emit("chat:typing", {
        conversationId: conversation._id,
        isTyping: false,
      });
    }, 1200);
  };

  const endChat = async () => {
    if (!conversation?._id || conversation.status === "resolved") return;
    if (!window.confirm("End this conversation?")) return;

    try {
      await axios.patch(
        `${API}/api/chat/${shopId}/${conversation._id}/close`,
        {},
        { headers: authHeaders },
      );
      const updated = { ...conversation, status: "resolved" };
      setConversation(updated);
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({ conversation: updated, customerToken, form }),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to close this conversation.",
      );
    }
  };

  const startNewChat = () => {
    setConversation(null);
    setCustomerToken("");
    setMessages([]);
    messageIdsRef.current.clear();
    setMessage("");
    setUnread(0);
    setError("");
    setShowQuickActions(true);
    setForm({ name: "", email: "", phone: "" });
    setStep("welcome");
    sessionStorage.removeItem(storageKey);
  };

  const openChat = () => {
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

  if (!shopId) return null;

  return (
    <>
      <style>{`
        @keyframes guest-chat-enter { from { opacity:0; transform:translateY(16px) scale(.975) } to { opacity:1; transform:translateY(0) scale(1) } }
        @keyframes guest-chat-msg { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }
        @keyframes guest-chat-dot { 0%,60%,100% { transform:translateY(0);opacity:.4 } 30% { transform:translateY(-4px);opacity:1 } }
        @keyframes guest-chat-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(99,133,74,.25) } 50% { box-shadow:0 0 0 9px rgba(99,133,74,0) } }
        .guest-chat-enter { animation:guest-chat-enter .24s cubic-bezier(.2,.8,.2,1) both }
        .guest-chat-msg { animation:guest-chat-msg .2s ease-out both }
        .guest-chat-dot { animation:guest-chat-dot 1s ease-in-out infinite }
        .guest-chat-dot:nth-child(2) { animation-delay:.14s }
        .guest-chat-dot:nth-child(3) { animation-delay:.28s }
        .guest-chat-pulse { animation:guest-chat-pulse 2.2s infinite }
        @media(prefers-reduced-motion:reduce){.guest-chat-enter,.guest-chat-msg,.guest-chat-dot,.guest-chat-pulse{animation:none!important;transition:none!important}}
      `}</style>

      {!open && (
        <button
          type="button"
          onClick={openChat}
          aria-label="Open guest support chat"
          className="guest-chat-pulse fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#63854a] text-white shadow-[0_12px_35px_rgba(35,75,31,.32)] transition hover:-translate-y-1 hover:bg-[#52743b] active:scale-95 sm:bottom-6 sm:right-6"
        >
          <MessageCircle size={25} />
          <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      )}

      {open && (
        <section
          aria-label="Guest customer support chat"
          className={`guest-chat-enter fixed z-[1000] flex flex-col overflow-hidden border border-gray-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,.24)] ${
            minimized
              ? "bottom-3 right-3 h-[66px] w-[calc(100%-24px)] rounded-2xl sm:bottom-6 sm:right-6 sm:w-[390px]"
              : "inset-0 h-[100dvh] w-full rounded-none sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(700px,calc(100dvh-48px))] sm:w-[400px] sm:rounded-[26px]"
          }`}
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
                  {shopName || "Customer Care"}
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-white/65">
                  {connected ? (
                    <Wifi size={11} className="text-emerald-300" />
                  ) : (
                    <WifiOff size={11} />
                  )}
                  {connected
                    ? "Live connection"
                    : conversation
                      ? "Reconnecting..."
                      : "Guest support"}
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
                  <div className="relative overflow-hidden bg-[#17251b] px-5 pb-8 pt-5 text-white">
                    <div className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full border-[26px] border-white/[.045]" />
                    <div className="relative">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[9px] font-extrabold tracking-[.16em] text-[#c7e2ad]">
                        <Sparkles size={11} /> VISITOR SUPPORT
                      </span>
                      <h2 className="mt-4 max-w-[290px] text-[27px] font-black leading-[1.08]">
                        Welcome!
                        <span className="block text-[#b9d99a]">
                          How can we help you?
                        </span>
                      </h2>
                      <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-white/65">
                        You don't need an account. Tell us what you need and our
                        team will help.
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
                          className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
                          Email address{" "}
                          <span className="font-normal text-gray-400">
                            (optional)
                          </span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, email: e.target.value }))
                          }
                          placeholder="you@example.com"
                          autoComplete="email"
                          maxLength={150}
                          className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[10px] font-bold text-gray-700">
                          Phone number{" "}
                          <span className="font-normal text-gray-400">
                            (optional)
                          </span>
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, phone: e.target.value }))
                          }
                          placeholder="Enter phone number"
                          autoComplete="tel"
                          maxLength={20}
                          className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-xs outline-none focus:border-[#63854a] focus:ring-2 focus:ring-[#63854a]/10"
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
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#63854a] py-3.5 text-xs font-extrabold text-white shadow-lg shadow-[#63854a]/15 transition hover:bg-[#52743b] disabled:opacity-50"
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
                      <ShieldCheck size={11} className="mr-1 inline" /> No
                      account or password required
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
                        onClick={endChat}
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
                      Your guest conversation is saved in this browser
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
                      const isCustomer = item.senderType === "customer";
                      const isBot = item.senderType === "bot";
                      if (item.senderType === "system")
                        return (
                          <div
                            key={item._id}
                            className="guest-chat-msg my-2 text-center text-[9px] text-gray-400"
                          >
                            {item.message}
                          </div>
                        );
                      return (
                        <div
                          key={item._id}
                          className={`guest-chat-msg mb-3 flex ${isCustomer ? "justify-end" : "justify-start"}`}
                        >
                          {!isCustomer && (
                            <div
                              className={`mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${isBot ? "bg-violet-100 text-violet-600" : "bg-[#eaf1e4] text-[#63854a]"}`}
                            >
                              {isBot ? (
                                <Bot size={14} />
                              ) : (
                                <Headphones size={14} />
                              )}
                            </div>
                          )}
                          <div className="max-w-[84%] sm:max-w-[82%]">
                            {!isCustomer && (
                              <p className="mb-1 ml-1 flex items-center gap-1 text-[9px] font-bold text-gray-400">
                                {isBot
                                  ? "Automated assistant"
                                  : item.senderName || "Support team"}
                                {isBot && (
                                  <Sparkles
                                    size={10}
                                    className="text-violet-400"
                                  />
                                )}
                              </p>
                            )}
                            <div
                              className={`rounded-[18px] px-3.5 py-2.5 text-[12px] leading-[1.55] shadow-sm ${isCustomer ? "rounded-br-[5px] bg-[#63854a] text-white" : isBot ? "rounded-bl-[5px] border border-violet-100 bg-white text-gray-800" : "rounded-bl-[5px] border border-gray-100 bg-white text-gray-800"}`}
                            >
                              <p className="whitespace-pre-wrap break-words">
                                {item.message}
                              </p>
                              <div
                                className={`mt-1.5 flex items-center justify-end gap-1 text-[9px] ${isCustomer ? "text-white/65" : "text-gray-400"}`}
                              >
                                {timeLabel(item.createdAt)}
                                {isCustomer && <CheckCheck size={11} />}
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
                            <i className="guest-chat-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                            <i className="guest-chat-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
                            <i className="guest-chat-dot h-1.5 w-1.5 rounded-full bg-[#63854a]" />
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
                        <div className="guest-chat-msg mb-3 ml-9">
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
                        onClick={startNewChat}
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
                      GUEST SUPPORT · SECURE CHAT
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
