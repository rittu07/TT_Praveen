# Dr. T. T. Praveen MLA, Vilavancode

Bilingual (Tamil / English) website for Dr. T. T. Praveen, Indian National Congress MLA for Vilavancode (Assembly Constituency 233, Kanniyakumari district). Residents can see his constituency work, priorities and journey, and send a request straight to his office.

Built with Next.js 16, React 19, Tailwind CSS 4 and Motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Settings

Copy `.env.example` to `.env.local` and fill in:

- `OFFICE_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: where request-form submissions are emailed. Without them the live site refuses requests instead of losing them.
- `NEXT_PUBLIC_SITE_URL`: the live address, used for WhatsApp / social share previews.

## Where things are

- `content/site.ts`: all text in both languages, office contact details, photo captions.
- `components/`: page sections.
- `app/api/request/route.ts`: the request form handler (validation, spam trap, email).
- `public/photos/`: site photos. `content/blur.ts` holds their loading previews.
- `DESIGN.md`: colours, type, motion and phone patterns. `PRODUCT.md`: audience and content rules.
