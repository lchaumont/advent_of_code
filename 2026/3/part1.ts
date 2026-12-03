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
                            console.log(i, j, squareSize);
                            numberOfSquares++;
                        }
                    }
                }
            }
        }
    }

    return numberOfSquares;
};

export default main;