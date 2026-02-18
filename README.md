# CodeKid

A children-friendly mobile app that teaches **HTML**, **CSS**, **JavaScript**, **React.js**, **Angular**, **Next.js**, and **Node.js** with a structured curriculum, hands-on exercises, quizzes, and a certificate on completion.

**App and training courtesy [TABSSOFT](https://tabssoft.com).**

## Features

- **Study plans**: Choose a schedule that fits your pace:
  - **2 weeks** – Quick & fun (minimum)
  - **1 month** – Steady pace
  - **2 months** – Relaxed
  - **3 months** – Maximum flexibility

- **Staged learning**: Each stage includes:
  1. A short lesson (child-friendly text)
  2. A hands-on exercise (multiple choice)
  3. A quiz – **you must pass (70%+) to unlock the next stage**

- **Certificate**: After completing all 42 stages, the app awards a **Certificate of Completion**.

- **Parent / Settings**: From the Welcome screen or via **Settings** on the course screen, parents can open **Parent & settings** to **reset progress** (with confirmation). This clears all progress and the certificate so the learner can start again.

- **Curriculum source**: Course structure is aligned with [freeCodeCamp](https://www.freecodecamp.org/). Lesson content is written for elementary learners.

## Tech stack

- **React Native** with **Expo** (iOS, Android, web)
- **TypeScript**
- **@react-navigation/native** + **native-stack**
- **AsyncStorage** for progress and certificate

## Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the app**
   ```bash
   npx expo start
   ```

3. **Run on device/simulator**
   - Scan the QR code with **Expo Go** on your phone, or
   - Press **a** for Android emulator / **i** for iOS simulator / **w** for web.

## Project structure

- `App.tsx` – Root component and navigation (Welcome → Schedule → Parent → Course → Lesson → Exercise → Quiz → Certificate).
- `src/context/AppContext.tsx` – Global state (progress, schedule, child name).
- `src/screens/` – Welcome, Schedule, Parent, Course, Lesson, Exercise, Quiz, Certificate.
- `src/data/` – Schedules (2 weeks–3 months), course content (42 stages).
- `src/services/` – `curriculumApi.ts` (freeCodeCamp GraphQL), `progressStorage.ts` (AsyncStorage).
- `src/types/course.ts` – Types for schedules, stages, exercises, quizzes, progress, certificate.

## Curriculum (42 stages)

- **HTML** (6): What is HTML, head/body, headings, paragraphs, links, images.
- **CSS** (6): What is CSS, selectors, colors, fonts, classes, box model.
- **JavaScript** (6): What is JS, variables, numbers/strings, functions, if/else, loops.
- **React.js** (6): What is React, components, JSX, props, state, events.
- **Angular** (6): What is Angular, components, data binding, services, routing, directives.
- **Next.js** (6): What is Next.js, pages/routing, server/client, links, API routes, deploying.
- **Node.js** (6): What is Node.js, running Node, modules/npm, simple server, APIs, packages.

Each stage has one exercise and a short quiz. Passing the quiz (70%+) unlocks the next stage; completing all stages unlocks the certificate.

## License

MIT. App and training courtesy TABSSOFT. Curriculum structure from freeCodeCamp (freeCodeCamp.org).
