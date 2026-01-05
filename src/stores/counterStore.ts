import { create } from "zustand";

// 定义状态的类型接口
interface CounterState {
  count: number;
  name: string;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  updateName: (name: string) => void;
}

// 创建 store
const useCounterStore = create<CounterState>((set) => ({
  // 初始状态
  count: 0,
  name: "Zustand 用户",

  // Actions - 修改状态的方法
  increment: () => set((state) => ({ count: state.count + 1 })),

  decrement: () => set((state) => ({ count: state.count - 1 })),

  reset: () => set({ count: 0 }),

  updateName: (name: string) => set({ name }),
}));

export default useCounterStore;
