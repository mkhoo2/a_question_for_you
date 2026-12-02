# A question for you

A small interactive date invitation built with Next.js. The flow asks the recipient a question, lets them choose a date plan, and emails the confirmation through Resend.

## Requirements

- Node.js 20 or newer
- pnpm
- A [Resend](https://resend.com/) account and API key

## Setup

Install dependencies and create a local environment file:

```powershell
pnpm install
Copy-Item .env.example .env.local
```

Set the environment variables in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_NAME` | Name shown in the invitation. Defaults to `Alex`. |
| `EMAIL_TO` | Email address that receives the confirmation. |
| `RESEND_KEY` | Resend API key. Keep this secret; do not use a `NEXT_PUBLIC_` prefix. |
| `RESEND_FROM` | Sender address. Defaults to `onboarding@resend.dev`. |

Resend's `onboarding@resend.dev` sender is for testing and has recipient restrictions. To send to other recipients, verify a domain in Resend and set `RESEND_FROM` to an address on that domain.

Start the development server:

```powershell
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Restart the server after changing environment variables.

## Scripts

```powershell
pnpm dev    # Start the development server
pnpm lint   # Run ESLint
pnpm build  # Create a production build
pnpm start  # Serve the production build
```

Set the same environment variables in your deployment platform before deploying. Local `.env*` files are ignored by Git; never commit API keys.
