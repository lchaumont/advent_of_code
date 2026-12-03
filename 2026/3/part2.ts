import { Grid } from "../../lib/Grid";

const main = (input: string) => {
    const lines: string[] = input
        .replaceAll("\r", "")
        .split("\n")
        .filter((line: string) => line.trim() !== "");

    const width = lines[0].length;
    const height = lines.length;

    const grid = new Grid<string>(width, height, ".");

    for (let i = 0; i < height; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            grid.setCellValue(i, j, line[j]);
        }
    }

    let numberOfSquares = 0;

    for (let i = 0; i < height; i++) {
        const line = grid.getRow(i);
        for (let j = 0; j < line.length; j++) {
            const topLeftCorner = grid.getCellValue(i, j);
            if (topLeftCorner === "#") {
                // Search to the right the next '#'
                for (let k = j + 1; k < line.length; k++) {
                    const topRightCorner = grid.getCellValue(i, k);
                    if (topRightCorner === "#") {
                        const squareSize = k - j;
                        if (
                            grid.isInGridBounds(i + squareSize, j) && grid.getCellValue(i + squareSize, j) === "#" && 
                            grid.isInGridBounds(i + squareSize, k) && grid.getCellValue(i + squareSize, k) === "#"
                        ) {
                            numberOfSquares++;
                        }
                    }
                }

                for (let i2 = i + 1; i2 < height; i2++) {
                    const line2 = grid.getRow(i2);
                    for (let j2 = 0; j2 < line2.length; j2++) {
                        const secondCorner = grid.getCellValue(i2, j2);
                        if (secondCorner === "#") {
                            const deltaI = i2 - i;
                            const deltaJ = j2 - j;
                            
                            //console.log("Testing :", "{",i,j,"}","{",i2,j2,"}","{",i - deltaJ,j + deltaI,"}","{",i2 - deltaJ,j2 + deltaI,"}");

                            if (
                                grid.isInGridBounds(i - deltaJ, j + deltaI) && grid.getCellValue(i - deltaJ, j + deltaI) === "#" && 
                                grid.isInGridBounds(i2 - deltaJ, j2 + deltaI) && grid.getCellValue(i2 - deltaJ, j2 + deltaI) === "#"
                            ) {
                                //console.log("Found!")
                                numberOfSquares++;
                            }
                        }
                    }
                }
            }
        }
    }

    return numberOfSquares / 2;
};

export default main;