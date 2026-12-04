
const main = (input: string) => {
    const line: string = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .reduce((acc, cur) => acc + cur);

    let sequence = "";

    OUTER: for (let i = 0; i < line.length; i++) {
        const newChar = line[i];
        sequence += newChar;

        for (let j = 0; j < sequence.length; j++) {
            const char = sequence[j];
            if (char === "?") {
                let foundSubstitute: string | null = null;
                for (let k = j + sequence.length; k < line.length; k += sequence.length) {
                    const next = line[k];
                    if (next !== "?") {
                        if (foundSubstitute === null) foundSubstitute = next;
                        else if (next != foundSubstitute) {
                            // console.log("Skipping sequence ", sequence, " cause [next=]", next, " [foundSubstitute=]", foundSubstitute)
                            continue OUTER;
                        }
                    }
                }
            } else {
                for (let k = j + sequence.length; k < line.length; k += sequence.length) {
                    const next = line[k];
                    if (next !== "?" && next !== char) {
                        // console.log("Skipping sequence ", sequence, " cause [next!=]", char)
                        continue OUTER;
                    }
                }
            }
        }

        return sequence.length;
    }
};

export default main;
