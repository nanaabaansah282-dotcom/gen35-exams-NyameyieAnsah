import { totalPrice, inStock, findById, names, sortByPrice } from "../js/utils";

const items = [
    { id: 1, name: "Bread", price: 5, qty: 2, inStock: true },
    { id: 2, name: "Milk", price: 12, qty: 1, inStock: false },
    { id: 3, name: "Eggs", price: 3, qty: 4, inStock: true },
];

describe("Part D: js/utils.js", () => {
    test("1. totalPrice adds price times qty [2]", () => {
        expect(totalPrice(items)).toBe(34);
        expect(totalPrice([])).toBe(0);
    });
    test("2. inStock keeps only items in stock, as a new list [2]", () => {
        const r = inStock(items);
        expect(r.map((i) => i.id)).toEqual([1, 3]);
        expect(items.length).toBe(3);
    });
    test("3. findById finds the item, or undefined [2]", () => {
        expect(findById(items, 2).name).toBe("Milk");
        expect(findById(items, 99)).toBeUndefined();
    });
    test("4. names gives just the names [2]", () => {
        expect(names(items)).toEqual(["Bread", "Milk", "Eggs"]);
    });
    test("5. sortByPrice gives a NEW list, cheapest first [2]", () => {
        const copy = JSON.stringify(items);
        expect(sortByPrice(items).map((i) => i.id)).toEqual([3, 1, 2]);
        expect(JSON.stringify(items)).toBe(copy);
    });
});
