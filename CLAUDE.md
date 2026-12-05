# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A dependency-free todo app in plain HTML, CSS and JavaScript. There is no build step, package manager, linter or test suite. Keep it library-free.

## Running

Open `index.html` directly in a browser (on Windows: `Start-Process index.html`). No server is required.

## Architecture

- `index.html` provides static markup: the add form (`#todo-form`, `#todo-input`), the list container (`#todo-list`) and the empty-state message (`#empty-state`). `app.js` looks these up by id.
- `app.js` keeps all state in one in-memory array, `todos`, of `{ id, text, done }` objects. It is persisted to `localStorage` under the key `todos`.
- Every mutation follows the same pattern: change `todos`, call `saveTodos()`, then call `render()`. `render()` rebuilds the whole list from `todos`. Nothing is updated in the DOM incrementally.
- List interactions use event delegation on `#todo-list`. Checkbox toggles are handled by a `change` listener and the `.delete` button by a `click` listener. Each listener finds its task via the `data-id` on the closest `.todo-item`.
- Task text is inserted with `textContent`, never `innerHTML`, to prevent HTML injection.
- Completed tasks get the `.done` class on the `<li>`. `style.css` uses that class to apply the strikethrough.
