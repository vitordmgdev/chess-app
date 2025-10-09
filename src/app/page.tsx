"use client";

import { useBoardStore } from "~/store/board-store";
import Board from "../components/board";
import { Button } from "~/components/ui/button";
import ThemeToggle from "~/components/theme-toggle";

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
