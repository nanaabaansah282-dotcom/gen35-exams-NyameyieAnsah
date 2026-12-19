/** @jest-environment jsdom */
import { showMessage, addItem, clearList, toggleDark, setupCounter } from "../js/dom";

beforeEach(() => {
    document.body.className = "";
    document.body.innerHTML = '<p id="message"></p><ul id="list"></ul><button id="inc">+</button><span id="count">0</span>';
});

describe("Part E: js/dom.js", () => {
    test("1. showMessage puts text in #message [2]", () => {
        showMessage("Hello");
        expect(document.querySelector("#message").textContent).toBe("Hello");
    });
    test("2. addItem adds an li to #list [2]", () => {
        addItem("One");
        addItem("Two");
        const lis = document.querySelectorAll("#list li");
        expect(lis.length).toBe(2);
        expect(lis[1].textContent).toBe("Two");
    });
    test("3. clearList empties #list [2]", () => {
        document.querySelector("#list").innerHTML = "<li>One</li><li>Two</li>";
        clearList();
        expect(document.querySelectorAll("#list li").length).toBe(0);
    });
    test("4. toggleDark adds and removes the class dark on body [2]", () => {
        toggleDark();
        expect(document.body.classList.contains("dark")).toBe(true);
        toggleDark();
        expect(document.body.classList.contains("dark")).toBe(false);
    });
    test("5. setupCounter: every click on #inc adds 1 to #count [2]", () => {
        setupCounter();
        document.querySelector("#inc").click();
        document.querySelector("#inc").click();
        document.querySelector("#inc").click();
        expect(document.querySelector("#count").textContent).toBe("3");
    });
});
