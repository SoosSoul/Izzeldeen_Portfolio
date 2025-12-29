import { INITIAL_Z_INDEX } from "#constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useWindowStore = create(
  immer((set) => ({
    windows: {
      terminal: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
      safari: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
      resume: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
      finder: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },

      // ✅ ADD THESE
      txtfile: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
      imgfile: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
      contact: {
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
    },

    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (windowKey, data = null) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win) return;

        win.isOpen = true;
        win.zIndex = state.nextZIndex;
        win.data = data;
        state.nextZIndex++;
      }),

    closeWindow: (windowKey) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win) return;

        win.isOpen = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
      }),

    focusWindow: (windowKey) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win) return;

        win.zIndex = state.nextZIndex++;
      }),
  }))
);

export default useWindowStore;
