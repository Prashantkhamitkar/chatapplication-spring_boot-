import React from "react";
import { motion } from "framer-motion";

const ChatSidebar = ({ users, receiver, setReceiver, user, unread }) => (
  <motion.div
    style={styles.sidebar}
    initial={{ x: -300, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ type: "spring", stiffness: 120, damping: 20 }}
  >
    <h2 style={styles.logo}>💬 ChatEase</h2>

    <motion.div
      style={styles.currentUser}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div style={styles.avatar}>{user.username.charAt(0).toUpperCase()}</div>
      <div>
        <div style={styles.username}>{user.username}</div>
        <small style={styles.online}>● Online</small>
      </div>
    </motion.div>

    <h4 style={styles.userListTitle}>Contacts</h4>
    <div style={styles.userList}>
      {users.map((u) => (
        <motion.div
          key={u.id}
          style={{
            ...styles.userItem,
            backgroundColor: receiver === u.username ? "#dbeafe" : "transparent",
            color: receiver === u.username ? "#1e3a8a" : "#374151",
            position: "relative", 
          }}
          onClick={() => setReceiver(u.username)}
          whileHover={{ scale: 1.03, backgroundColor: "#e0f2fe" }}
          whileTap={{ scale: 0.97 }}
          layout
        >
          <div style={styles.avatarSmall}>{u.username.charAt(0).toUpperCase()}</div>
          {u.username}

        
        {unread[u.username] > 0 && receiver !== u.username && (
  <motion.span
    style={styles.unreadBadge}
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
  >
    {unread[u.username]}
  </motion.span>
)}
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default ChatSidebar;

const styles = {
  sidebar: {
    width: "260px",
    background: "linear-gradient(180deg, #f9fafb, #f3f4f6)",
    borderRight: "1px solid #e5e7eb",
    padding: "25px 18px",
    display: "flex",
    flexDirection: "column",
  },
  logo: {
    fontWeight: "700",
    fontSize: "1.4rem",
    color: "#2563eb",
    marginBottom: "25px",
  },
  currentUser: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "25px",
    padding: "10px",
    borderRadius: "10px",
    backgroundColor: "#e0f2fe",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#93c5fd",
    color: "#1e3a8a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  username: { fontWeight: "600" },
  online: { color: "#16a34a", fontSize: "0.8rem" },
  userListTitle: {
    fontWeight: "600",
    fontSize: "0.9rem",
    color: "#6b7280",
    marginBottom: "8px",
  },
  userList: { flex: 1, overflowY: "auto" },
  userItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.25s ease",
  },
  avatarSmall: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    fontSize: "0.9rem",
  },
  unreadDot: {
    width: "10px",
    height: "10px",
    backgroundColor: "#f43f5e",
    borderRadius: "50%",
    position: "absolute",
    top: "8px",
    right: "8px",
  },
  unreadBadge: {
  minWidth: "18px",
  height: "18px",
  backgroundColor: "#f43f5e",
  borderRadius: "999px",
  position: "absolute",
  top: "8px",
  right: "8px",
  color: "white",
  fontSize: "0.75rem",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "0 5px",
  boxShadow: "0 0 4px rgba(0,0,0,0.2)",
},

};
