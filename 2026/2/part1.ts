const moves: Record<string, number> = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5
}

const numberOfMoves = Object.keys(moves).length;

const main = (input: string) => {
    const program: string[] = input
        .replaceAll("\r", "")
        .split("")
        .filter((line: string) => line.trim() !== "");
    
    let position = 0;
    let totalCost = 0;
    
    for (const instruction of program) {
        const nextPosition = moves[instruction];
        const cost = distance(position, nextPosition);
        
        position = nextPosition
        totalCost += cost;
    }
    
    return totalCost;
};

const distance = (currentPosition: number, nextPosition: number): number => {
    let cost = nextPosition - currentPosition;
    if (cost <= 0) cost += numberOfMoves;
    return cost;
}

export default main;