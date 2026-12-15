# ResQSetu — React Disaster Preparedness SPA

A syllabus-aligned front-end mini project built with React and Vite.

## Run locally
1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Included syllabus concepts
- **HTML/CSS/JavaScript:** semantic layout, responsive styles, event handlers and browser APIs.
- **React:** reusable `Field` and `SectionTitle` components, props, controlled inputs, local state and effects.
- **React Router basics:** multi-page SPA routes for Home, Get Help, Alerts, Safety Guide, Helplines and Preparedness Dashboard; internal links do not reload the page.
- **Context API:** `src/context/AppContext.jsx` holds global language selection and shared preparedness checklist state. Page-specific form state stays local.
- **Async/loading state:** dashboard preparedness tip displays a loading state before the result.
- **Form handling:** required fields, phone pattern, email validation, age range, minimum name length, and reusable input wrapper.
- **External links:** official NDMA, NDRF and 112 India sites open in a new tab.
- **Accessibility:** font-size controls, screen reader speech, labels, status messages and keyboard-closeable volunteer dialog.
- **Languages:** English, Hindi, Punjabi and Bengali UI translations. The selected language updates page text and the screen-reader language where browser voices are available.

## Important limitations
This is a front-end educational prototype. Forms do not send rescue requests to authorities or store personal information; the preparedness checklist exists in React state for the current app session. Alerts are informational demo content, not live alerts. For an immediate emergency in India, call 112 and follow official local guidance.

## State architecture
- Global state: language and preparedness checklist via React Context.
- Local state: selected disaster, form messages, current helpline slide, modal visibility and font-size/accessibility controls.
- Redux Toolkit/Zustand are intentionally not added: the current app is small enough for Context + local state, which is in the syllabus.
