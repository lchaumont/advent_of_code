import { resolveTypeReferenceDirective } from "typescript";

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    const seed = lines[0].split(": ")[1];
    const passwordStart = Number(lines[1].split(": ")[1]) + 100000000000000;
    const passwordLength = Number(lines[2].split(": ")[1]);

    // La somme des entiers de 1 à X => S = X * (X + 1) / 2
    // Ici, il faut que S, qui est le nombre de caractère générés soit >= (passwordStart + passwordLength) - seed.length
    // X = (-1 + sqrt(1 + 8 * S)) / 2

    const whichLetterAmI = (index: number): string => {
        // A quel étape ai-je était généré ?
        const step = index - seed.length < 0 ? 0 : (((-1 + Math.sqrt(1 + 8 * (index - seed.length))) / 2) % 1 === 0 ? ((-1 + Math.sqrt(1 + 8 * (index - seed.length))) / 2) + 1 : Math.ceil((-1 + Math.sqrt(1 + 8 * (index - seed.length))) / 2));
        if (step === 0) return seed[index];

        // A l'étape précendente, combien de caractère ont, au total, été généré ?
        const previousStep = step - 1;
        const generatedPreviousStep = (Math.pow(previousStep, 2) + previousStep) / 2;

        // Je suis à l'index ... de mon step
        const at = index - (generatedPreviousStep + seed.length);

        // Je proviens donc de ...
        const from = (2 * step - 1) - at - 1;
        return whichLetterAmI(from);
    }

    let answer = "";

    for (let i = passwordStart - 1; i < passwordStart + passwordLength - 1; i++) {
        answer += whichLetterAmI(i);
    }

    return answer;
};

export default main;
