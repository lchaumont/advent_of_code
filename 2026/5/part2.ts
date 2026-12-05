const main = (input: string) => {
    const buttons: string[] = input
        .replaceAll("\r", "")
        .replaceAll("[", "")
        .replaceAll("]", "")
        .split(" ");

    const found = new Set<number>(); 

    const dfs = (currentValue: number) => {
        // console.log("[", currentValue, "][", remainingPush, "]");
        if (found.has(currentValue)) return;
        found.add(currentValue);

        for (let i = 0; i < buttons.length; i++) {
            const b = buttons[i];
            let next: number | undefined;

            if (b.startsWith("*")) {
                next = multiplies(currentValue, Number(b.substring(1)));
            } else if (b.startsWith("/")) {
                next = divides(currentValue, Number(b.substring(1)));
            } else if (b.includes("->")) {
                const [l, r] = b.split("->");
                next = replaces(currentValue, Number(l), Number(r));
            } else if (b === "oct") {
                next = oct(currentValue);
            } else if (b === "bksp") {
                next = bksp(currentValue);
            } else {
                next = appends(currentValue, Number(b));
            }

            dfs(next);
        }
    }

    dfs(0);

    console.log([...found].map(Number).sort((a, b) => a - b))
    return [...found].reduce((acc, cur) => acc + cur, 0);
};

const appends = (currentValue: number, withNumber: number): number => {
    if (currentValue === 0) return withNumber;
    const r = Number(currentValue.toString() + withNumber.toString());
    if (r > 9999) return currentValue;
    return r; 
}

const multiplies = (currentValue: number, withValue: number): number => {
    const r = currentValue * withValue;
    if (r > 9999) return currentValue;
    return r; 
}

const divides = (currentValue: number, withValue: number): number => {
    return Math.floor(currentValue / withValue);
}

const replaces = (currentValue: number, replacedNumber: number, replacementNumber: number): number => {
    return Number(currentValue.toString().replaceAll(replacedNumber.toString(), replacementNumber.toString()));
}

const oct = (currentValue: number): number => {
    const r = Number(currentValue.toString(8));
    if (r > 9999) return currentValue;
    return r;
}

const bksp = (currentValue: number): number => {
    return Number(currentValue.toString().substring(0, currentValue.toString().length - 1));
}

export default main;