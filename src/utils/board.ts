import { Piece } from "~/types/piece-type";

export function positionsToMap(pieces: Piece[]) {
    return new Map<string, Piece>(pieces.map((p, index) => [`${p.position.x}.${p.position.y}`, p]))
};