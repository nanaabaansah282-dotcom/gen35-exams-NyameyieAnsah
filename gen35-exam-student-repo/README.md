# Gen 35 Exam: Finish the pages, functions and React parts

Hello, coder! 👋 This folder has web pages (`pages/`), JavaScript files (`js/`) and React components (`src/`). Some of them are plain or empty. Your job is to finish them so they work the way this page describes.

**Time:** the written part is on paper (about 15 minutes). This coding part is about 45 minutes. Partly working code still earns marks.

## How to start

1. Open this folder in VS Code.
2. In a terminal in this folder, run `npm install` (only once).
3. Run `npm test`. Lots of red is normal at the start!
4. Open a file listed below, write your code, run the tests again, and watch the red turn green. 🎉
5. Save your work often. Hand in the whole folder when you are told to.

To test one area at a time: `npm run test:html`, `npm run test:js`, `npm run test:react`.

**Please do not edit the `tests/` folder.** The tests are the judge. You do not need the internet to run them. (The page `pages/card.html` is ready for you. Only change the files named in the parts.)

Where things are: `pages/` has the HTML, CSS and Tailwind pages, `js/` has the JavaScript files, `src/` has the React components.

## How to read this page

Each part says **Problem** (what is wrong or missing now) and **Should be** (what it must do or look like when you are finished). The marks are in brackets.

## Part A: the profile page (`pages/index.html`) · 10 marks

- **Problem:** The page is made of plain `<div>`s, so the computer cannot tell what each part is.
- **Should be:**
  - Change the top `<div>` into a `<header>`. Put the three links inside a `<nav>`, in a `<ul>`, with one `<li>` for each. (2 marks)
  - Change the middle `<div>` into `<main>`. Inside it make a `<section id="about">` with an `<h2>` (`About me`) and a `<p>`. (2 marks)
  - In `<main>` add a second `<section id="skills">` with a `<ul>` that has three `<li>` skills (for example HTML, CSS, JavaScript). (2 marks)
  - In `<main>` add a picture: `<img>` with `src="me.jpg"` and some words in `alt`. (2 marks)
  - Change the last `<div>` into a `<footer>` that has a `<p>` with the word `Codetrain` in it. (2 marks)

## Part B: CSS styles (`pages/styles.css`) · 10 marks

- **Problem:** The page `card.html` is ready, but the file `styles.css` has no rules, so the card looks plain.
- **Should be:**
  - `body`: set a `font-family` and a `background-color`. (2 marks)
  - `.card`: set `background-color`, `padding` and `border-radius`. (2 marks)
  - `.card h2`: set a `color` and a `font-size`. (2 marks)
  - `.row`: make it a flex row with the two things at the far ends: `display: flex;` and `justify-content: space-between;`. (2 marks)
  - `.btn`: set `background-color`, `color` and `padding`. Then make `.btn:hover` change the `background-color` to a different colour. (2 marks)

## Part C: Tailwind page (`pages/tailwind.html`) · 10 marks

- **Problem:** The page has all its parts but no Tailwind classes, so it is plain and stacked.
- **Should be:**
  - The `<div id="page">` gets: `min-h-screen bg-gray-100 p-6`. (2 marks)
  - The `<h1>` gets: `text-4xl font-bold text-center text-gray-800`. (2 marks)
  - The `<div id="cards">` gets: `grid grid-cols-1 gap-4 md:grid-cols-3`. (One column on a phone, three from `md` up.) (2 marks)
  - Each of the three card `<div>`s inside `#cards` gets: `bg-white rounded-xl shadow p-6`. (2 marks)
  - The `<button>` gets: `bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700`. (2 marks)

## Part D: JavaScript: lists of things (`js/utils.js`) · 10 marks

- **Problem:** The five functions are empty. They work with a list of items like `{ id: 1, name: "Bread", price: 5, qty: 2, inStock: true }`.
- **Should be:**
  - `totalPrice(items)` adds up `price * qty` for every item. An empty list gives `0`. (2 marks)
  - `inStock(items)` gives a NEW list with only the items where `inStock` is `true`. (2 marks)
  - `findById(items, id)` gives the item with that `id`, or `undefined` if there is none. (2 marks)
  - `names(items)` gives a list of just the names, for example `["Bread", "Milk"]`. (2 marks)
  - `sortByPrice(items)` gives a NEW list, cheapest first. The first list must not change. (2 marks)

