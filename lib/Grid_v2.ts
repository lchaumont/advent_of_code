/**
 * Grid v2
 *
 * Conventions (une seule, partout) :
 *  - Une coordonnée est toujours un objet nommé { row, col } : impossible d'inverser les deux.
 *  - Tout accès hors limites renvoie `null` (ou `false` pour une écriture) : aucune exception.
 *  - Les méthodes qui renvoient des positions ne renvoient que des positions DANS la grille.
 */
 
export type Position = { readonly row: number; readonly col: number };
 
export const pos = (row: number, col: number): Position => ({ row, col });
 
export const Directions = {
    UP: pos(-1, 0),
    DOWN: pos(1, 0),
    LEFT: pos(0, -1),
    RIGHT: pos(0, 1),
    UP_LEFT: pos(-1, -1),
    UP_RIGHT: pos(-1, 1),
    DOWN_LEFT: pos(1, -1),
    DOWN_RIGHT: pos(1, 1),
} as const;
 
export type Direction = keyof typeof Directions;
 
const CARDINALS: Direction[] = ["UP", "DOWN", "LEFT", "RIGHT"];
const ALL_DIRECTIONS: Direction[] = [...CARDINALS, "UP_LEFT", "UP_RIGHT", "DOWN_LEFT", "DOWN_RIGHT"];
 
export class Grid<T> {
    private readonly data: T[][];
    readonly rows: number;
    readonly cols: number;
 
    constructor(rows: number, cols: number, initialValue: T) {
        this.rows = rows;
        this.cols = cols;
        this.data = Array.from({ length: rows }, () => Array<T>(cols).fill(initialValue));
    }
 
    // ---------------------------------------------------------------- création
 
    /** Construit une grille à partir d'une fonction (row, col) => valeur. */
    static generate<T>(rows: number, cols: number, callback: (p: Position) => T): Grid<T> {
        const grid = new Grid<T>(rows, cols, undefined as T);
        grid.fill(callback);
        return grid;
    }
 
    /** Construit une grille à partir d'un tableau 2D (copié). Les lignes doivent avoir la même longueur. */
    static fromRows<T>(rows: readonly (readonly T[])[]): Grid<T> {
        const cols = rows[0]?.length ?? 0;
        return Grid.generate(rows.length, cols, ({ row, col }) => rows[row][col]);
    }
 
    /** Construit une grille depuis un texte (une ligne = une rangée). `parse` convertit chaque caractère. */
    static fromString(input: string): Grid<string>;
    static fromString<T>(input: string, parse: (char: string, p: Position) => T): Grid<T>;
    static fromString<T>(input: string, parse?: (char: string, p: Position) => T): Grid<T | string> {
        const lines = input.replaceAll("\r", "").split("\n").filter((l) => l.length > 0);
        const rows = lines.map((line, row) =>
            [...line].map((char, col) => (parse ? parse(char, pos(row, col)) : char))
        );
        return Grid.fromRows(rows);
    }
 
    // ---------------------------------------------------------------- accès
 
    isInBounds(p: Position): boolean {
        return p.row >= 0 && p.row < this.rows && p.col >= 0 && p.col < this.cols;
    }
 
    /** Valeur de la case, ou `null` si hors limites. */
    get(p: Position): T | null {
        return this.isInBounds(p) ? this.data[p.row][p.col] : null;
    }
 
    /** Valeur de la case, ou `fallback` si hors limites (pratique pour traiter l'extérieur comme un mur). */
    getOr(p: Position, fallback: T): T {
        return this.isInBounds(p) ? this.data[p.row][p.col] : fallback;
    }
 
    /** Écrit la valeur. Renvoie `false` (sans rien faire) si hors limites. */
    set(p: Position, value: T): boolean {
        if (!this.isInBounds(p)) return false;
        this.data[p.row][p.col] = value;
        return true;
    }
 
    /** Copie d'une ligne, ou `null` si hors limites. */
    getRow(row: number): T[] | null {
        return row >= 0 && row < this.rows ? [...this.data[row]] : null;
    }
 
    /** Copie d'une colonne, ou `null` si hors limites. */
    getColumn(col: number): T[] | null {
        return col >= 0 && col < this.cols ? this.data.map((r) => r[col]) : null;
    }
 
    // ---------------------------------------------------------------- déplacements & voisins
 
    /** Position obtenue en se déplaçant d'un pas (ou `steps`) dans la direction, ou `null` si hors limites. */
    step(p: Position, direction: Direction, steps = 1): Position | null {
        const d = Directions[direction];
        const next = pos(p.row + d.row * steps, p.col + d.col * steps);
        return this.isInBounds(next) ? next : null;
    }
 
