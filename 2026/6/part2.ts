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
    console.log(
        "Target : dx12=",
        29 - 47,
        ", dy12=",
        59 - 30,
        ", dx13=",
        56 - 47,
        ", dy13=",
        35 - 30,
        ", dx23=",
        56 - 29,
        ", dy23=",
        35 - 59
    );

    const squareSize = Math.sqrt(Object.entries(graph).length);

    for (let k = 0; k < 8; k++) {
        const first = Object.entries(graph).filter(([key, value]) => value.size === 2)[Math.floor(k / 2)];
    
        const seen: number[] = [Number(first[0])];
        let current = Number(first[0]);

        for (let i = 0; i < squareSize; i++) {
            for (let j = 0; j < squareSize; j++) {
                if (i === 0 && j === 0) continue;

                if (i === 0) {
                    const n = [...graph[current]].filter((v) => graph[v].size <= 3 && !seen.includes(v));
                    const next = n.length > 1 ? n[k % 2] : n[0];
                    seen.push(next);
                    current = next;
                } else {
                    const top = seen[(i - 1) * squareSize + j];
                    const next = [...graph[top]].filter((v) => !seen.includes(v))[0];
                    seen.push(next);
                }
            }
        }

        const r: Record<number, [number, number]> = {}; 
        for (let i = 0; i < seen.length; i++) {
            const s = seen[i];
            if (s === 1 || s === 2 || s === 3 || s === 2026) {
                r[s] = [i % squareSize, Math.floor(i / squareSize)]
            }
        }

        console.log(
            "Actual : dx12=",
            r["2"][0] - r["1"][0],
            ", dy12=",
            r["2"][1] - r["1"][1],
            ", dx13=",
            r["3"][0] - r["1"][0],
            ", dy13=",
            r["3"][1] - r["1"][1],
            ", dx23=",
            r["3"][0] - r["2"][0],
            ", dy23=",
            r["3"][1] - r["2"][1],
            ", 2026={", r["2026"][0], ",", r["2026"][1], "}"
        );
    }

    console.log("Add delta...")
};

export default main;