import {extractNumbers} from "../../lib/string-utils";

type Ship = {
    name: string;
    speed: number;
    mouvementTime: number;
    restTime: number;
};

const raceDuration = 2503;

const main = (input: string) => {
    return input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "")
        .map((line: string): Ship => {
            const name = line.substring(0, line.indexOf(" "));
            const [speed, mouvementTime, restTime] = extractNumbers(line);
            return {name, speed, mouvementTime, restTime};
        })
        .map((ship: Ship) => {
            const cycleTime = ship.mouvementTime + ship.restTime;
            const cycleIterations = Math.floor(raceDuration / cycleTime);
            const remainingTime = raceDuration % cycleTime;

            if (remainingTime < ship.mouvementTime) {
                return cycleIterations * ship.mouvementTime * ship.speed + remainingTime * ship.speed;
            } else {
                return (cycleIterations + 1) * ship.mouvementTime * ship.speed;
            }
        })
        .reduce((acc, cur) => Math.max(acc, cur), 0);
};

export default main;
