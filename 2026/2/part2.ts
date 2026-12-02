import { resolveTypeReferenceDirective } from "typescript";

const positions: Record<string, number> = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
};

const numberOfPositions = Object.keys(positions).length;

const main = (input: string) => {
    const program: string[] = input
        .replaceAll("\r", "")
        .split("")
        .filter((line: string) => line.trim() !== "");

    const grouped: Record<string, number> = {};
    for (const instruction of program) {
        grouped[instruction] = (grouped[instruction] ?? 0) + 1;
    }
    
    let position = 0;
    let totalCost = 0;
    const done = new Set<string>();

    for (let i = 0; i < Object.keys(grouped).length; i++) {
        const max = Object.keys(grouped)
            .filter((p) => !done.has(p))
            .reduce((p, c) => {
                const d1 = distance(position, positions[p]); 
                const d2 = distance(position, positions[c]); 
                return d1 > d2 ? p : c;
            });
        
        totalCost += distance(position, positions[max]) + (grouped[max] - 1) * numberOfPositions;
        position = positions[max];

        done.add(max);
    }
    
    return totalCost;
};

const distance = (currentPosition: number, nextPosition: number): number => {
    let cost = nextPosition - currentPosition;
    if (cost <= 0) cost += numberOfPositions;
    return cost;
};

export default main;