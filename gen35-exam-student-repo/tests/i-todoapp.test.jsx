/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoApp } from "../src/TodoApp";

const items = (c) => Array.from(c.querySelectorAll("li"));
const add = async (c, text) => {
    const input = screen.getByPlaceholderText("New todo");
    if (text) await userEvent.type(input, text);
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
};

describe("Part I: TodoApp.jsx", () => {
    test("1. shows every to-do as an li with the text in a span [2]", () => {
        const { container } = render(<TodoApp />);
        const li = items(container);
        expect(li.length).toBe(2);
        expect(li[0].querySelector("span").textContent).toBe("Learn HTML");
        expect(li[1].querySelector("span").textContent).toBe("Learn CSS");
    });
    test("2. Add puts a new to-do at the end, empties the box, ignores an empty box [2]", async () => {
        const { container } = render(<TodoApp />);
        await add(container, "Learn React");
        expect(items(container).length).toBe(3);
        expect(items(container)[2].querySelector("span").textContent).toBe("Learn React");
        expect(screen.getByPlaceholderText("New todo").value).toBe("");
        await add(container, "");
        expect(items(container).length).toBe(3);
    });
    test("3. clicking the text flips done (class done on the li) [2]", async () => {
        const { container } = render(<TodoApp />);
        expect(items(container)[0].classList.contains("done")).toBe(false);
        expect(items(container)[1].classList.contains("done")).toBe(true);
        await userEvent.click(items(container)[0].querySelector("span"));
        expect(items(container)[0].classList.contains("done")).toBe(true);
        await userEvent.click(items(container)[1].querySelector("span"));
        expect(items(container)[1].classList.contains("done")).toBe(false);
    });
    test("4. Delete removes only that to-do [2]", async () => {
        const { container } = render(<TodoApp />);
        await userEvent.click(items(container)[0].querySelector("button"));
        const li = items(container);
        expect(li.length).toBe(1);
        expect(li[0].querySelector("span").textContent).toBe("Learn CSS");
    });
    test("5. shows how many are not done, like '1 left' [2]", async () => {
        const { container } = render(<TodoApp />);
        expect(container.textContent).toContain("1 left");
        await userEvent.click(items(container)[0].querySelector("span"));
        expect(container.textContent).toContain("0 left");
    });
});
