import React from "react";
import "./App.css";
import { useSelector } from "react-redux";
import Login from "../src/component/Login";
import ChatRoom from "../src/component/ChatRoom";

function App() {

  const user = useSelector((state) => state.auth.user);

  return (
    <div style={{ padding: 20 }}>
      {!user ? <Login /> : <ChatRoom user={user} />}
    </div>
  );
}

export default App;
