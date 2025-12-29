import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const locations = {
  work: { id: "work", name: "Work" },
  home: { id: "home", name: "Home" },
};

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create(
  immer((set) => ({
    activeLocation: DEFAULT_LOCATION,

    setActiveLocation: (location) =>
      set((state) => {
        state.activeLocation = location;
      }),

    resetActiveLocation: () =>
      set((state) => {
        state.activeLocation = DEFAULT_LOCATION;
      }),
  }))
);

export default useLocationStore;
