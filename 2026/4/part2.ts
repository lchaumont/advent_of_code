import { generateVariations, removeDuplicates } from '../../lib/array-utils';

const main = (input: string) => {
    const line: string = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .reduce((acc, cur) => acc + cur);

    let sequence = "";
    const chars = ['r', 'o', 'y', 'g', 'b', 'v'];

    const test = (seq: string): boolean => {
        const variations = generateVariations(seq, "?", chars);
            console.log(seq, variations.length);

        for (let j = 0; j < variations.length; j++) {
            const v = variations[j];

            for (let i = v.length; i < line.length; i++) {
                if (line[i] !== "?" && v[i % v.length] !== line[i]) {
                    return false;
                }
            }
        }

        return true;
    }

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        sequence += char;
        if (test(sequence)) return sequence.length;
    }
};

export default main;