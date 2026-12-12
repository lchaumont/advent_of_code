export class MinHeap<V> {
    private items: [V, number][] = [];
    get size() { return this.items.length; }

    push(value: V, priority: number): void {
        const a = this.items;
        a.push([value, priority]);
        let i = a.length - 1;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (a[parent][1] <= a[i][1]) break;
            [a[parent], a[i]] = [a[i], a[parent]];
            i = parent;
        }
    }

    pop(): [V, number] | undefined {
        const a = this.items;
        if (a.length === 0) return undefined;
        const top = a[0];
        const last = a.pop()!;
        if (a.length > 0) {
            a[0] = last;
            let i = 0;
            while (true) {
                const l = 2 * i + 1, r = l + 1;
                let m = i;
                if (l < a.length && a[l][1] < a[m][1]) m = l;
                if (r < a.length && a[r][1] < a[m][1]) m = r;
                if (m === i) break;
                [a[m], a[i]] = [a[i], a[m]];
                i = m;
            }
        }
        return top;
    }
}