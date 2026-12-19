/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/tailwind.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const has = (el, ...names) => !!el && names.every((n) => el.classList.contains(n));

describe("Part C: tailwind.html", () => {
    test("1. the page box classes [2]", () => {
        expect(has(doc.querySelector("#page"), "min-h-screen", "bg-gray-100", "p-6")).toBe(true);
    });
    test("2. the heading classes [2]", () => {
        expect(has(doc.querySelector("h1"), "text-4xl", "font-bold", "text-center", "text-gray-800")).toBe(true);
    });
    test("3. the cards box is a grid, one column then three from md [2]", () => {
        expect(has(doc.querySelector("#cards"), "grid", "grid-cols-1", "gap-4", "md:grid-cols-3")).toBe(true);
    });
    test("4. all three cards are styled [2]", () => {
        const cards = doc.querySelectorAll("#cards > div");
        expect(cards.length).toBe(3);
        cards.forEach((c) => expect(has(c, "bg-white", "rounded-xl", "shadow", "p-6")).toBe(true));
    });
    test("5. the button classes [2]", () => {
        expect(has(doc.querySelector("button"), "bg-blue-600", "text-white", "px-6", "py-2", "rounded-lg", "hover:bg-blue-700")).toBe(true);
    });
});
