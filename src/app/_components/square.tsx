"use client";

import { Piece } from "../data/initial-board";
import BoardPiece from "./piece";

interface SquareProps {
    index: number;
    getPiece: (position: string) => Piece | undefined;
}

const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];

const Square = ({ index, getPiece }: SquareProps) => {
    const column = index % 8;
    const row = Math.ceil((index + 1) / 8);

    const piece = getPiece(`${columns[column]}${row}`);

    return (
        <div
            className={`${
                row % 2 !== 0
                    ? "even:bg-board-white odd:bg-board-black"
                    : "even:bg-board-black odd:bg-board-white"
            } aspect-square`}
            onClick={() => console.log(piece?.position)}
        >
            <div className="w-10 h-10">
                {piece && (
                    <BoardPiece 
                        type={piece.type} 
                        color={piece.color} 
                    />
                )}
            </div>
        </div>
    );
};

export default Square;
