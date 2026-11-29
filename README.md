# TechDwar website

## Contact enquiries

Use Node 24 and run `npm run dev`. General enquiries, consultations and product demo requests are saved by `POST /api/enquiries`. Both Vite development and `npm run preview` include the endpoint. Open `/contact?intent=consultation` or `/contact?intent=demo&product=dentalone` to test a preselected form.

For production, serve the Vite `dist` output with SPA fallback and route `/api/enquiries` to `npm run start:api` on the same origin. The API listens on `127.0.0.1:3001` by default. Set `HOST` and `PORT` as needed. Set `TECHDWAR_DATA_DIR` to a persistent private directory outside the served files. By default the API creates `.techdwar-private/enquiries.sqlite` on first submission. Enquiries are available for follow-up in the database. A successful response contains the saved reference. Email notifications and appointment scheduling are separate integrations.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
