# SPCS Billing and Operations

The invoice app is the GitHub Pages home page (`index.html`). The certificate
and staff manager apps are available from the top-right links and live under
`pages/`.

## GitHub Pages

In the repository settings, publish from the `main` branch and the root
directory. The root `index.html` opens the invoice app.

## Firebase

All three pages load their Firebase web configuration from
[`firebase-config.js`](./firebase-config.js) and use the `spcs-billing`
Firebase project. Sign in with the same Firebase Authentication account used
by the invoice app. The certificate page reads saved invoices to prefill
certificate details; staff manager data remains in its own `portal` collection
in the same Firestore database.

Firebase web configuration is public client configuration, not a secret.
Firestore and Authentication rules must continue to enforce access on the
server. The manager page requires the existing rules to permit its `portal`
collection.