"use client";

import { useMemo, memo, useEffect, useState } from "react";
import { Piece } from "../data/initial-board";
import { useBoardStore } from "~/store/board-store";
import { pieceMap } from "./board";
import BoardPiece from "./piece";

interface SquareProps {
    index: number;
}

const Square = memo(({ index }: SquareProps) => {
    const { boardSide } = useBoardStore();

    const orderIndexByBoardSide = boardSide === "white" ? index : 63 - index;

    const position = {
        x: orderIndexByBoardSide - Math.trunc(orderIndexByBoardSide / 8) * 8,
        y: Math.trunc(orderIndexByBoardSide / 8),
    };

    const piece = pieceMap.get(`${position.x}:${position.y}`);

    return (
        <div
            className={`${
                Math.ceil((index + 1) / 8) % 2 === 0
                    ? "even:bg-board-white odd:bg-board-black"
                    : "even:bg-board-black odd:bg-board-white"
            } aspect-square relative`}
        >
            {
                piece && <BoardPiece 
                    color={piece.color} 
                    type={piece.type} 
                />
            }
        </div>
    );
});

export default Square;
