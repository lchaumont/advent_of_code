import {Grid, Position} from "../../lib/Grid_v2";

const WALL = "#";
const ROBOT = "@";
const SHELTER = "S";

// Distance "impossible" : assez grande pour ne jamais être choisie si une alternative existe,
// assez petite pour ne pas casser l'arithmétique de l'algorithme hongrois.
const UNREACHABLE = 1e9;

const main = (input: string): number => {
    const regions = input
        .replaceAll("\r", "")
        .trim()
        .split("\n\n")
        .map((r) => Grid.fromString(r));

    return regions.map(solveRegion).reduce((acc, v) => acc * v, 1);
};

/**
 * Coût minimal d'une affectation lignes (robots) -> colonnes (abris), chaque colonne utilisée au plus une fois.
 * Algorithme hongrois, O(n²·m). Nécessite n <= m (autant ou plus d'abris que de robots).
 */
const minAssignmentCost = (cost: number[][]): number => {
    const n = cost.length;
    if (n === 0) return 0;
    const m = cost[0].length;
    if (n > m) return Infinity;

    // Indices à partir de 1 ; la ligne/colonne 0 sert de sentinelle.
    const u = new Array<number>(n + 1).fill(0);
    const v = new Array<number>(m + 1).fill(0);
    const matchedRow = new Array<number>(m + 1).fill(0); // matchedRow[j] = ligne affectée à la colonne j
    const way = new Array<number>(m + 1).fill(0);

    for (let i = 1; i <= n; i++) {
        matchedRow[0] = i;
        let j0 = 0;
        const minv = new Array<number>(m + 1).fill(Infinity);
        const used = new Array<boolean>(m + 1).fill(false);

        do {
            used[j0] = true;
            const i0 = matchedRow[j0];
            let delta = Infinity;
            let j1 = 0;
            for (let j = 1; j <= m; j++) {
                if (used[j]) continue;
                const cur = cost[i0 - 1][j - 1] - u[i0] - v[j];
                if (cur < minv[j]) {
                    minv[j] = cur;
                    way[j] = j0;
                }
                if (minv[j] < delta) {
                    delta = minv[j];
                    j1 = j;
                }
            }
            for (let j = 0; j <= m; j++) {
                if (used[j]) {
                    u[matchedRow[j]] += delta;
                    v[j] -= delta;
                } else minv[j] -= delta;
            }
            j0 = j1;
        } while (matchedRow[j0] !== 0);

        do {
            const j1 = way[j0];
            matchedRow[j0] = matchedRow[j1];
            j0 = j1;
        } while (j0 !== 0);
    }

    let total = 0;
    for (let j = 1; j <= m; j++) {
        if (matchedRow[j] !== 0) total += cost[matchedRow[j] - 1][j - 1];
    }
    return total;
};

const solveRegion = (grid: Grid<string>): number => {
    const robots: Position[] = grid.findAll((v) => v === ROBOT);
    const shelters: Position[] = grid.findAll((v) => v === SHELTER);

    // Un BFS par robot : distance réelle (murs inclus) vers chaque case.
    const cost: number[][] = robots.map((robot) => {
        const distances = grid.distancesFrom([robot], (v) => v !== WALL);
        return shelters.map((shelter) => distances.get(shelter) ?? UNREACHABLE);
    });

    const total = minAssignmentCost(cost);
    return total >= UNREACHABLE ? Infinity : total;
};

export default main;
