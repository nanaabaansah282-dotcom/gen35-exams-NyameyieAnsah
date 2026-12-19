/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const css = fs.readFileSync(path.join(__dirname, "../pages/styles.css"), "utf8");
const style = document.createElement("style");
style.textContent = css;
document.head.appendChild(style);

function rule(selector) {
    const found = {};
    for (const r of Array.from(document.styleSheets[0].cssRules)) {
        if (!r.selectorText) continue;
        const parts = r.selectorText.split(",").map((s) => s.trim().replace(/\s+/g, " "));
        if (parts.includes(selector)) {
            for (let i = 0; i < r.style.length; i++) found[r.style[i]] = r.style.getPropertyValue(r.style[i]);
        }
    }
    return found;
}
const has = (o, ...props) => props.every((p) => o[p] && o[p].trim().length > 0);

describe("Part B: styles.css", () => {
    test("1. body has a font-family and a background-color [2]", () => {
        expect(has(rule("body"), "font-family", "background-color")).toBe(true);
    });
    test("2. .card has background-color, padding and border-radius [2]", () => {
        expect(has(rule(".card"), "background-color", "padding", "border-radius")).toBe(true);
    });
    test("3. .card h2 has a color and a font-size [2]", () => {
        expect(has(rule(".card h2"), "color", "font-size")).toBe(true);
    });
    test("4. .row is a flex row with space-between [2]", () => {
        const r = rule(".row");
        expect(r.display).toBe("flex");
        expect(r["justify-content"]).toBe("space-between");
    });
    test("5. .btn has colours and padding, and .btn:hover changes the background [2]", () => {
        const b = rule(".btn");
        const h = rule(".btn:hover");
        expect(has(b, "background-color", "color", "padding")).toBe(true);
        expect(h["background-color"]).toBeTruthy();
        expect(h["background-color"]).not.toBe(b["background-color"]);
    });
});
