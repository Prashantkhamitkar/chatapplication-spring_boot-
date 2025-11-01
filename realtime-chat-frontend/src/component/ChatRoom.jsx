import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { connectSocket, disconnectSocket, sendPrivateMessage } from "../websocket/stompClient";
import { fetchUsers, setReceiver } from "../store/slices/chatSlice";
import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";
import { motion, AnimatePresence } from "framer-motion";

const ChatRoom = ({ user }) => {
  const dispatch = useDispatch();
  const { users, receiver, messages ,unread} = useSelector((state) => state.chat);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    connectSocket(user.username);
    dispatch(fetchUsers(user.username));

    return () => disconnectSocket();
  }, [dispatch, user.username]);

  const handleSend = (content) => {
    if (receiver && content.trim()) {
      sendPrivateMessage(user.username, receiver, content);
    }
  };

  return (
    <motion.div
      style={styles.wrapper}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        style={styles.sidebarWrapper}
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <ChatSidebar
          users={users}
          receiver={receiver}
          setReceiver={(r) => dispatch(setReceiver(r))}
          user={user}
          unread={unread}
        />
      </motion.div>

      <motion.div
        style={styles.chatSection}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <AnimatePresence mode="popLayout">
          <ChatWindow
            key={receiver || "no-receiver"}
            user={user}
            receiver={receiver}
            messages={messages}
            messagesEndRef={messagesEndRef}
          />
        </AnimatePresence>
        {receiver && <ChatInput onSend={handleSend} />}
      </motion.div>
    </motion.div>
  );
};

export default ChatRoom;

const styles = {
  wrapper: {
    display: "flex",
    height: "90vh",
    fontFamily: "Inter, system-ui, sans-serif",
    background: "linear-gradient(135deg, #f8fafc, #f0f9ff)",
    color: "#374151",
  },
  sidebarWrapper: {
    flexShrink: 0,
  },
  chatSection: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#ffffff",
  },
};
