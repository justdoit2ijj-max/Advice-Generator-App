# Frontend Mentor - Advice Generator App

This is a solution to the [Advice Generator App challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). The goal is to build a responsive advice card that fetches a random piece of advice from the Advice Slip API.

## Overview

### The Challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover and active states for interactive elements
- Generate a new piece of advice by clicking the dice button

### Links

- Solution URL: Add your Frontend Mentor solution link
- Live Site URL: Add your deployed site link

## My Process

### Built With

- Semantic HTML5
- Tailwind CSS
- Mobile-first responsive layout
- JavaScript `fetch()`
- Advice Slip API
- Vite

### What I Learned

This project helped me practice connecting JavaScript logic to the DOM. I worked with `document.getElementById()`, click events, async functions, and API data from `fetch()`.

One important lesson was that `fetch()` and `.json()` both return promises, so both steps need to be awaited before using the advice data.

### Continued Development

I want to keep improving:

- Responsive sizing with Tailwind breakpoints
- Loading and error states for API requests
- Accessible button labels and keyboard testing
- Matching a design more closely across mobile and desktop widths

### Useful Resources

- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) - Helpful for understanding how API requests work in the browser.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Useful for checking responsive utilities and custom values.
- [Advice Slip API](https://api.adviceslip.com) - The API used for generating advice.

### AI Collaboration

I used AI support to ask debugging questions, understand JavaScript errors, review Tailwind syntax, and create this README from the project template.

## Author

- Frontend Mentor: Add your Frontend Mentor profile
