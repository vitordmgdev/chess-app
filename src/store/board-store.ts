import { create } from "zustand";

export type BoardSideType = "white" | "black";

type BoardType = {
    boardSide: BoardSideType,
    setBoardSide: (side: BoardSideType) => void
};

export const useBoardStore = create<BoardType>((set) => ({
    boardSide: "black",
    setBoardSide: (side: BoardSideType) => {
        set({ boardSide: side });
    }
}));