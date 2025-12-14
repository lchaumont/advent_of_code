import { permutations, groupAndMapBy } from '../../lib/array-utils';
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

    peoples.add("ME");
    for (const p of [...peoples]) {
        cost.set(costKey(p, "ME"), 0)
        cost.set(costKey("ME", p), 0)
    }

    const dispositions = permutations([...peoples], true);
    console.log(dispositions.length)

    let max = 0;

    for (const d of dispositions) {
        let happiness = 0;

        for (let i = 0; i < d.length; i++) {
            const p1 = d[i];
            const p2 = d[i === d.length - 1 ? 0 : i + 1];

            happiness += cost.get(costKey(p1, p2))!;
            happiness += cost.get(costKey(p2, p1))!;
        }

        if (max < happiness) {
            max = happiness;
            console.log(d)
        }
    }

    return max;
};

export default main;
