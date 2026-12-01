const main = (input: string) => {
    const lines: number[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .map(Number);

    const map: Map<number, number> = new Map();

    for (const l of lines) {
        if (map.has(l)) map.set(l, map.get(l)! + 1);
        else map.set(l, 1);
    }

    return [...map]
        .sort(([v, l], [v2, l2]) => l - l2)
        .splice(0, 3)
        .reduce((acc, cur) => acc * cur[0], 1);
};

export default main;