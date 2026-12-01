import {extractNumbers2} from "../../lib/string-utils";

type Ingredient = {
    name: string;
    properties: number[];
};

const main = (input: string) => {
    const ingredients: Ingredient[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .map((line: string) => {
            const name = line.substring(0, line.indexOf(":"));
            const properties = extractNumbers2(line);
            return {name, properties};
        });

    for (const i of ingredients) {
        console.log(i);
    }
};

export default main;
