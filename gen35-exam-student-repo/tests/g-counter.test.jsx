/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "../src/Counter";

const text = (c) => c.querySelector("p").textContent.trim();
const click = (name) => userEvent.click(screen.getByRole("button", { name }));

describe("Part G: Counter.jsx", () => {
    test("1. shows Count: 0 [2]", () => {
        const { container } = render(<Counter />);
        expect(text(container)).toBe("Count: 0");
    });
    test("2. + adds 1 [2]", async () => {
        const { container } = render(<Counter />);
        await click("+");
        await click("+");
        expect(text(container)).toBe("Count: 2");
    });
    test("3. - takes 1 away [2]", async () => {
        const { container } = render(<Counter />);
        await click("+");
        await click("+");
        await click("-");
        expect(text(container)).toBe("Count: 1");
    });
    test("4. the count never goes below 0 [2]", async () => {
        const { container } = render(<Counter />);
        await click("-");
        await click("-");
        expect(text(container)).toBe("Count: 0");
        await click("+");
        expect(text(container)).toBe("Count: 1");
    });
    test("5. Reset goes back to 0 [2]", async () => {
        const { container } = render(<Counter />);
        await click("+");
        await click("+");
        await click("Reset");
        expect(text(container)).toBe("Count: 0");
    });
});