    /** Voisins dans la grille (4 directions, ou 8 avec `diagonals`). Ordre : haut, bas, gauche, droite, puis diagonales. */
    neighbors(p: Position, diagonals = false): Position[] {
        const result: Position[] = [];
        for (const direction of diagonals ? ALL_DIRECTIONS : CARDINALS) {
            const next = this.step(p, direction);
            if (next) result.push(next);
        }
        return result;
    }
 
    /** Toutes les cases à distance 1..distance (ou exactement `distance` si `exact`) en ligne droite. */
    inLine(p: Position, distance: number, { exact = false, diagonals = false } = {}): Position[] {
        const result: Position[] = [];
        for (const direction of diagonals ? ALL_DIRECTIONS : CARDINALS) {
            for (let i = exact ? distance : 1; i <= distance; i++) {
                const next = this.step(p, direction, i);
                if (next) result.push(next);
            }
        }
        return result;
    }
 
    // ---------------------------------------------------------------- recherche
 
    /** Première position dont la valeur satisfait le prédicat (ordre de lecture), ou `null`. */
    find(predicate: (value: T, p: Position) => boolean): Position | null {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (predicate(this.data[row][col], pos(row, col))) return pos(row, col);
            }
        }
        return null;
    }
 
    /** Toutes les positions dont la valeur satisfait le prédicat (ordre de lecture). */
    findAll(predicate: (value: T, p: Position) => boolean): Position[] {
        const result: Position[] = [];
        this.forEach((value, p) => {
            if (predicate(value, p)) result.push(p);
        });
        return result;
    }
 
    /** Nombre de cases satisfaisant le prédicat. */
    count(predicate: (value: T, p: Position) => boolean): number {
        return this.findAll(predicate).length;
    }
 
    // ---------------------------------------------------------------- parcours & transformations
 
    forEach(callback: (value: T, p: Position) => void): void {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                callback(this.data[row][col], pos(row, col));
            }
        }
    }
 
    /** Remplit chaque case avec le résultat du callback. */
    fill(callback: (p: Position) => T): void {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                this.data[row][col] = callback(pos(row, col));
            }
        }
    }
 
    /** Nouvelle grille de même taille avec les valeurs transformées. */
    map<U>(callback: (value: T, p: Position) => U): Grid<U> {
        return Grid.generate(this.rows, this.cols, (p) => callback(this.data[p.row][p.col], p));
    }
 
    /** Nouvelle grille transposée (fonctionne aussi pour une grille non carrée). */
    transpose(): Grid<T> {
        return Grid.generate(this.cols, this.rows, ({ row, col }) => this.data[col][row]);
    }
 
    /** Copie indépendante (les valeurs sont copiées par référence si ce sont des objets). */
    clone(): Grid<T> {
        return this.map((value) => value);
    }
 
    // ---------------------------------------------------------------- distances (BFS)
 
    /**
     * Distance minimale (en pas, 4 directions) depuis la source la plus proche jusqu'à chaque case.
     * `null` = case non atteignable (mur ou isolée). `canEnter` décide si on peut marcher sur une case.
     * Pour une seule source, passe un tableau d'un élément.
     */
    distancesFrom(
        starts: readonly Position[],
        canEnter: (value: T, p: Position) => boolean
    ): Grid<number | null> {
        const distances = new Grid<number | null>(this.rows, this.cols, null);
        const queue: Position[] = [];
 
        for (const start of starts) {
            if (this.isInBounds(start) && distances.get(start) === null) {
                distances.set(start, 0);
                queue.push(start);
            }
        }
 
        // `head` évite le coût de queue.shift() (O(n)).
        for (let head = 0; head < queue.length; head++) {
            const current = queue[head];
            const currentDistance = distances.get(current)!;
            for (const next of this.neighbors(current)) {
                if (distances.get(next) !== null) continue;
                if (!canEnter(this.data[next.row][next.col], next)) continue;
                distances.set(next, currentDistance + 1);
                queue.push(next);
            }
        }
 
        return distances;
    }
 
    // ---------------------------------------------------------------- clés & affichage
 
    /** Identifiant numérique unique d'une position (utile pour Set/Map et clés d'états). */
    keyOf(p: Position): number {
        return p.row * this.cols + p.col;
    }
 
    /** Opération inverse de `keyOf`. */
    fromKey(key: number): Position {
        return pos(Math.floor(key / this.cols), key % this.cols);
    }
 
    /** Représentation texte : `separator` entre les cases d'une ligne (vide par défaut). */
    toString(separator = ""): string {
        return this.data.map((r) => r.join(separator)).join("\n");
    }
 
    log(separator = ""): void {
        console.log(this.toString(separator));
    }
}
 