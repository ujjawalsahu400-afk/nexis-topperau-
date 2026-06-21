import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface UserState {
  userId: string | null;
  name: string | null;
  email: string | null;
  isAuthenticated: boolean;
  setUserInfo: (info: { userId: string; name: string; email: string }) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userId: null,
      name: null,
      email: null,
      isAuthenticated: false,
      setUserInfo: (info) =>
        set({
          userId: info.userId,
          name: info.name,
          email: info.email,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          userId: null,
          name: null,
          email: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
