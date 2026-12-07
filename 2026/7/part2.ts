const REG_AT = /([A-Z]+) is at (\d+),(\d+)/;
const REG_DELTA = /([A-Z]+) is ([+|-]\d+),([+|-]\d+) from ([A-Z]+)/;
const REG_BETWEEN = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;

type Position = {x: number, y: number};

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    const positions: Record<string, {
        position?: Position
        delta?: {from: string, dx: number, dy: number}
        between?: {n1: string, n2: string}
    }> = {};

    for (const l of lines) {
        const atExec = REG_AT.exec(l);
        if (atExec !== null) {
            const node = atExec[1];
            const x = Number(atExec[2]);
            const y = Number(atExec[3]);
            positions[node] = {position: {x, y}};
        } else {
            const deltaExec = REG_DELTA.exec(l);
            if (deltaExec !== null) {
                const node = deltaExec[1];
                const dx = Number(deltaExec[2]);
                const dy = Number(deltaExec[3]);
                const from = deltaExec[4];
                positions[node] = (positions[node] ?? {}) && {delta: {from, dx, dy}};
                positions[from] = (positions[from] ?? {}) && {delta: {from: node, dx: -dx, dy: -dy}};
            } else {
                const betweenExec = REG_BETWEEN.exec(l);
                if (betweenExec !== null) {
                    const node = betweenExec[1];
                    const n1 = betweenExec[2];
                    const n2 = betweenExec[3];
                    positions[node] = {between: {n1, n2}};
                } else {
                    throw new Error("None regex match for " + l);
                }
            }
        }
    }

    const getPosition = (node: string): Position => {
        //console.log("getPosition", node);
        if (positions[node].position !== undefined) return positions[node].position;

        if (positions[node].delta !== undefined) {
            const {from, dx, dy} = positions[node].delta;
            const fromPosition = getPosition(from);

            positions[node].position = {
                x: fromPosition.x + dx,
                y: fromPosition.y + dy,
            };
            return positions[node].position;
        }

        if (positions[node].between !== undefined) {
            const {n1, n2} = positions[node].between;
            const n1Position = getPosition(n1);
            const n2Position = getPosition(n2);

            positions[node].position = {
                x: (n1Position.x + n2Position.x) / 2,
                y: (n1Position.y + n2Position.y) / 2,
            };
            return positions[node].position;
        }

        throw new Error("Not processed : " + node);
    };

    console.log(positions["SCD"])
    console.log(positions["KRBG"])
    console.log(getPosition("X"));
};

export default main;