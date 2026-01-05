import { create } from "zustand";

import { produce } from "immer";

// 定义状态的类型接口
interface ImmerState {
  values: {
    deep: {
      nested: {
        obj: { count: number };
        arr: string[];
      };
    };
  };
  normalInc: () => void;
  immerInc: () => void;
  normalSetText: (name: string, index: number) => void;
  immerSetText: (name: string, index: number) => void;
}

// 创建 store
const useImmerCounterStore = create<ImmerState>((set) => ({
  // 初始状态
  values: {
    deep: {
      nested: {
        obj: { count: 0 },
        arr: ["hello"],
      },
    },
  },
  // Actions - 修改状态的方法
  normalInc: () =>
    set((state) => ({
      values: {
        ...state.values,
        deep: {
          ...state.values.deep,
          nested: {
            ...state.values.deep.nested,
            obj: {
              ...state.values.deep.nested.obj,
              count: state.values.deep.nested.obj.count + 1,
            },
          },
        },
      },
    })),

  immerInc: () =>
    set(
      produce((state: ImmerState) => {
        ++state.values.deep.nested.obj.count;
      })
    ),

  normalSetText: (name: string, index: number) =>
    set((state) => ({
      ...state,
      values: {
        ...state.values,
        deep: {
          ...state.values.deep,
          nested: {
            ...state.values.deep.nested,
            arr: [
              ...state.values.deep.nested.arr.slice(0, index),
              name,
              ...state.values.deep.nested.arr.slice(index + 1),
            ],
          },
        },
      },
    })),

  immerSetText: (name: string, index: number) =>
    set(
      produce((state: ImmerState) => {
        state.values.deep.nested.arr[index] = name;
      })
    ),
}));

export default useImmerCounterStore;
