"use client";

import { initialBoard, Piece } from "~/data/initial-board";
import { useBoardStore } from "~/store/board-store";
import Square from "./square";

export const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];

export const rows = ["1", "2", "3", "4", "5", "6", "7", "8"];

export const pieceMap = new Map<string, Piece>(
    initialBoard.map((p) => [`${p.position.x}:${p.position.y}`, p])
);

const Board = () => {    
    const { boardSide } = useBoardStore();
    
    const squares = Array.from({ length: 64 });

    return (
        <div className="flex w-fit">
            <div
                className={`pb-6 flex ${
                    boardSide === "white" ? "flex-col" : "flex-col-reverse"
                }`}
            >
                {rows.map((row, index) => {
                    return (
                        <div
                            className="h-full w-6 flex justify-center items-center"
                            key={`row-coordinate-${row}`}
                        >
                            <span className="leading-none font-medium text-xs text-foreground">
                                {row}
                            </span>
                        </div>
                    );
                })}
            </div>
            <div className="flex flex-col w-fit">
                <div className="grid grid-cols-8 w-lg rounded-sm overflow-hidden">
                    {squares.map((_, index) => {
                        return <Square index={index} key={index} />;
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
                                className="h-6 w-full flex justify-center items-center"
                                key={`row-coordinate-${col}`}
                            >
                                <span 
                                    className="leading-none font-medium text-xs text-foreground"
                                >
                                    {col.toLocaleUpperCase()}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Board;
