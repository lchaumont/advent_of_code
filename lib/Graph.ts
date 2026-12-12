/**
 * Graph v1 (minimal, extensible)
 *
 * Choix de conception :
 *  - Générique sur le type de nœud (`number` ou `string`), pour accepter des ids issus du puzzle
 *    comme des clés calculées (ex. `grid.keyOf(pos)`).
 *  - Non orienté par défaut ; `{ directed: true }` pour un graphe orienté.
 *  - Même philosophie que `Grid` : jamais d'exception sur un nœud inconnu
 *    (`neighbors` renvoie `[]`, `weight` renvoie `null`, `degree` renvoie 0).
 *  - Les méthodes publiques renvoient des copies : on ne peut pas casser l'état interne depuis l'extérieur.
 */

import { MinHeap } from "./MinHeap";

 
export type NodeId = string | number;
 
export type GraphOptions = { readonly directed?: boolean };
 
export class Graph<K extends NodeId = number> {
    /** nœud -> (voisin -> poids). Pour un graphe non orienté, chaque arête est stockée dans les deux sens. */
    private readonly adjacency = new Map<K, Map<K, number>>();
    readonly directed: boolean;
 
    constructor({ directed = false }: GraphOptions = {}) {
        this.directed = directed;
    }
 
    // ---------------------------------------------------------------- création
 
    /** Construit un graphe à partir d'une liste d'arêtes [a, b] ou [a, b, poids]. */
    static fromEdges<K extends NodeId>(
        edges: Iterable<readonly [K, K] | readonly [K, K, number]>,
        options: GraphOptions = {}
    ): Graph<K> {
        const graph = new Graph<K>(options);
        for (const [a, b, weight] of edges) graph.addEdge(a, b, weight);
        return graph;
    }
 
    // ---------------------------------------------------------------- modification
 
    /** Ajoute un nœud isolé (sans effet s'il existe déjà). */
    addNode(node: K): this {
        if (!this.adjacency.has(node)) this.adjacency.set(node, new Map());
        return this;
    }
 
    /** Ajoute une arête (et les nœuds manquants). Si elle existe déjà, son poids est remplacé. */
    addEdge(from: K, to: K, weight = 1): this {
        this.addNode(from).addNode(to);
        this.adjacency.get(from)!.set(to, weight);
        if (!this.directed) this.adjacency.get(to)!.set(from, weight);
        return this;
    }
 
    // ---------------------------------------------------------------- lecture
 
    get size(): number {
        return this.adjacency.size;
    }
 
    hasNode(node: K): boolean {
        return this.adjacency.has(node);
    }
 
    /** Poids de l'arête, ou `null` si elle n'existe pas. */
    weight(from: K, to: K): number | null {
        return this.adjacency.get(from)?.get(to) ?? null;
    }
 
    hasEdge(from: K, to: K): boolean {
        return this.weight(from, to) !== null;
    }
 
    nodes(): K[] {
        return [...this.adjacency.keys()];
    }
 
    /** Voisins (successeurs si orienté). `[]` pour un nœud inconnu. */
    neighbors(node: K): K[] {
        return [...(this.adjacency.get(node)?.keys() ?? [])];
    }
 
    /** Arêtes sortantes sous la forme [voisin, poids] : la brique de base pour Dijkstra / A*. */
    edgesFrom(node: K): [K, number][] {
        return [...(this.adjacency.get(node)?.entries() ?? [])];
    }
 
    /** Nombre de voisins (degré sortant si orienté). 0 pour un nœud inconnu. */
    degree(node: K): number {
        return this.adjacency.get(node)?.size ?? 0;
    }
 
    // ---------------------------------------------------------------- parcours
 
    /**
     * Distance minimale, en nombre d'arêtes (poids ignorés), depuis `start` vers chaque nœud atteignable.
     * Les nœuds non atteignables sont absents de la Map. Vide si `start` est inconnu.
     */
    distancesFrom(start: K): Map<K, number> {
        const distances = new Map<K, number>();
        if (!this.hasNode(start)) return distances;
 
        distances.set(start, 0);
        const queue: K[] = [start];
 
        // `head` évite queue.shift() (coût O(n)).
        for (let head = 0; head < queue.length; head++) {
            const current = queue[head];
            const next = distances.get(current)! + 1;
            for (const neighbor of this.adjacency.get(current)!.keys()) {
                if (distances.has(neighbor)) continue;
                distances.set(neighbor, next);
                queue.push(neighbor);
            }
        }
        return distances;
    }

    /** Dijkstra multi-sources : plus petite somme de poids depuis la source la plus proche. */
    dijkstra(starts: readonly K[]): Map<K, number> {
        const distances = new Map<K, number>();
        const heap = new MinHeap<K>();
        for (const s of starts) {
            if (!this.hasNode(s)) continue;
            distances.set(s, 0);
            heap.push(s, 0);
        }
        while (heap.size > 0) {
            const [node, dist] = heap.pop()!;
            if (dist > distances.get(node)!) continue; // entrée périmée
            for (const [next, weight] of this.edgesFrom(node)) {
                const candidate = dist + weight;
                if (candidate < (distances.get(next) ?? Infinity)) {
                    distances.set(next, candidate);
                    heap.push(next, candidate);
                }
            }
        }
        return distances;
    }
}
 