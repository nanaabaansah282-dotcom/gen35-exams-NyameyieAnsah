/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBox } from "../src/SearchBox";

const names = ["Ama", "Kofi", "Akosua", "Yaw"];
const box = (c) => c.querySelector('input[type="text"]');
const lis = (c) => Array.from(c.querySelectorAll("li")).map((l) => l.textContent);

describe("Part H: SearchBox.jsx", () => {
    test("1. a controlled input: typing shows in the box [2]", async () => {
        const { container } = render(<SearchBox names={names} />);
        await userEvent.type(box(container), "ko");
        expect(box(container).value).toBe("ko");
    });
    test("2. an empty box shows every name [2]", () => {
        const { container } = render(<SearchBox names={names} />);
        expect(lis(container)).toEqual(names);
    });
    test("3. typing filters the names, ignoring big and small letters [2]", async () => {
        const { container } = render(<SearchBox names={names} />);
        await userEvent.type(box(container), "O");
        expect(lis(container)).toEqual(["Kofi", "Akosua"]);
        await userEvent.clear(box(container));
        await userEvent.type(box(container), "KOF");
        expect(lis(container)).toEqual(["Kofi"]);
    });
    test("4. no match shows No results and no li [2]", async () => {
        const { container } = render(<SearchBox names={names} />);
        await userEvent.type(box(container), "zzz");
        expect(container.textContent).toContain("No results");
        expect(container.querySelectorAll("li").length).toBe(0);
    });
    test("5. Clear empties the box and shows every name again [2]", async () => {
        const { container } = render(<SearchBox names={names} />);
        await userEvent.type(box(container), "ko");
        await userEvent.click(screen.getByRole("button", { name: "Clear" }));
        expect(box(container).value).toBe("");
        expect(lis(container)).toEqual(names);
    });
});
