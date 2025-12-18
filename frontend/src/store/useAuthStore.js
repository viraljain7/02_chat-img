import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isSigningUp: null,
  isLoggingIng: null,
  isUpdatingProfile: null,

  isCheckingAuth: true,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      console.log(res);

      set({ authUser: res.data });
    } catch (error) {
      set({ authUser: null });
      console.log("error in CheckAuth store", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup:async(data)=>{
    try {
      const res = await axiosInstance.post("/auth/signup",data);
      console.log(res);

      set({ authUser: res.data });
      toast.success("Signup success!!")
    } catch (error) {
      set({ authUser: null });
      console.log("error in Signup", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  },
  login:async(data)=>{
    try {
      const res = await axiosInstance.post("/auth/login",data);
      console.log(res);

      set({ authUser: res.data });
      toast.success("login success!!")
    } catch (error) {
      set({ authUser: null });
      console.log("error in login", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  }
}));
