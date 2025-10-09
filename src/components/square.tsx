"use client";

import { useMemo, memo, useEffect, useState } from "react";
import { useBoardStore } from "~/store/board-store";
import BoardPiece from "./piece";
import { Piece } from "~/types/piece-type";

interface SquareProps {
    index: number;
    isSelected: boolean;
    piece: Piece | undefined;
}

const Square = memo(({ index, isSelected = false, piece }: SquareProps) => {
    const { boardSide } = useBoardStore();

    //Ordena pelo lado
    const orderIndexByBoardSide = boardSide === "white" ? index : 63 - index;

    const position = {
        x: orderIndexByBoardSide - Math.trunc(orderIndexByBoardSide / 8) * 8,
        y: Math.trunc(orderIndexByBoardSide / 8),
    };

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
