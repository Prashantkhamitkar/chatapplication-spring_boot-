import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchUsers = createAsyncThunk("chat/fetchUsers", async (currentUser) => {
  const res = await axiosInstance.get("/api/users");
  return res.data.filter((u) => u.username !== currentUser);
});

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    users: [],
    messages: [],
    receiver: "",
    status: "idle",
    unread: {},
  },
reducers: {
  addMessage: (state, action) => {
    const { sender, receiver } = action.payload;
    state.messages.push(action.payload);
    if (sender !== state.receiver) {
      state.unread[sender] = (state.unread[sender] || 0) + 1;
    }
  },
  setReceiver: (state, action) => {
    state.receiver = action.payload;
    if (action.payload) state.unread[action.payload] = 0;
  },
}
,
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = action.payload;
      });
  },
});

export const { addMessage, setReceiver } = chatSlice.actions;
export default chatSlice.reducer;
