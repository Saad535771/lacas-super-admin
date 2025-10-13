import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import profileReducer from "../redux/profileSlice";
import pendingTutorsReducer from "../redux/pendingTutorsSlice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    pendingTutors: pendingTutorsReducer,
  },
});
export default store;
