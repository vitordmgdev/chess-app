"use client";

import { useState } from "react";
import { initialBoard, Piece } from "~/app/data/initial-board";
import Square from "./square";

const pieceMap = new Map<string, Piece>(
	initialBoard.map((p) => [
		p.position, p
	])
);

function getPiece(position: string): Piece | undefined {
    const piece = pieceMap.get(position);

    return piece;
};

const Board = () => {
    const squares = Array.from({ length: 64 })

    return (
        <div className="grid grid-cols-8 w-140">
            {squares.map((_, index) => {
                return <Square 
                    index={index} 
                    key={index}
                    getPiece={getPiece}
                />;
            })}
        </div>
    );
};

export default Board;
