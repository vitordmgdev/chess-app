export type PieceType = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";

export type PieceColor = "white" | "black";

export type Piece = {
    position: string;
    type: PieceType;
    color: PieceColor;
};

export const initialBoard = [
  // Peças pretas
  { position: "a8", type: "rook", color: "black" },
  { position: "b8", type: "knight", color: "black" },
  { position: "c8", type: "bishop", color: "black" },
  { position: "d8", type: "queen", color: "black" },
  { position: "e8", type: "king", color: "black" },
  { position: "f8", type: "bishop", color: "black" },
  { position: "g8", type: "knight", color: "black" },
  { position: "h8", type: "rook", color: "black" },

  { position: "a7", type: "pawn", color: "black" },
  { position: "b7", type: "pawn", color: "black" },
  { position: "c7", type: "pawn", color: "black" },
  { position: "d7", type: "pawn", color: "black" },
  { position: "e7", type: "pawn", color: "black" },
  { position: "f7", type: "pawn", color: "black" },
  { position: "g7", type: "pawn", color: "black" },
  { position: "h7", type: "pawn", color: "black" },

  // Peças brancas
  { position: "a2", type: "pawn", color: "white" },
  { position: "b2", type: "pawn", color: "white" },
  { position: "c2", type: "pawn", color: "white" },
  { position: "d2", type: "pawn", color: "white" },
  { position: "e2", type: "pawn", color: "white" },
  { position: "f2", type: "pawn", color: "white" },
  { position: "g2", type: "pawn", color: "white" },
  { position: "h2", type: "pawn", color: "white" },

  { position: "a1", type: "rook", color: "white" },
  { position: "b1", type: "knight", color: "white" },
  { position: "c1", type: "bishop", color: "white" },
  { position: "d1", type: "queen", color: "white" },
  { position: "e1", type: "king", color: "white" },
  { position: "f1", type: "bishop", color: "white" },
  { position: "g1", type: "knight", color: "white" },
  { position: "h1", type: "rook", color: "white" },
] as Piece[];