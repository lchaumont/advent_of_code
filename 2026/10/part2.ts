import { Grid } from "../../lib/Grid";

type Position = {
    row: number,
    col: number
}

type Path = {
    positions: Position[],
    cost: number
}

enum Move {
    UP,
    DOWN,
    LEFT,
    RIGHT,
}

const main = (input: string) => {
    let regions: Grid<string>[] = input
        .replaceAll("\r", "")
        .split("\n\n")
        .map((r) => {
            const s = r.split("\n");
            const width = s[0].length;
            const height = s.length;
            const grid = new Grid<string>(height, width, '.');

            for (let i = 0; i < height; i++) {
                const line = s[i];
                for (let j = 0; j < width; j++) {
                    grid.setCellValue(i, j, line[j]);
                }
            }

            return grid;
        });

    const toKey = (ps: Position[]): string => ps.map(p => `${p.row},${p.col}`).join(";");

    const samePosition = (a: Position, b: Position): boolean => a.row === b.row && a.col === b.col;

    const samePositions = (a: Position[], b: Position[]): boolean => a.length === b.length && a.every((p, i) => samePosition(p, b[i]));

    let result = 1;
    regions = [regions[2]];
    for (const r of regions) {
        const initialPositionsOfRobots = r.searchIndexes((v) => v === "@");
        let seenPaths: Map<string, number> = new Map();

        const dfs = (positions: Position[], countOfMoves: number, currentMin: number, nextMove: Move): number | null => {
            // console.log(positions, countOfMoves, currentMin, Move[nextMove])
            if (positions.every(({row, col}) => r.getCellValue(row, col) === "S")) return countOfMoves;

            if (countOfMoves >= currentMin) return null;
            // if (countOfMoves >= 25) return null;

            // Apply next move
            const nextPositions: Position[] = [];
            for (const p of positions) {
                if (nextMove === Move.UP) {
                    if (r.getCellValue(p.row - 1, p.col) !== "#") nextPositions.push({...p, row: p.row - 1})
                    else nextPositions.push(p)
                } else if (nextMove === Move.DOWN) {
                    if (r.getCellValue(p.row + 1, p.col) !== "#") nextPositions.push({...p, row: p.row + 1})
                    else nextPositions.push(p)
                } else if (nextMove === Move.LEFT) {
                    if (r.getCellValue(p.row, p.col - 1) !== "#") nextPositions.push({...p, col: p.col - 1})
                    else nextPositions.push(p)
                } else if (nextMove === Move.RIGHT) {
                    if (r.getCellValue(p.row, p.col + 1) !== "#") nextPositions.push({...p, col: p.col + 1})
                    else nextPositions.push(p)
                }
            }

            // console.log(nextPositions);
            // console.log("--")

            // If position is already seen, then it's not optimized
            // const alreadySeen = seenPositions.has(toKey(nextPositions));
            const cacheKey = toKey(nextPositions);
            if (seenPaths.has(cacheKey)) {
                const alreadyKnownCost: number = seenPaths.get(cacheKey)!;
                if (alreadyKnownCost <= countOfMoves) {
                    return null;
                }
            }

            seenPaths.set(cacheKey, countOfMoves)

            let nextMoves: Move[] = [];
            if (nextMove === Move.UP) nextMoves = [Move.UP, Move.LEFT, Move.RIGHT];
            else if (nextMove === Move.DOWN) nextMoves = [Move.DOWN, Move.LEFT, Move.RIGHT];
            else if (nextMove === Move.LEFT) nextMoves = [Move.LEFT, Move.UP, Move.DOWN];
            else if (nextMove === Move.RIGHT) nextMoves = [Move.RIGHT, Move.UP, Move.DOWN];

            // if (countOfMoves === 0) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 1) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 2) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 3) nextMoves = [Move.DOWN];
            // if (countOfMoves === 4) nextMoves = [Move.LEFT];
            // if (countOfMoves === 5) nextMoves = [Move.LEFT];
            // if (countOfMoves === 6) nextMoves = [Move.LEFT];
            // if (countOfMoves === 7) nextMoves = [Move.LEFT];
            // if (countOfMoves === 8) nextMoves = [Move.DOWN];
            // if (countOfMoves === 9) nextMoves = [Move.DOWN];
            // if (countOfMoves === 10) nextMoves = [Move.DOWN];
            // if (countOfMoves === 11) nextMoves = [Move.DOWN];
            // if (countOfMoves === 12) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 13) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 14) nextMoves = [Move.UP];
            // if (countOfMoves === 15) nextMoves = [Move.UP];
            // if (countOfMoves === 16) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 17) nextMoves = [Move.RIGHT];
            // if (countOfMoves === 18) nextMoves = [Move.DOWN];
            // if (countOfMoves === 19) nextMoves = [Move.DOWN];

            // TODO : Passer seenPositions sur un nouveau type où il garde pour chaque position le cout associé et le rendre global ?
            // Si je trouve une position déjà vu, mais avec un cout supérieur ou égal, on cut.

            /*
            return Math.min(...nextMoves.map((m) => {
                const l = dfs(nextPositions, countOfMoves + 1, currentMin, m, [...seenPositions, nextPositions])
                return l === null ? Infinity : l;
            }));*/

            let localMin = currentMin;
            for (const nm of nextMoves) {
                const r = dfs(nextPositions, countOfMoves + 1, localMin, nm);
                if (r !== null && r < localMin) {
                    localMin = r;
                    // seenPaths = seenPaths.filter(s => s.cost <= localMin);
                }
            }
            return localMin;
        }

        const initialPositions = initialPositionsOfRobots.map(([row, col]): Position => ({row, col}));
        // const initialSeenPositions = new Set<string>();
        // initialSeenPositions.add(toKey(initialPositions));

        const byRegion = Math.min(...[Move.DOWN, Move.RIGHT].map((m) => {
            const l = dfs(initialPositions, 0, Infinity, m)
            return l === null ? Infinity : l;
        }));

        console.log(byRegion)

        result *= byRegion;
    }

    return result;
};

export default main;