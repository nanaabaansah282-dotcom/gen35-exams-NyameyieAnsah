/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UserList } from "../src/UserList";

const users = [{ id: 1, name: "Ama" }, { id: 2, name: "Kofi" }];
const ok = () => (global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: async () => users })));
afterEach(() => jest.restoreAllMocks());

describe("Part J: UserList.jsx", () => {
    test("1. shows Loading... while waiting [2]", () => {
        global.fetch = jest.fn(() => new Promise(() => {}));
        render(<UserList />);
        expect(screen.getByText("Loading...")).toBeInTheDocument();
    });
    test("2. fetches /api/users and shows each name in an li [2]", async () => {
        ok();
        const { container } = render(<UserList />);
        await screen.findByText("Ama");
        expect(global.fetch.mock.calls[0][0]).toBe("/api/users");
        expect(Array.from(container.querySelectorAll("ul li")).map((l) => l.textContent)).toEqual(["Ama", "Kofi"]);
        expect(screen.queryByText("Loading...")).toBeNull();
    });
    test("3. a failed fetch shows an alert 'Something went wrong' [2]", async () => {
        global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
        render(<UserList />);
        const a = await screen.findByRole("alert");
        expect(a.textContent.trim()).toBe("Something went wrong");
    });
    test("4. fetches only one time when the page opens [2]", async () => {
        ok();
        const { rerender } = render(<UserList />);
        await screen.findByText("Ama");
        rerender(<UserList />);
        rerender(<UserList />);
        expect(global.fetch).toHaveBeenCalledTimes(1);
    });
    test("5. Reload fetches again [2]", async () => {
        ok();
        render(<UserList />);
        await screen.findByText("Ama");
        await userEvent.click(screen.getByRole("button", { name: "Reload" }));
        await screen.findByText("Ama");
        expect(global.fetch).toHaveBeenCalledTimes(2);
    });
});
