import { Grid } from "../../lib/Grid";

type Position = {
    row: number,
    col: number
}

const main = (input: string) => {
    const regions: Grid<string>[] = input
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

    let result = 1;
    for (const r of regions) {
        const initialPositionsOfRobots = r.searchIndexes((v) => v === "@");

        const dfs = (position: Position, path: Position[]): number | null => {
            if (r.getCellValue(position.col, position.row) === "S") return path.length;

            const neighbors = r
                .getNeighborsIndex(position.col, position.row)
                .filter(([ny, nx]) => {
                    return (ny !== position.row || nx !== position.col) && 
                           (path.length === 0 || ny !== path[path.length - 1].col || nx !== path[path.length - 1].row) &&
                            r.getCellValue(ny, nx) !== "#";
                });

            if (neighbors.length === 0) return null;
            
            return Math.min(...neighbors.map(([ny, nx]) => {
                const l = dfs({col: ny, row: nx}, [...path, position]);
                return l === null ? Infinity : l;
            }));
        }

        let sumByRegion = 0;
        for (const [col, row] of initialPositionsOfRobots) {
            const pathLength = dfs({row, col}, []);
            if (pathLength === null || pathLength === Infinity) throw new Error("Not found for " + {row, col})
            sumByRegion += pathLength
        }
        result *= sumByRegion;
    }

    return result;
};

export default main;