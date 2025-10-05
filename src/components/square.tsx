"use client";

import React, { useEffect, useState } from "react";
import { Piece } from "../data/initial-board";
import BoardPiece from "./piece";
import { BoardSideEnum, useBoardStore } from "~/store/board-store";

interface SquareProps {
    index: number;
    getPiece: (position: string) => Piece | undefined;
    boardSide: BoardSideEnum;
    setSelectedPiece: (position: string | null) => void;
};

const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];

const Square = React.memo(({ 
    index, getPiece, boardSide, setSelectedPiece 
}: SquareProps) => {
    const { selectedPiece } = useBoardStore();

    const [isSelected, setIsSelected] = useState<boolean>(false);

    const column = boardSide === "white" ? index % 8 : 7 - (index % 8);
    const row =
    boardSide === "white"
    ? Math.ceil(8 - index / 8)
    : Math.ceil((index + 1) / 8);
    const position = `${columns[column]}${row}`;
    const piece = getPiece(position);

    useEffect(() => {
        if(selectedPiece === position) {
            setIsSelected(true);
        } else {
            setIsSelected(false);
        };
    }, [selectedPiece]);

    function handlePieceSelect() {
        if (!piece) {
            setSelectedPiece(null);
        } else {
            setSelectedPiece(piece.position);
        };
    };

    return (
        <div
            className={`${
                !isSelected ? 
                Math.ceil((index + 1) / 8) % 2 === 0
                    ? "even:bg-board-white odd:bg-board-black"
                    : "even:bg-board-black odd:bg-board-white" :
                "bg-board-active"
            } aspect-square relative`}
            data-position={position}
            onClick={handlePieceSelect}
        >
            <div className="w-10 h-10">
                {piece && 
                    <BoardPiece 
                        type={piece.type} 
                        color={piece.color} 
                    />
                }
            </div>
        </div>
    );
});

export default Square;
