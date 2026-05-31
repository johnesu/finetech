import { create } from "zustand"

interface UIState {
  isBalanceVisible: boolean
  activeModal: string | null
  modalData: Record<string, unknown>
  activeSheet: string | null
  sheetData: Record<string, unknown>
  isPullToRefresh: boolean
  setBalanceVisible: (visible: boolean) => void
  toggleBalance: () => void
  openModal: (modal: string, data?: Record<string, unknown>) => void
  closeModal: () => void
  openSheet: (sheet: string, data?: Record<string, unknown>) => void
  closeSheet: () => void
  setPullToRefresh: (refreshing: boolean) => void
}

export const useUIStore = create<UIState>()((set) => ({
  isBalanceVisible: true,
  activeModal: null,
  modalData: {},
  activeSheet: null,
  sheetData: {},
  isPullToRefresh: false,

  setBalanceVisible: (isBalanceVisible) => set({ isBalanceVisible }),

  toggleBalance: () => set((state) => ({ isBalanceVisible: !state.isBalanceVisible })),

  openModal: (activeModal, modalData = {}) => set({ activeModal, modalData }),

  closeModal: () => set({ activeModal: null, modalData: {} }),

  openSheet: (activeSheet, sheetData = {}) => set({ activeSheet, sheetData }),

  closeSheet: () => set({ activeSheet: null, sheetData: {} }),

  setPullToRefresh: (isPullToRefresh) => set({ isPullToRefresh }),
}))
