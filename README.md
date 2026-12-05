# QR Generator
A Efficient yet fastest way to generate QR codes with no ~~bs~~ ads and distractions.

Does what its intended to do.. Nothing more nothing less. with awesome, sleek UI and UX!

---

Just paste your message/URL and click Generate. Done!

> You can also generate QR codes with normal text too.

Made by [Rahuletto](https://rahuletto.thedev.id) using [`segno`](https://segno.readthedocs.io/en/stable/index.html)

---

## Development

Linting and formatting are handled by [oxlint](https://oxc.rs/docs/guide/usage/linter.html) and
[oxfmt](https://oxc.rs/docs/guide/usage/formatter.html):

```sh
npm run lint         # oxlint
npm run lint:fix     # oxlint --fix
npm run format       # oxfmt
npm run format:check # oxfmt --check
```

Rules live in `.oxlintrc.json` (correctness = error, suspicious = warn) and formatting settings in
`.oxfmtrc.json`. The `.eslintrc.json` config is kept because `next build` still runs ESLint.