## Part E: JavaScript: changing the page (DOM) (`js/dom.js`) · 10 marks

- **Problem:** The page has `#message`, `#list`, `#inc` and `#count`, but the five functions that change it are empty.
- **Should be:**
  - `showMessage(text)` puts the text inside the element with `id="message"` (`textContent`). (2 marks)
  - `addItem(text)` makes a new `<li>` with the text and adds it to the `<ul id="list">`. (2 marks)
  - `clearList()` removes everything from the `#list`. (2 marks)
  - `toggleDark()` adds the class `dark` to the `<body>` if it is not there, and takes it away if it is there (`classList.toggle`). (2 marks)
  - `setupCounter()` makes the button `#inc` work: every click adds 1 to the number in `#count`. (Use `addEventListener("click", ...)`.) (2 marks)

## Part F: React: components and props (`src/Products.jsx`) · 10 marks

- **Problem:** The two React components are not finished. They show nothing yet.
- **Should be:**
  - `ProductCard` shows the product `name` in an `<h3>` and the price in a `<p>` like this: `GH₵ 25`. (2 marks)
  - `ProductCard` shows `In stock` when `inStock` is true, and `Out of stock` when it is false. (2 marks)
  - `ProductCard` has a button that says `Add`. When it is clicked, call `onAdd(name)`. (2 marks)
  - `ProductList` gets `products` and shows a `<ul>`. Use `products.map` to make one `<li>` for each product with a `<ProductCard>` inside. Do not forget `key`. (2 marks)
  - When `products` is empty, `ProductList` shows the words `No products`. (2 marks)

## Part G: React: state (a counter) (`src/Counter.jsx`) · 10 marks

- **Problem:** The counter component shows nothing and has no state.
- **Should be:**
  - Make a `count` with `useState(0)`. Show it in a `<p>` like this: `Count: 0`. (2 marks)
  - Add a button `+`. Each click adds 1 to the count. (2 marks)
  - Add a button `-`. Each click takes 1 away from the count. (2 marks)
  - The count must never go below `0`. Clicking `-` at 0 keeps it at 0. (2 marks)
  - Add a button `Reset` that puts the count back to `0`. (2 marks)

## Part H: React: a search box (`src/SearchBox.jsx`) · 10 marks

- **Problem:** The search box component shows nothing. You get a list of `names`, and you must let people search it.
- **Should be:**
  - Show an `<input type="text">` that is controlled by state (`value` and `onChange`), so typing works. (2 marks)
  - When the box is empty, show every name in an `<li>`. (2 marks)
  - As the person types, show only the names that contain the typed text. Ignore big and small letters (use `toLowerCase()`). (2 marks)
  - When no name matches, show `<p>No results</p>` and no `<li>`. (2 marks)
  - Add a button `Clear` that makes the box empty again. (2 marks)

## Part I: React: a to-do app (add, change, delete) (`src/TodoApp.jsx`) · 10 marks

- **Problem:** The to-do app has a list in state, but it shows nothing and you cannot add, tick or delete.
- **Should be:**
  - Show every to-do as an `<li>` with its `text` inside a `<span>`. (2 marks)
  - Add an `<input placeholder="New todo">` (controlled) and a button `Add`. Clicking `Add` puts a new to-do at the END of the list and empties the box. Do nothing if the box is empty. (2 marks)
  - Clicking the text of a to-do flips `done`. A done to-do's `<li>` has the class `done`. (2 marks)
  - Each to-do has a button `Delete` that removes only that to-do. (2 marks)
  - Show how many are not done, in a `<p>` like this: `1 left`. (2 marks)

## Part J: React: getting data from an API (`src/UserList.jsx`) · 10 marks

- **Problem:** The component should load users from the server, but it shows nothing.
- **Should be:**
  - While waiting, show `Loading...`. (2 marks)
  - Call `fetch("/api/users")` and turn the answer into JSON with `.then((res) => res.json())`. Show each user's `name` in an `<li>` inside a `<ul>`. (2 marks)
  - If the fetch fails, show `<p role="alert">Something went wrong</p>` instead of the list. (Use `.catch`.) (2 marks)
  - Fetch only ONE time when the page opens: put it in `useEffect(() => { ... }, [])`. (2 marks)
  - Add a button `Reload` that fetches the users again. (2 marks)
