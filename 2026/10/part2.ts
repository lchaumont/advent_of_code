import {Grid} from "../../lib/Grid";

type Position = {
    row: number;
    col: number;
};

type Path = {
    positions: Position[];
    cost: number;
};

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
            const grid = new Grid<string>(height, width, ".");

            for (let i = 0; i < height; i++) {
                const line = s[i];
                for (let j = 0; j < width; j++) {
                    grid.setCellValue(i, j, line[j]);
                }
            }

            return grid;
        });

    const positionToKey = (p: Position): number => p.row * 1000 + p.col;

    const positionsToKey = (ps: Position[]): string => ps.map(positionToKey).join(";");

    let result = 1;
    for (const r of regions) {
        const initialPositionsOfRobots = r.searchIndexes((v) => v === "@");
        const positionsOfShelters = r.searchIndexes((v) => v === "S");

        // --- Build for each couple of shelter a map of <position (key), cost to reach S> ---
        const costs: Array<Map<number, number>> = [];
        const dfsCost = (
            robotNumber: number,
            position: Position,
            previousPosition: Position | null,
            currentCost: number
        ) => {
            costs[robotNumber].set(positionToKey(position), currentCost);

            const neighbors = r.getNeighborsIndex(position.row, position.col).filter(([row, col]) => {
                return (
                    (previousPosition === null || col !== previousPosition.col || row !== previousPosition.row) &&
                    r.getCellValue(row, col) !== "#"
                );
            });

            if (neighbors.length === 0) return;

            neighbors.forEach(([row, col]) => {
                dfsCost(robotNumber, {row, col}, position, currentCost + 1);
            });
        };

        for (let i = 0; i < positionsOfShelters.length; i++) {
            const positionsOfShelter = positionsOfShelters[i];
            costs[i] = new Map<number, number>();
            dfsCost(i, {row: positionsOfShelter[0], col: positionsOfShelter[1]}, null, 0);
        }

        // console.log(costs)

        // --- Find best path ---
        let seenPaths: Map<string, number> = new Map();

        const dfs = (
            positions: Position[],
            countOfMoves: number,
            currentMin: number,
            nextMove: Move
        ): number | null => {
            // console.log(positions, countOfMoves, currentMin, Move[nextMove])
            if (positions.every(({row, col}) => r.getCellValue(row, col) === "S")) return countOfMoves;

            if (countOfMoves >= currentMin) return null;

            // Apply next move
            const nextPositions: Position[] = [];
            for (let i = 0; i < positions.length; i++) {
                const p = positions[i];

                if (nextMove === Move.UP) {
                    if (r.getCellValue(p.row - 1, p.col) !== "#") {
                        const nextPosition = {...p, row: p.row - 1};
                        if (costs[i].get(positionToKey(nextPosition))! + countOfMoves + 1 >= currentMin) return null;
                        nextPositions.push(nextPosition);
                    } else nextPositions.push(p);
                } else if (nextMove === Move.DOWN) {
                    if (r.getCellValue(p.row + 1, p.col) !== "#") {
                        const nextPosition = {...p, row: p.row + 1};
                        if (costs[i].get(positionToKey(nextPosition))! + countOfMoves + 1 >= currentMin) return null;
                        nextPositions.push(nextPosition);
                    } else nextPositions.push(p);
                } else if (nextMove === Move.LEFT) {
                    if (r.getCellValue(p.row, p.col - 1) !== "#") {
                        const nextPosition = {...p, col: p.col - 1};
                        if (costs[i].get(positionToKey(nextPosition))! + countOfMoves + 1 >= currentMin) return null;
                        nextPositions.push(nextPosition);
                    } else nextPositions.push(p);
                } else if (nextMove === Move.RIGHT) {
                    if (r.getCellValue(p.row, p.col + 1) !== "#") {
                        const nextPosition = {...p, col: p.col + 1};
                        if (costs[i].get(positionToKey(nextPosition))! + countOfMoves + 1 >= currentMin) return null;
                        nextPositions.push(nextPosition);
                    } else nextPositions.push(p);
                }
            }

            // console.log(nextPositions);
            // console.log("--")

            // If position is already seen, then it's not optimized
            const cacheKey = positionsToKey(nextPositions);
            if (seenPaths.has(cacheKey)) {
                const alreadyKnownCost: number = seenPaths.get(cacheKey)!;
                if (alreadyKnownCost <= countOfMoves) {
                    return null;
                }
            }

            seenPaths.set(cacheKey, countOfMoves);

            const nextMoves: Move[] = [Move.UP, Move.DOWN, Move.LEFT, Move.RIGHT];

            let localMin = currentMin;
            for (const nm of nextMoves) {
                const res = dfs(nextPositions, countOfMoves + 1, localMin, nm);
                if (res !== null && res < localMin) {
                    localMin = res;
                }
            }
            return localMin;
        };

        const initialPositions = initialPositionsOfRobots.map(([row, col]): Position => ({row, col}));

        let max = [...costs].reduce((acc, cur) => {
            const localMax = Math.max(...cur.values());
            return localMax > acc ? localMax : acc;
        }, 0);

        let byRegion = max;

        while (max === byRegion) {
            max += 5;

            seenPaths = new Map();
            byRegion = Math.min(
                ...[Move.DOWN, Move.RIGHT].map((m) => {
                    const l = dfs(initialPositions, 0, max, m);
                    return l === null ? max : l;
                })
            );
        }

        console.log(byRegion);
        result *= byRegion;
    }

    return result;
};

export default main;
