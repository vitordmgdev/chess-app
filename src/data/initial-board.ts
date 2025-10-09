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

export const initialBoard = [
    {
        position: {
            x: 0,
            y: 7
        },
        type: "rook",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 1,
            y: 7
        },
        type: "knight",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 2,
            y: 7
        },
        type: "bishop",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 3,
            y: 7
        },
        type: "queen",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 4,
            y: 7
        },
        type: "king",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 5,
            y: 7
        },
        type: "bishop",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 6,
            y: 7
        },
        type: "knight",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 7,
            y: 7
        },
        type: "rook",
        color: "black",
        moveHistory: [],
    },

    {
        position: {
            x: 0,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 1,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 2,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 3,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 4,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 5,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 6,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 7,
            y: 6
        },
        type: "pawn",
        color: "black",
        moveHistory: [],
    },
    {
        position: {
            x: 0,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 1,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 2,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 3,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 4,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 5,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 6,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 7,
            y: 1
        },
        type: "pawn",
        color: "white",
        moveHistory: [],
    },

    {
        position: {
            x: 0,
            y: 0
        },
        type: "rook",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 1,
            y: 0
        },
        type: "knight",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 2,
            y: 0
        },
        type: "bishop",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 3,
            y: 0
        },
        type: "queen",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 4,
            y: 0
        },
        type: "king",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 5,
            y: 0
        },
        type: "bishop",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 6,
            y: 0
        },
        type: "knight",
        color: "white",
        moveHistory: [],
    },
    {
        position: {
            x: 7,
            y: 0
        },
        type: "rook",
        color: "white",
        moveHistory: [],
    },
] as Piece[];
