import { create } from "zustand";

export type BoardSideEnum = "white" | "black" | null

type BoardType = {
    boardSide: BoardSideEnum,
    setBoardSide: (side: BoardSideEnum) => void,
    selectedPiece: string | null,
    setSelectedPiece: (piece: string | null) => void
};

export const useBoardStore = create<BoardType>((set) => ({
    boardSide: "white",
    setBoardSide: (side: BoardSideEnum) => set({ boardSide: side }),
    selectedPiece: null,
    setSelectedPiece: (piece: string | null) => set({ selectedPiece: piece })
}))