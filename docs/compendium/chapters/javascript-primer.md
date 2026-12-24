---
title: A JavaScript primer
summary: The handful of JavaScript ideas the app leans on, each shown with a line from the app.
---
Not a course: just the patterns that appear again and again in this app, so the code reads easily.

## Arrow functions

```js
const todayK = () => dk(new Date());
const addDays = (k, n) => { const d = fromDk(k); d.setDate(d.getDate() + n); return dk(d); };
```

`(inputs) => result` is a short way to write a function. With braces it can hold several steps and `return`.

## Template strings build the page

```js
return `<p class="today-set">${esc(title)}</p>`;
```

Back-quoted text can hold `${…}`, which is replaced by a value. Most of the app's HTML and all of its SVG drawings are built this way, then put on the page with `innerHTML`. Anything typed by a person goes through [[esc]] first.

## Objects and lists

```js
state.days['2026-12-24'] = { at, src: 'app', lang: 'en', fam: true };
const lit = [0, 1, 2, 3].map(i => i < N - 1);
```

An object holds named values; `state.days` holds one per day, by its key. A list's `map` makes a new list from each item; `filter` keeps some; `find` gets the first match; `some` and `every` ask yes-or-no questions of the whole list.

## Asking several questions at once

```js
return la ? 'In Nativitate Domini' : 'The Nativity of the Lord';
```

`a ? b : c` is "if a then b else c" in one expression. `x || 7` means "x, or 7 if x is 0 or empty", used in [[adventStart]] so a Sunday (day 0) counts as 7.

## Events

```js
$('prayClose').onclick = () => hide('prayOverlay');
$('calCard').addEventListener('click', e => { const b = e.target.closest('.cal-d'); … });
```

The app reacts to taps by attaching functions to elements. Many cards set **one** listener on the whole card and ask which part was tapped (`closest`), so it keeps working after the card's insides are redrawn.

## Saving

```js
localStorage.setItem(LS_KEY, JSON.stringify(state));
```

The phone's browser keeps text for the page in `localStorage`. `JSON.stringify` turns the history into text and `JSON.parse` turns it back.
