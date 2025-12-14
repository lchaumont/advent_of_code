import {permutations} from "../../lib/array-utils";
const costKey = (p1: string, p2: string): string => {
    return p1 + "," + p2;
};

const main = (input: string) => {
    const peoples = new Set<string>();
    const cost = new Map<string, number>();

    input
        .replaceAll("\r", "")
        .replaceAll(".", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .forEach((line: string) => {
            const splitted = line.split(" ");
            const p1 = splitted[0];
            const p2 = splitted[splitted.length - 1];
            const verb = splitted[2];
            const c = parseInt(splitted[3]);

            cost.set(costKey(p1, p2), verb === "gain" ? c : -c);
            peoples.add(p1);
        });

    const dispositions = permutations([...peoples], true);

    let max = 0;

    for (const d of dispositions) {
        let happiness = 0;

        for (let i = 0; i < d.length; i++) {
            const p1 = d[i];
            const p2 = d[i === d.length - 1 ? 0 : i + 1];

            happiness += cost.get(costKey(p1, p2))!;
            happiness += cost.get(costKey(p2, p1))!;
        }

        max = Math.max(max, happiness);
    }

    return max;
};

export default main;
