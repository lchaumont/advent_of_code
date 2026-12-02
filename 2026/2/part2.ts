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
    
    
};

const distance = (currentPosition: number, nextPosition: number): number => {
    let cost = nextPosition - currentPosition;
    if (cost <= 0) cost += numberOfPositions;
    return cost;
};

export default main;