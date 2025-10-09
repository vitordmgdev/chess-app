"use client";

import { useBoardStore } from "~/store/board-store";
import Board from "../_components/board";
import { Button } from "~/_components/ui/button";
import ThemeToggle from "~/_components/theme-toggle";

export default function Home() {
    const { setBoardSide, boardSide } = useBoardStore();

    return (
        <div className="flex">
            <div className="flex flex-col">
                <Button
                    onClick={() =>
                        setBoardSide(boardSide === "white" ? "black" : "white")
                    }
                    variant="ghost"
                >
                    Alterar
                </Button>
                <ThemeToggle />
            </div>
            <Board />
        </div>
    );
}
