import { over } from "stompjs";
import SockJS from "sockjs-client";
import { addMessage, fetchUsers } from "../store/slices/chatSlice";
import { store } from "../store/store";

let stompClient = null;

export const connectSocket = (username) => {
  const socket = new SockJS(`${import.meta.env.VITE_WS_URL}?username=${username}`);
  stompClient = over(socket);

  stompClient.connect({}, () => {
    stompClient.subscribe("/user/queue/messages", (msg) => {
      store.dispatch(addMessage(JSON.parse(msg.body)));
    });

    stompClient.subscribe("/topic/users", () => {
      store.dispatch(fetchUsers(username));
    });

    store.dispatch(fetchUsers(username));
  });
};

export const disconnectSocket = () => {
  if (stompClient && stompClient.connected) stompClient.disconnect();
};

export const sendPrivateMessage = (sender, receiver, content) => {
  if (stompClient && stompClient.connected) {
    stompClient.send(
      "/app/sendMessage",
      {},
      JSON.stringify({ sender, receiver, content })
    );
  }
};
