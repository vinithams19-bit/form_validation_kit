# Form Validation Kit

A lightweight React and Vite project that demonstrates reusable, accessible client-side form validation. The homepage explains the kit, introduces common validation patterns, and includes an interactive demo for required fields, email addresses, phone numbers, and passwords.

## Requirements

- Node.js 18 or newer
- npm

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    ValidationField.jsx   Reusable labeled field with accessible feedback
  lib/
    validation.js         Reusable field validation rules
  App.jsx                 Homepage and interactive validation demo
  main.jsx                React entry point
  styles.css              Responsive styles
index.html
vercel.json
```

## Reuse the validators

Import `validate` from `src/lib/validation.js` and pass a supported field name and value. It returns an empty string when the value is valid, or a helpful error message when it is not.

```js
import { validate } from "./src/lib/validation.js";

validate("name", "");                    // "Please fill in this field."
validate("email", "not-an-email");       // email format guidance
validate("phone", "555-123-4567");       // phone number guidance
validate("password", "short");           // minimum length guidance
```

`ValidationField` is a reusable controlled input. Pass its `value`, `onChange`, and `onBlur` props along with its label, optional hint, and validation message.

## Privacy

The demo does not send data to a server, use cookies, or write entered values to persistent storage. Values are held in component memory only while the demo is in use, and are cleared after successful validation or when the form is reset. A password is masked unless the user explicitly chooses to reveal it. Do not use this client-only demo to collect real credentials or sensitive personal information.

## Deploy to Vercel

1. Push this project to a Git provider supported by Vercel.
2. In [Vercel](https://vercel.com/new), import the repository and authorize access.
3. Keep the detected Vite framework settings (build command `npm run build`, output directory `dist`) and select **Deploy**.
4. Vercel will provide a public HTTPS URL after the deployment completes. Future pushes to the connected production branch trigger deployments automatically.

You can also deploy from the Vercel CLI after installing and authenticating it:

```bash
npm install --global vercel
vercel
```

Use `vercel --prod` to create a production deployment. A Vercel account and project authorization are required; this repository setup alone cannot create a public URL.
