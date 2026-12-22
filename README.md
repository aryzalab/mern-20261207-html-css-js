# HTML/CSS/JS

## HTML

- Hypertext Markup Language
- It is a standard markup language for creating web pages.

### Text formatting tags

- Headings: `<h1>-<h6>`
- Paragraph: `<p>`
- Bold: `<strong>`
- Emphasize/Italics: `<em>`
- Super-script: `<sup>`
- Sub-script: `<sub>`
- Line break: `<br>`
- Pre-formatting: `<pre>`

### Lists

- List item - `<li>`

1. Ordered list - `<ol>`
2. Un-ordered list - `<ul>`
3. Descriptive list - `<dl>`

### Links and Media

- Link - `<a href="link">`
- Image - `<img src="filepath/url">`
- Video - `<video src="filepath/url">`
- Iframe - `<iframe src="url">`

### Table

- `<table>`
- `<tr>`
- `<td>`
- `<th>`
- `<thead>, <tbody>, <tfoot>`

### Form

- `<input id="value">` : type=text, number, tel, email, password, date, time, datetime-local, range, radio, checkbox, submit, color, search, file
- `<label for="value">`
- `<form>`
- `<select>`
- `<option>`

## HTML Semantics

- All HTML elements must be in lowercase
- HTML file names must be in kebab case. `hello-world.html`
- Images must have `alt` attribute
- Buttons must have `title` attribute
- Always format your code
- Each HTML file must have an `<h1>` tag.

## CSS - Cascading style sheet

- It is a style sheet for styling web pages, like colors, typography, spacing, position etc.

### Syntax

```
<selector> {
    property: value;
    ....
}

// element name - lowest priority
h1 {
    ...
}

p {
    ...
}

// class - lower than id, higher than element

.class-name {
...
}

// id - highest priority

#id-name {
    ...
}

```

### CSS Properties

1. color, background-color
2. text
3. font
4. box-model
5. display
6. position
7. list
8. pseudo-class
9. table
10. unit
11. flex
12. icon
13. form
14. variables
15. background image
16. grid
17. transform
18. animation
19. responsive design: mobile first design

# Tailwind

- Utility-first CSS framework
- Instead of writing CSS selectors, we use pre-defined utility classes directly in HTML
- Highly customizable
- Responsive design ready
- Works with dark mode
- JIT (Just in time) compiler for faster builds

# JavaScript

- High-level programming language
- Interpreted programming language
- Built on C++
- Dynamically typed programming language
- ECMA Script: Standarization of JS
- Used to build interactive web pages, API, backend, mobile apps, real time apps
- Node.js, Electron.js, React native, React/Vue, Tensorflow.js

==========================

- EcmaScript
    - destructuring array/object
    - template literals
    - spread/rest operator
    - Array methods
    - String methods
    - Object methods
    - Arrow function
