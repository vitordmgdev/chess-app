"use client";

import { useState } from "react";
import { initialBoard, Piece } from "~/data/initial-board";
import Square from "./square";
import { useBoardStore } from "~/store/board-store";

const pieceMap = new Map<string, Piece>(
    initialBoard.map((p) => [p.position, p])
);

function getPiece(position: string): Piece | undefined {
    const piece = pieceMap.get(position);

    return piece;
}

const Board = () => {
    const squares = Array.from({ length: 64 });

    const { 
        boardSide,
        selectedPiece,
        setSelectedPiece 
    } = useBoardStore();

    return (
        <div className="grid grid-cols-8 w-140">
            {squares.map((_, index) => {
                return (
                    <Square
                        index={index}
                        key={index}
                        boardSide={boardSide}
                        getPiece={getPiece}
                        setSelectedPiece={setSelectedPiece}
                    />
                );
            })}
            {selectedPiece}
        </div>
    );
};

export default Board;
