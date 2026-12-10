import { Grid } from "../../lib/Grid";

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    const width = lines[0].length;
    const height = lines.length;

    const grid = new Grid<string>(height, width, ".");

    for (let i = 0; i < height; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            const v = line[j];
            if (v === "#") grid.setCellValue(i, j, "■");
            else if (v === "|" || v === "-") grid.setCellValue(i, j, v);
            else if (v === "F") grid.setCellValue(i, j, "┌");
            else if (v === "7") grid.setCellValue(i, j, "┐");
            else if (v === "L") grid.setCellValue(i, j, "└");
            else if (v === "J") grid.setCellValue(i, j, "┘");
        }
    }

    let newlyFound;
    
    do {
        newlyFound = 0;

        for (let i = 0; i < height; i++) {
            const row = grid.getRow(i);
            for (let j = 0; j < row.length; j++) {
                const cellValue = grid.getCellValue(i, j);
                
                if (cellValue === ".") {
                    if (i === 0 && j === 0) {
                        grid.setCellValue(i, j, "┌");
                        newlyFound++;
                        continue;
                    } else if (i === 0 && j === row.length - 1) {
                        grid.setCellValue(i, j, "┐");
                        newlyFound++;
                        continue;
                    } else if (i === height - 1 && j === 0) {
                        grid.setCellValue(i, j, "└");
                        newlyFound++;
                        continue;
                    } else if (i === height - 1 && j === row.length - 1) {
                        grid.setCellValue(i, j, "┘");
                        newlyFound++;
                        continue;
                    }

                    const neighbors = grid.getNeighborsIndex(i, j);
                    const connectableNeighbors = neighbors
                        .filter(([ni, nj]) => grid.getCellValue(ni, nj) !== "■")
                        .filter(([ni, nj]) => {
                            const nValue = grid.getCellValue(ni, nj);
                            const dx = nj - j;
                            const dy = ni - i;

                            if (dx === -1 && dy === 0) return nValue !== "┐" && nValue !== "┘";
                            if (dx === 1 && dy === 0) return nValue !== "┌" && nValue !== "└";
                            if (dx === 0 && dy === -1) return nValue !== "└" && nValue !== "┘";
                            if (dx === 0 && dy === 1) return nValue !== "┌" && nValue !== "┐";
                            return new Error();
                        })
                    // console.log(i, j, connectableNeighbors)

                    if (connectableNeighbors.length > 2 && connectableNeighbors.every(([ni, nj]) => grid.getCellValue(ni, nj) === ".")) {
                        continue;
                    }


                    const dx1 = connectableNeighbors[0][1] - j; 
                    const dy1 = connectableNeighbors[0][0] - i; 
                    const dx2 = connectableNeighbors[1][1] - j; 
                    const dy2 = connectableNeighbors[1][0] - i;
                    
                    if (dx1 === -1 && dy2 === -1) {
                        grid.setCellValue(i, j, "┘");
                        newlyFound++;
                        continue;
                    } else if (dx1 === -1 && dx2 === 1) {
                        grid.setCellValue(i, j, "-");
                        newlyFound++;
                        continue;
                    } else if (dx1 === -1 && dy2 === 1) {
                        grid.setCellValue(i, j, "┐");
                        newlyFound++;
                        continue;
                    } 

                    else if (dx1 === 1 && dy2 === -1) {
                        grid.setCellValue(i, j, "└");
                        newlyFound++;
                        continue;
                    } else if (dx1 === 1 && dx2 === -1) {
                        grid.setCellValue(i, j, "-");
                        newlyFound++;
                        continue;
                    } else if (dx1 === 1 && dy2 === 1) {
                        grid.setCellValue(i, j, "┌");
                        newlyFound++;
                        continue;
                    } 

                    else if (dy1 === -1 && dx2 === -1) {
                        grid.setCellValue(i, j, "┘");
                        newlyFound++;
                        continue;
                    } else if (dy1 === -1 && dy2 === 1) {
                        grid.setCellValue(i, j, "|");
                        newlyFound++;
                        continue;
                    } else if (dy1 === -1 && dx2 === 1) {
                        grid.setCellValue(i, j, "└");
                        newlyFound++;
                        continue;
                    } 

                    else if (dy1 === 1 && dx2 === -1) {
                        grid.setCellValue(i, j, "┐");
                        newlyFound++;
                        continue;
                    } else if (dy1 === 1 && dy2 === -1) {
                        grid.setCellValue(i, j, "|");
                        newlyFound++;
                        continue;
                    } else if (dy1 === 1 && dx2 === 1) {
                        grid.setCellValue(i, j, "┌");
                        newlyFound++;
                        continue;
                    }
                }
            }
        }
    } while (newlyFound > 0)

    grid.log();
};

export default main;