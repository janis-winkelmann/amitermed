import { atom } from "recoil";

export const sidebarOpen = atom({
  key: "sidebarOpen",
  default: false,
});

export const refetchData = atom({
  key: "refetchData",
  default: false,
});
