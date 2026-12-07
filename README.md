# js-dom-async-module

A small, dependency-free **interactive to-do list** built with HTML, CSS, and vanilla JavaScript. It’s a simple starting point for practicing DOM selection, event listeners, and updating the page in response to user input.

## Run it

1. Clone or download this repository.
2. Open `tasks/todo-interactive/index.html` in a browser.

No build step, package installation, or server is required.

## Use the to-do list

Click or keyboard-activate a task to mark it complete. Activate it again to undo. The completion state is shown visually and exposed to assistive technology through each button’s `aria-pressed` value.

> Task completion is only kept in the current page; refreshing the browser resets the list.

## Callback assignment

Run `node tasks/callback-assignment/fetchDataCallback.js` to see the success and simulated failure messages after two seconds.

## Project structure

```text
tasks/
├── todo-interactive/
│   ├── index.html
│   ├── script.js
│   └── style.css
└── callback-assignment/
    └── fetchDataCallback.js
```

The to-do list's CSS and JavaScript are currently included directly in `index.html`; the adjacent `script.js` and `style.css` files are placeholders.

## Ideas to extend it

- Add and remove to-do tasks with a form.
- Save to-do state in `localStorage` so it survives a refresh.
- Move the to-do list's inline styles and script into the placeholder files.
- Extend the callback assignment to handle other asynchronous outcomes.
