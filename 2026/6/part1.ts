const main = (input: string) => {
    const lines: Record<number, number[]> = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .map((line): [number, number[]] => {
            const [l, r] = line.split("-");
            return [Number(l), r.split(",").map(Number)]
        })
        .reduce((acc, cur) => {
            acc[cur[0]] = cur[1];
            return acc;
        }, {} as Record<number, number[]>);

    const graph: Record<number, Set<number>> = {};

    const setGraphValue = (n1: number, n2: number) => {
        const c1 = graph[n1] ?? new Set<number>();
        c1.add(n2);
        graph[n1] = c1;

        const c2 = graph[n2] ?? new Set<number>();
        c2.add(n1);
        graph[n2] = c2;
    }

    for (const [key, value] of Object.entries(lines)) {
        for (const v of value) setGraphValue(Number(key), v);
    }

    // --------------------

    const squareSize = Math.sqrt(Object.entries(graph).length);
    const first = Object.entries(graph).filter(([key, value]) => value.size === 2)[0];
    
    const seen: number[] = [Number(first[0])];
    let current = Number(first[0]);

    for (let i = 0; i < squareSize; i++) {
        for (let j = 0; j < squareSize; j++) {
            if (i === 0 && j === 0) continue;

            if (i === 0) {
                const next = [...graph[current]].filter((v) => graph[v].size <= 3 && !seen.includes(v))[0];
                seen.push(next);
                current = next;
            } else {
                const top = seen[(i - 1) * squareSize + j];
                const next = [...graph[top]].filter((v) => !seen.includes(v))[0];
                seen.push(next);
            }
        }
    }

    return seen[Math.floor(squareSize / 2) * squareSize + Math.floor(squareSize / 2)];
};

export default main;