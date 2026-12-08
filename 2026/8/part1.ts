import {reverseString} from "../../lib/string-utils";

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    const seed = lines[0].split(": ")[1];
    const passwordStart = Number(lines[1].split(": ")[1]);
    const passwordLength = Number(lines[2].split(": ")[1]);

    let fullPassword = seed;
    let n = 1;

    while (fullPassword.length < passwordStart + passwordLength) {
        const toAppend = fullPassword.slice(n - 1, 2 * n - 1);

        fullPassword += reverseString(toAppend);
        n++;
    }

    return fullPassword.slice(passwordStart - 1, passwordStart + passwordLength - 1);
};

export default main;
