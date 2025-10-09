import { create } from "zustand";
import { Position } from "~/types/piece-type";

type PieceStoreType = {
    selected: null | Position,
    setSelected: (position: Position | null) => void
};

export const usePieceStore = create<PieceStoreType>((set) => ({
    selected: null,
    setSelected: (position: Position | null) => set({ selected: position })
}));