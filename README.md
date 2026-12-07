# React Cards

A flashcards app for reviewing React concepts. Browse questions,
check answers, track progress, add and edit your own cards. A learning
project. (The question content is in Russian.)

🔗 Live demo: https://react-cards-app-q2pt.onrender.com
(free hosting: the first load may take up to a minute)


## Features
- Cards with difficulty level, completion status and a short answer
- Search by question text
- Sorting by level and by completion status
- Server-side pagination with a selectable page size (10 to 100)
- Light and dark theme switch
- Separate page for each question
- Add and edit cards (protected routes, available after login)
- Loading, error and empty-result states

## Tech stack
React 19, TypeScript, Vite, React Router, json-server (REST API),
react-toastify, CSS Modules. Tooling: ESLint, Prettier, Husky.

## What I practiced
- Functional components and hooks: useState, useEffect, useMemo, useRef,
  useEffectEvent, a custom `useFetch` hook
- Fetching data from a REST API with pagination and sorting through
  query parameters
- React Router: nested routes, dynamic params, protected routes with redirect
- Code splitting with `React.lazy` and `Suspense` for the add and edit pages
- Context API for authentication and theme; login state saved in localStorage
- Typing components, props and API data with TypeScript
- Reusable UI components styled with CSS Modules and CSS variables
- Responsive layout

## Possible improvements
- Move search to the server (right now it filters only the current page)
- Real backend and authentication (login is simulated on the client)
- Tests with React Testing Library

![Home, dark theme](screenshots/home-dark.webp)
![Home, light theme](screenshots/home-light.webp)
![Question page](screenshots/question-page.webp)
![Edit question](screenshots/edit-question.webp)
![Mobile view](screenshots/mobile-view.webp)