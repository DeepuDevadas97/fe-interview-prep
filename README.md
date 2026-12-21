# Frontend interview prep

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Open the local URL Vite prints.
Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build` before submitting.

| # | Question | PR link |
|---|---|---|
| 1 | Todo App | [#1](https://github.com/DeepuDevadas97/fe-interview-prep/pull/1) |
| 2 | Live Search | [#2](https://github.com/DeepuDevadas97/fe-interview-prep/pull/2) |
| 3 | Registration Wizard | [#3](https://github.com/DeepuDevadas97/fe-interview-prep/pull/3) |
| 4 | Data Table | [#4](https://github.com/DeepuDevadas97/fe-interview-prep/pull/4) |
| 5 | Login & Session Handling | [#5](https://github.com/DeepuDevadas97/fe-interview-prep/pull/5) |

## Demo guide

- /todo saves tasks and the active filter on this browser.
- /search uses DummyJSON and needs internet access.
- /register saves drafts locally until submission. Use sample details.
- /table supports shareable query parameters. Try /table?sort=-Name&size=25&page=2.
- /account and /account?view=admin use a demo server in Vite dev and preview. Sign in as user or admin with password demo. Static hosting alone cannot serve this API.

The mock server uses an in-memory session with a 10-minute HttpOnly refresh cookie. The access token stays in JavaScript memory for 30 seconds. On the admin page wait 31 seconds and click Reload data. Network should show three expired requests, one refresh and three retries. Restarting Vite clears sessions.
