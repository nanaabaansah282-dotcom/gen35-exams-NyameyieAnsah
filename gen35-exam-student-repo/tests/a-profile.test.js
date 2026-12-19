/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/index.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");

describe("Part A: index.html", () => {
    test("1. header with a nav, a ul and three li links [2]", () => {
        expect(doc.querySelector("header")).not.toBeNull();
        expect(doc.querySelectorAll("header nav ul li a").length).toBeGreaterThanOrEqual(3);
    });
    test("2. main has a section#about with an h2 and a p [2]", () => {
        expect(doc.querySelector("main section#about h2")).not.toBeNull();
        expect(doc.querySelector("main section#about p")).not.toBeNull();
    });
    test("3. a section#skills in main with a ul of three li [2]", () => {
        expect(doc.querySelectorAll("main section#skills ul li").length).toBeGreaterThanOrEqual(3);
    });
    test("4. a picture with src and alt in main [2]", () => {
        const i = doc.querySelector('main img[src="me.jpg"]');
        expect(i).not.toBeNull();
        expect((i.getAttribute("alt") || "").trim().length).toBeGreaterThan(2);
    });
    test("5. a footer with a p that says Codetrain [2]", () => {
        expect(doc.querySelector("footer p").textContent).toMatch(/codetrain/i);
    });
});
