"use client";

import { useBoardStore } from "~/store/board-store";
import Board from "../components/board";

export default function Home() {
    const { setBoardSide, boardSide } = useBoardStore();

    return (
        <div className="flex">
            <button onClick={() => setBoardSide(boardSide === "white" ? "black" : "white")}>
                Alterar
            </button>
            <Board />
        </div>
    );
}
