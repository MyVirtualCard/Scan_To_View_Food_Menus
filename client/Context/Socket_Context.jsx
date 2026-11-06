// import {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { io } from "socket.io-client";

// export const SocketContext = createContext(null);

// export const SocketProvider = ({ children }) => {
//   const socketRef = useRef(null);
//   const [socketReady, setSocketReady] = useState(false);

//   useEffect(() => {
//     const backendUrl = import.meta.env.VITE_SOCKET_URL;

//     if (!backendUrl) {
//       console.error("❌ VITE_SOCKET_URL is not configured");
//       return;
//     }

//     const socket = io(backendUrl, {
//       withCredentials: true,
//       transports: ["websocket", "polling"],
//       reconnection: true,
//       reconnectionAttempts: Infinity,
//       reconnectionDelay: 1000,
//       reconnectionDelayMax: 5000,
//       timeout: 20000,
//       autoConnect: true,
//     });

//     socketRef.current = socket;

//     const handleConnect = () => {
//       console.log("🔌 Socket connected:", socket.id);
//       setSocketReady(true);
//     };

//     const handleDisconnect = (reason) => {
//       console.log("❌ Socket disconnected:", reason);
//       setSocketReady(false);
//     };

//     const handleConnectError = (error) => {
//       console.error("⚠️ Socket connection error:", error.message);
//       setSocketReady(false);
//     };

//     socket.on("connect", handleConnect);
//     socket.on("disconnect", handleDisconnect);
//     socket.on("connect_error", handleConnectError);

//     return () => {
//       socket.off("connect", handleConnect);
//       socket.off("disconnect", handleDisconnect);
//       socket.off("connect_error", handleConnectError);

//       socket.disconnect();
//       socketRef.current = null;

//       setSocketReady(false);
//     };
//   }, []);

//   const emitEvent = useCallback((event, data) => {
//     if (!socketRef.current?.connected) {
//       console.warn(`Socket is not connected. Event "${event}" was not sent.`);
//       return false;
//     }

//     socketRef.current.emit(event, data);
//     return true;
//   }, []);

//   const value = {
//     socket: socketRef.current,
//     socketReady,
//     emitEvent,
//   };

//   return (
//     <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
//   );
// };

// export const useSocket = () => {
//   const context = useContext(SocketContext);

//   if (!context) {
//     throw new Error("useSocket must be used inside SocketProvider");
//   }

//   return context;
// };

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { io } from "socket.io-client";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);

  const [socket, setSocket] = useState(null);
  const [socketReady, setSocketReady] = useState(false);

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_SOCKET_URL;

    if (!backendUrl) {
      console.error("❌ VITE_SOCKET_URL is not configured");
      return;
    }

    const socketInstance = io(backendUrl, {
      withCredentials: true,
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
    });

    socketRef.current = socketInstance;
    setSocket(socketInstance);

    const handleConnect = () => {
      console.log("🟢 SOCKET CONNECTED:", socketInstance.id);
      setSocketReady(true);
    };

    const handleDisconnect = (reason) => {
      console.log("🔴 SOCKET DISCONNECTED:", reason);
      setSocketReady(false);
    };

    const handleConnectError = (error) => {
      console.error("❌ SOCKET CONNECTION ERROR:", error.message);
      setSocketReady(false);
    };

    socketInstance.on("connect", handleConnect);
    socketInstance.on("disconnect", handleDisconnect);
    socketInstance.on("connect_error", handleConnectError);

    return () => {
      console.log("🧹 SOCKET CLEANUP");

      socketInstance.off("connect", handleConnect);
      socketInstance.off("disconnect", handleDisconnect);
      socketInstance.off("connect_error", handleConnectError);

      socketInstance.disconnect();

      if (socketRef.current === socketInstance) {
        socketRef.current = null;
      }

      setSocket(null);
      setSocketReady(false);
    };
  }, []);

  const emitEvent = useCallback((event, data) => {
    const currentSocket = socketRef.current;

    if (!currentSocket?.connected) {
      console.warn(`[Socket] Cannot emit "${event}": disconnected`);
      return false;
    }

    currentSocket.emit(event, data);
    return true;
  }, []);

  const value = {
    socket,
    socketReady,
    emitEvent,
  };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);

  if (!context) {
    throw new Error("useSocket must be used inside SocketProvider");
  }

  return context;
};
