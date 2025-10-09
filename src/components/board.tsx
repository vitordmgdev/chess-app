"use client";

import { initialBoard, Piece } from "~/data/initial-board";
import Square from "./square";
import { useBoardStore } from "~/store/board-store";

export const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];

export const rows = ["1", "2", "3", "4", "5", "6", "7", "8"];

export const pieceMap = new Map<string, Piece>(
    initialBoard.map((p) => [`${p.position.x}:${p.position.y}`, p])
);

const Board = () => {
    const squares = Array.from({ length: 64 }).fill(null);

    const { boardSide } = useBoardStore();

    return (
        <div className="flex bg-foreground w-fit rounded-lg m-8">
            <div
                className={`mt-3 flex ${
                    boardSide === "white" ? "flex-col" : "flex-col-reverse"
                } h-[576px]`}
            >
                {rows.map((row, index) => {
                    return (
                        <div
                            className="h-full w-8 flex justify-center items-center"
                            key={`row-coordinate-${row}`}
                        >
                            <span className="leading-none text-sm text-background">
                                {row}
                            </span>
                        </div>
                    );
                })}
            </div>
            <div className="flex flex-col w-fit">
                <div className="h-3" />

                <div className="grid grid-cols-8 w-[576px] rounded-sm overflow-hidden shadow-xl">
                    {squares.map((_, index) => {
                        return (
                            <Square index={index} key={index} />
                        );
                    })}
                </div>

                <div
                    className={`flex ${
                        boardSide === "white" ? "flex-row-reverse" : "flex-row"
                    }`}
                >
                    {columns.map((col) => {
                        return (
                            <div
                                className="h-8 w-full flex justify-center items-center"
                                key={`row-coordinate-${col}`}
                            >
                                <span className="leading-none text-sm text-background">
                                    {col.toLocaleUpperCase()}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="w-3" />
        </div>
    );
};

export default Board;
