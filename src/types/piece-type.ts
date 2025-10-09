export type PieceType =
    | "pawn"
    | "rook"
    | "knight"
    | "bishop"
    | "queen"
    | "king";

export type PieceColor = "white" | "black";

export type Position = {
    x: 0|1|2|3|4|5|6|7,
    y: 0|1|2|3|4|5|6|7
};

export type Move = {
    id: string,
    from: Position,
    to: Position,
    moveNumber: Position,
    capturedPiece?: PieceType,
    promotion?: PieceType
};

export type Piece = {
    position: Position,
    type: PieceType,
    color: PieceColor,
    moveHistory: Move[]
};