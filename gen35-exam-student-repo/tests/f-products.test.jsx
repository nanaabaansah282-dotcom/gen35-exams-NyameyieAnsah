/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard, ProductList } from "../src/Products";

describe("Part F: Products.jsx", () => {
    test("1. ProductCard shows the name in an h3 and the price in a p [2]", () => {
        const { container } = render(<ProductCard name="Bread" price={25} inStock={true} onAdd={() => {}} />);
        expect(container.querySelector("h3").textContent).toBe("Bread");
        expect(container.querySelector("p").textContent.replace(/\s+/g, " ").trim()).toBe("GH₵ 25");
    });
    test("2. In stock or Out of stock [2]", () => {
        const a = render(<ProductCard name="A" price={1} inStock={true} onAdd={() => {}} />);
        expect(a.container.textContent).toContain("In stock");
        expect(a.container.textContent).not.toContain("Out of stock");
        const b = render(<ProductCard name="B" price={1} inStock={false} onAdd={() => {}} />);
        expect(b.container.textContent).toContain("Out of stock");
    });
    test("3. the Add button calls onAdd with the name [2]", async () => {
        const onAdd = jest.fn();
        render(<ProductCard name="Bread" price={25} inStock={true} onAdd={onAdd} />);
        await userEvent.click(screen.getByRole("button", { name: "Add" }));
        expect(onAdd).toHaveBeenCalledWith("Bread");
    });
    test("4. ProductList makes one li with a card for each product [2]", async () => {
        const onAdd = jest.fn();
        const products = [{ id: 1, name: "A", price: 1, inStock: true }, { id: 2, name: "B", price: 2, inStock: false }];
        const { container } = render(<ProductList products={products} onAdd={onAdd} />);
        const items = container.querySelectorAll("ul > li");
        expect(items.length).toBe(2);
        expect(items[1].querySelector("h3").textContent).toBe("B");
        await userEvent.click(items[1].querySelector("button"));
        expect(onAdd).toHaveBeenCalledWith("B");
    });
    test("5. an empty list says No products [2]", () => {
        const { container } = render(<ProductList products={[]} onAdd={() => {}} />);
        expect(container.textContent).toContain("No products");
        expect(container.querySelectorAll("li").length).toBe(0);
    });
});
