"use client";

import { initialBoard } from "~/data/initial-board";
import { useBoardStore } from "~/store/board-store";
import Square from "./square";
import { Piece } from "~/types/piece-type";
import { positionsToMap } from "~/utils/board";
import { useMemo } from "react";

export const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];

export const rows = ["1", "2", "3", "4", "5", "6", "7", "8"];

const Board = () => {
    const { boardSide } = useBoardStore();

    const initialMap = positionsToMap(initialBoard);

    const pieceMap = useMemo(() => {
        return new Map<string, Piece | undefined>(
            Array.from({ length: 64 }, (_, index) => {
                const x = index % 8;
                const y = Math.floor(index / 8);
                return [`${x}.${y}`, initialMap.get(`${x}.${y}`)];
            })
        );
    }, [initialMap]);

    const boardMap = useMemo(() => {
        const map = Array.from(pieceMap);
        return boardSide === "white" ? map : map.reverse();
    }, [pieceMap, boardSide]);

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
                <div className="grid grid-cols-8 w-lg rounded-md overflow-hidden">
                    {boardMap.map((piece, index) => {
                        return (
                            <Square
                                index={index}
                                key={index}
                                piece={piece[1]}
                                isSelected
                            />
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
                                className="h-6 w-full flex justify-center items-center"
                                key={`row-coordinate-${col}`}
                            >
                                <span className="leading-none font-medium text-xs text-foreground">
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
