const REGEX_EXTRACT = /acc = (-?\w+) ([+|-]) (-?\w+)( if acc ([<|>]) (-?\w+))?/;

type LINE = {
    operand1: "acc" | number;
    operator: "+" | "-";
    operand2: "acc" | number;
    comparator: "<" | ">";
    operand3: number;
}

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    let acc: number = 2026;

    for (let i = lines.length - 1; i >= 0; i--) {
        const execution = REGEX_EXTRACT.exec(l);
        if (!execution) throw new Error("Invalid regex for " + l);

        const [_, operand1, operation, operand2, __, comparator, operand3] = execution;

        if (comparator !== undefined && operand3 !== undefined) {
            if (comparator === "<" && acc >= Number(operand3)) continue;
            else if (comparator === ">" && acc <= Number(operand3)) continue;
        }

        if (operation === "+") {
            acc = (operand1 === "acc" ? acc : Number(operand1)) + (operand2 === "acc" ? acc : Number(operand2));
        } else if (operation === "-") {
            acc = (operand1 === "acc" ? acc : Number(operand1)) - (operand2 === "acc" ? acc : Number(operand2));
        }
    }

    return acc;
};

export default main;