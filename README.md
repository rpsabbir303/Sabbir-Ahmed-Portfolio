# MD. Sabbir Ahmed — Portfolio

Personal portfolio for MD. Sabbir Ahmed, Lead UI/UX & Product Designer. The site presents selected product work, a resume, and a contact form that delivers email through Gmail SMTP.

Live site: [https://sabbirahmeduiux.vercel.app](https://sabbirahmeduiux.vercel.app)

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Nodemailer with Gmail SMTP

## Install

```bash
npm install
```

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` and replace the placeholders. `.env.local` is ignored by Git. Never commit real credentials.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `EMAIL_USER` | Yes, for email | Gmail address used to send mail |
| `EMAIL_PASS` | Yes, for email | Google App Password |
| `SMTP_EMAIL` | No | Alias for `EMAIL_USER` |
| `SMTP_PASSWORD` | No | Alias for `EMAIL_PASS` |
| `SMTP_HOST` | No | Defaults to `smtp.gmail.com` |
| `SMTP_PORT` | No | Defaults to `587` |
| `SMTP_FROM` | No | From address shown on outgoing mail |
| `ALLOW_SMTP_TEST` | No | Set to `true` only to enable `/api/contact/test` in production |
| `SMTP_TEST_SECRET` | No | Required with the header `x-smtp-test-secret` when the test route is enabled in production |

## SMTP

The contact form sends a message to the portfolio inbox and an auto-reply to the visitor. Credentials stay on the server. The app accepts a Google App Password in `EMAIL_PASS`.

`GET /api/contact/test` is available in local development. In production it returns 404 unless `ALLOW_SMTP_TEST=true` and the request includes the matching `SMTP_TEST_SECRET`.

## Rate limiting

Contact submissions are limited to 5 per hour per client with an in-memory limiter.

## Routes

- `/` homepage, including the contact form
- `/portfolio`
- `/resume`
- `POST /api/contact`
- `GET /sitemap.xml`
- `GET /robots.txt`

The resume download uses `public/resume/MD_Sabbir_Ahmed_CV.pdf`.

## Deployment

Deploy the existing project to Vercel. Do not commit `.env.local`.

1. Import the repository in Vercel.
2. Set the environment variables listed above in the Vercel project settings.
3. Leave `ALLOW_SMTP_TEST` unset in production.
4. Deploy from the main branch.

Required production variables for email:

- `EMAIL_USER`
- `EMAIL_PASS`

## Security notes

- Contact API responses do not include stack traces, SMTP internals, or honeypot values.
- Security headers are set in `next.config.ts`.
- Strict-Transport-Security is sent only on Vercel production.
- Search engines are allowed to index public pages and disallowed from `/api/`.
