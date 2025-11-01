import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ChatWindow = ({ user, receiver, messages }) => {
  const messagesEndRef = useRef(null);

  const filteredMessages = messages.filter(
    (msg) =>
      (msg.sender === user.username && msg.receiver === receiver) ||
      (msg.sender === receiver && msg.receiver === user.username)
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => clearTimeout(timeout);
  }, [filteredMessages]);

  return (
    <div style={styles.messages}>
      {receiver ? (
        <AnimatePresence initial={false}>
          {filteredMessages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{
                ...styles.message,
                alignSelf: msg.sender === user.username ? "flex-end" : "flex-start",
                background:
                  msg.sender === user.username
                    ? "linear-gradient(135deg, #bfdbfe, #93c5fd)"
                    : "#f1f5f9",
              }}
            >
              {msg.content}
            </motion.div>
          ))}
        </AnimatePresence>
      ) : (
        <h3 style={styles.placeholder}>Select a contact to start chatting</h3>
      )}
      <div ref={messagesEndRef}></div>
    </div>
  );
};

export default ChatWindow;

const styles = {
  messages: {
    flex: 1,
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    overflowY: "auto",
    background: "linear-gradient(180deg, #f9fafb, #f1f5f9)",
  },
  message: {
    padding: "10px 14px",
    borderRadius: "16px",
    maxWidth: "70%",
    fontSize: "0.95rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  },
  placeholder: { color: "#9ca3af", textAlign: "center", marginTop: "50px" },
};
