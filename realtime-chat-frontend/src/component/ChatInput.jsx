import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Picker from "emoji-picker-react";

const ChatInput = ({ onSend }) => {
  const [message, setMessage] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const pickerRef = useRef(null);

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage("");
    }
  };

  const handleEmojiClick = (emojiObject) => {
    setMessage((prev) => prev + emojiObject.emoji);
  };

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowEmoji(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div style={styles.inputBar}>
      <motion.input
        style={styles.input}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        whileFocus={{ scale: 1.03, borderColor: "#2563eb" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
      <button
        style={styles.emojiBtn}
        onClick={() => setShowEmoji((prev) => !prev)}
      >
        😀
      </button>
      <motion.button
        style={styles.sendBtn}
        onClick={handleSend}
        whileHover={{ scale: 1.2, backgroundColor: "#2563eb", color: "#fff" }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        ➤
      </motion.button>

      {showEmoji && (
        <div ref={pickerRef} style={styles.emojiPicker}>
          <Picker onEmojiClick={handleEmojiClick} />
        </div>
      )}
    </div>
  );
};

export default ChatInput;

const styles = {
  inputBar: {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    borderTop: "1px solid #e5e7eb",
    backgroundColor: "#f9fafb",
    position: "relative",
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "20px",
    outline: "none",
    backgroundColor: "#ffffff",
    fontSize: "1rem",
  },
  sendBtn: {
    marginLeft: "10px",
    backgroundColor: "#93c5fd",
    border: "none",
    color: "#1e3a8a",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    fontSize: "1.2rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.2s ease",
  },
  emojiBtn: {
    marginLeft: "8px",
    backgroundColor: "#f3f4f6",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    fontSize: "1.2rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  emojiPicker: {
    position: "absolute",
    bottom: "60px",
    right: "0px",
    zIndex: 100,
  },
};
