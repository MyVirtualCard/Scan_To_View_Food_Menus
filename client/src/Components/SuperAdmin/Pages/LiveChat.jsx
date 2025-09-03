import React, { useEffect, useState, useContext, useRef } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { Send, Image as ImageIcon, X, ArrowLeft } from "lucide-react";

const LiveChat = () => {
  const { backendUrl } = useContext(AppContext);

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [image, setImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null); // 👈 for full preview

  const messagesEndRef = useRef(null);

  // Fetch chats list
  const fetchAllChats = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/chat/all`);
      if (data.success) setUsers(data.data);
    } catch (err) {
      console.error("❌ Error fetching users:", err);
    }
  };

  // Fetch messages of selected user
  const fetchMessages = async (userId) => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/chat/history/${userId}`);
      if (data.success) setMessages(data.data);
    } catch (err) {
      console.error("❌ Error fetching messages:", err);
    }
  };

  // Send new message
  const handleSend = async () => {
    if (!newMessage && !image) return;

    const formData = new FormData();
    formData.append("userId", selectedUser._id);
    formData.append("sender", "admin");
        formData.append("username", selectedUser?.username);
    if (newMessage) formData.append("message", newMessage);
    if (image) formData.append("image", image);

    try {
      const { data } = await axios.post(`${backendUrl}/api/chat/send`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data.success) {
        setMessages((prev) => [...prev, data.data]);
        setNewMessage("");
        setImage(null);
      }
    } catch (err) {
      console.error("❌ Error sending message:", err);
    }
  };

  // Auto-scroll
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    fetchAllChats();
  }, []);

  useEffect(() => {
    if (selectedUser) {
      fetchMessages(selectedUser._id);
    }
  }, [selectedUser]);

  // Group messages by date
  const groupMessagesByDate = () => {
    const groups = {};
    messages.forEach((msg) => {
      const date = new Date(msg.createdAt).toLocaleDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(msg);
    });
    return groups;
  };

  const groupedMessages = groupMessagesByDate();
console.log(users)
  return (
    <div className="flex h-[90vh] bg-gray-100 rounded-xl shadow-lg overflow-hidden">
      {/* Sidebar */}
      <div className={`w-1/3 border-r border-gray-400 overflow-y-auto ${selectedUser ? "hidden md:block" : "block"}`}>
        <h2 className="text-lg font-semibold p-4 bg-gray-200">Chats</h2>
        {users.length === 0 ? (
          <p className="text-gray-500 p-4">No active chats</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`p-4 cursor-pointer border-b border-gray-400 hover:bg-gray-100 flex items-center gap-3 ${
                  selectedUser?._id === user._id ? "bg-gray-200" : ""
                }`}
              >
                <div className="h-10 w-10 rounded-full bg-purple-400 flex items-center justify-center text-white font-bold p-1">
                  {user?.username?.[0] || "U"}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{user?.username || `User ${user._id}`}</p>
                  <p className="text-sm text-gray-500 truncate">{user.lastMessage}</p>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(user.lastTime).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Chat Window */}
      <div className="w-full md:w-2/3 flex flex-col bg-chat-pattern">
        {!selectedUser ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Select a user to start chatting
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-4 border-b bg-purple-600 text-white flex items-center gap-3 ">
              <button
                onClick={() => setSelectedUser(null)}
                className="md:hidden text-white"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="h-10 w-10 rounded-full bg-purple-400 flex items-center justify-center font-bold">
                {selectedUser?.username?.[0] || "U"}
              </div>
              <h3 className="font-semibold">
                {selectedUser?.username || `User ${selectedUser._id}`}
              </h3>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-chat-bg">
              {Object.entries(groupedMessages).map(([date, msgs]) => (
                <div key={date}>
                  {/* Date Separator */}
                  <div className="flex justify-center mb-2">
                    <span className="text-xs bg-gray-300 px-3 py-1 rounded-full text-gray-700">
                      {date}
                    </span>
                  </div>
                  {msgs.map((msg) => (
                    <div
                      key={msg._id}
                      className={`flex mb-2 ${
                        msg.sender === "admin" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2 rounded-2xl shadow ${
                          msg.sender === "admin"
                            ? "bg-green-500 text-white rounded-br-none"
                            : "bg-white text-gray-800 rounded-bl-none"
                        }`}
                      >
                        {msg.message && <p>{msg.message}</p>}
                        {msg?.image && (
                          <img
                            src={msg?.image}
                            alt="chat-img"
                            className="mt-2 max-h-48 rounded-lg cursor-pointer hover:opacity-80"
                            onClick={() => setSelectedImage(msg?.image)} // 👈 open full image
                          />
                        )}
                        <span className="text-[10px] block mt-1 opacity-70 text-right">
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t bg-gray-100 flex items-center gap-2">
              {image && (
                <div className="relative">
                  <img
                    src={URL.createObjectURL(image)}
                    alt="preview"
                    className="h-12 w-12 object-cover rounded-lg"
                  />
                  <button
                    onClick={() => setImage(null)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
              <label className="cursor-pointer">
                <ImageIcon size={22} className="text-gray-500" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </label>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={handleSend}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full flex items-center gap-2"
              >
                <Send size={16} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Full Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative">
            <img
              src={selectedImage}
              alt="full-preview"
              className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-3 -right-3 bg-red-600 text-white rounded-full p-2"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveChat;
