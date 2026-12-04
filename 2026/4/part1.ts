import { generateVariations, removeDuplicates } from '../../lib/array-utils';

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    let totalNumberOfInstructions = 0;

    for (const l of lines) {
        const distinctLetter = l.split("").reduce((acc, cur) => {
            if (cur !== "?") acc.add(cur);
            return acc;
        }, new Set<string>());
        
        if (distinctLetter.size <= 1) {
            totalNumberOfInstructions++;
            continue;
        }

        const hasQuestionMarks = l.includes("?");
        if (hasQuestionMarks) {
            // Generate all combinations by replace '?' with letters of the line and an added char '|', in case it's more optimized.
            const variations = generateVariations(l, "?", [...distinctLetter, '|']);
            totalNumberOfInstructions += variations.reduce((acc, cur) => {
                const cost = getCost(cur);
                if (cost < acc) return cost;
                return acc;
            }, Infinity);
        } else {
            totalNumberOfInstructions += getCost(l);
        }
    }

    return totalNumberOfInstructions;
};

const getCost = (input: string): number => {
    if (input.includes("?")) {
        throw new Error("Replace ? first pls");
    }

    let sequence = "";

    for (let i = 0; i < input.length; i++) {
        sequence += input[i];
        const printed = sequence.repeat(Math.ceil(input.length / sequence.length));
        if (printed.startsWith(input)) return sequence.length;
    }

    return input.length;
}

export default main;