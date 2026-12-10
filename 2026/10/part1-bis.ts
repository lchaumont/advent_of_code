import {Grid, Position} from "../../lib/Grid_v2";

const samePosition = (a: Position, b: Position | null): boolean => b !== null && a.row === b.row && a.col === b.col;

const main = (input: string): number => {
    const regions: Grid<string>[] = input
        .replaceAll("\r", "")
        .trim()
        .split("\n\n")
        .map((r) => Grid.fromString(r));

    let result = 1;
    for (const region of regions) {
        const robots = region.findAll((v) => v === "@");

        // Longueur du plus court chemin depuis `position` jusqu'à un abri (Infinity si aucun).
        const dfs = (position: Position, previous: Position | null, steps: number): number => {
            if (region.get(position) === "S") return steps;

            const neighbors = region
                .neighbors(position)
                .filter((n) => !samePosition(n, previous) && region.get(n) !== "#");

            // Math.min() sans argument vaut Infinity : impasse = chemin infini.
            return Math.min(...neighbors.map((n) => dfs(n, position, steps + 1)));
        };

        let sumByRegion = 0;
        for (const robot of robots) {
            const pathLength = dfs(robot, null, 0);
            if (pathLength === Infinity) throw new Error("Not found for " + JSON.stringify(robot));
            sumByRegion += pathLength;
        }
        result *= sumByRegion;
    }

    return result;
};

export default main;
