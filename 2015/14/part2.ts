import {extractNumbers} from "../../lib/string-utils";

type Ship = {
    name: string;
    speed: number;
    mouvementTime: number;
    restTime: number;
};

const raceDuration = 2503;

const main = (input: string) => {
    const ships: Ship[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .map((line: string): Ship => {
            const name = line.substring(0, line.indexOf(" "));
            const [speed, mouvementTime, restTime] = extractNumbers(line);
            return {name, speed, mouvementTime, restTime};
        });

    const scores: Record<string, number> = {};

    const positionAt = (ship: Ship, time: number): number => {
        const cycleTime = ship.mouvementTime + ship.restTime;
        const cycleIterations = Math.floor(time / cycleTime);
        const remainingTime = time % cycleTime;

        if (remainingTime < ship.mouvementTime) {
            return cycleIterations * ship.mouvementTime * ship.speed + remainingTime * ship.speed;
        } else {
            return (cycleIterations + 1) * ship.mouvementTime * ship.speed;
        }
    };

    for (let i = 1; i < raceDuration; i++) {
        let leaders: string[] = [];
        let max = 0;

        for (const s of ships) {
            const position = positionAt(s, i);

            if (position > max) {
                max = position;
                leaders = [s.name];
            } else if (position === max) {
                leaders.push(s.name);
            }
        }

        for (const l of leaders) {
            scores[l] = (scores[l] ?? 0) + 1;
        }
    }

    return Math.max(...Object.values(scores));
};

export default main;
