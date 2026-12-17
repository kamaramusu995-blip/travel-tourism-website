# Salone Trails: Travel and Tourism Website

Mini Project 4 for the TpGroup Year 5 Engineers programme.

Salone Trails promotes tourist destinations in Sierra Leone. Visitors can search destinations, browse a picture gallery, compare travel packages and prices, and send a booking enquiry. Staff can sign in to see every enquiry, with the date and time it arrived.

"Salone Trails" is a made-up brand for practice. Prices are illustrative, and the pictures are drawn illustrations standing in for photos.

---

## Features

| Brief requirement | Where it is |
|---|---|
| Popular tourist destinations | Home page (`/`) and Destinations (`/destinations`), with one page per place (`/destinations/tiwai-island`) |
| Destination search | `/destinations`: search by text, filter by region and type of place. The home page search box sends you there |
| Image gallery | `/gallery`: category filter, full-screen viewer, arrow keys move between pictures |
| Travel packages and prices | `/packages`: duration, price per person, what is included, group size |
| Booking enquiry form | `/enquire`: validated in the browser and again on the server, saved with date and time, reference number shown |
| Responsive navigation | Links in a row on wide screens, "Menu" button on phones |
| Viewing enquiries (extra) | `/admin`: password-protected list of enquiries, newest first |

---

## Run it on your laptop

### 1. Install Node.js

Install **Node.js 22 LTS or newer** from <https://nodejs.org>. To check your version, open a terminal (Command Prompt, PowerShell or Terminal) and run:

```bash
node -v
```

It should print `v22.x.x` or higher.

### 2. Unzip and open the folder

Unzip `salone-trails.zip`, then open a terminal **inside** the `salone-trails` folder. In VS Code: File > Open Folder, then Terminal > New Terminal.

### 3. Install the packages

```bash
npm install
```

This creates a `node_modules` folder. It takes a minute or two the first time.

### 4. Create your settings file

Copy `.env.example` to a new file called `.env.local`:

```bash
# Windows (Command Prompt or PowerShell)
copy .env.example .env.local

# macOS or Linux
cp .env.example .env.local
```

Open `.env.local` and change `ADMIN_PASSWORD` to a password of your own (at least 8 characters). Leave `DATABASE_URL` commented out for now.

### 5. Start the site

```bash
npm run dev
```

Open <http://localhost:3000> in your browser. Changes you save in the code appear in the browser straight away.

To stop the server, press `Ctrl + C` in the terminal.

### 6. Try the enquiry flow

1. Go to **Enquire**, fill in the form and press **Send enquiry**. Try leaving fields empty first to see the error messages.
2. Go to <http://localhost:3000/admin>, sign in with your `ADMIN_PASSWORD`, and your enquiry appears in the list.

On your laptop, enquiries are saved in `data/enquiries.json`. You can open that file to see exactly what was stored.

---

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server at http://localhost:3000 |
| `npm test` | Runs the automated tests in `tests/` |
| `npm run typecheck` | Checks the TypeScript code for type errors |
| `npm run build` | Builds the production version (Vercel runs this when you deploy) |
| `npm start` | Runs the production build locally (run `npm run build` first) |

---

## How the project is organised

```
salone-trails/
├── app/                      Pages and API routes (Next.js App Router)
│   ├── page.tsx              Home page
│   ├── destinations/         Destinations list + one page per destination ([slug])
│   ├── packages/             Packages and prices
│   ├── gallery/              Image gallery
│   ├── enquire/              Booking enquiry page
│   ├── admin/                Staff page listing enquiries
│   ├── api/enquiries/        Node.js back end: receives and saves enquiries
│   ├── api/admin/            Staff sign-in and sign-out
│   ├── layout.tsx            Header, footer and fonts shared by every page
│   └── globals.css           All styles, with comments for each section
├── components/               Reusable building blocks (header, cards, form, gallery…)
├── lib/                      Data and logic
│   ├── destinations.ts       Destination content: edit this to add places
│   ├── packages.ts           Package content and prices
│   ├── gallery.ts            Gallery items
│   ├── site.ts               Site name, contact details, currency, menu links
│   ├── search.ts             Destination search logic
│   ├── enquiry-schema.ts     Validation rules, shared by browser and server
│   ├── enquiry-store.ts      Saves enquiries (JSON file locally, Postgres online)
│   └── admin-auth.ts         Password check for /admin
├── tests/                    Automated tests (npm test)
├── db/schema.sql             Database table for enquiries
└── .env.example              Template for your settings
```

### How an enquiry travels through the app

1. `components/EnquiryForm.tsx` checks the fields in the browser using `lib/enquiry-schema.ts`.
2. If everything is valid, it sends the data as JSON to `POST /api/enquiries`.
3. `app/api/enquiries/route.ts` (the Node.js back end) checks the data again with the **same** rules. Anyone can send data to a server without using our form, so the server must never trust the browser.
4. `lib/enquiry-store.ts` adds a reference number and the date and time, then saves it.
5. The browser shows "Enquiry sent" with the reference number.

---

## Changing the content

- **Add a destination:** copy one object in `lib/destinations.ts`, give it a new unique `slug`, and it appears on every page and in search.
- **Add or change a package:** edit `lib/packages.ts`. `destinationSlugs` links a package to destinations.
- **Change the name, email, phone or currency:** edit `lib/site.ts`.

### Using real photos

The site draws illustrations so it works without any image files. To use photos:

1. Put the photo in `public/images/`, for example `public/images/tokeh.jpg`.
2. In `lib/destinations.ts` (or `lib/gallery.ts`), add `image: "/images/tokeh.jpg"` and `imageCredit: "Photographer name, licence"`.

Only use photos you took yourself, photos TpGroup owns, or photos licensed for reuse, such as from Wikimedia Commons or Unsplash. Always fill in the credit. Do not copy pictures from Google Images.

---

## Deploying to Vercel (live link)

Vercel does **not** keep files that the app writes, so `data/enquiries.json` would be lost on the live site. Online, enquiries must go into a database.

### 1. Push the code to GitHub

```bash
git init
git add .
git commit -m "Salone Trails travel website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/salone-trails.git
git push -u origin main
```

`.gitignore` already keeps `node_modules`, `.env.local` and `data/` out of GitHub. Never commit `.env.local`.

### 2. Create a free Postgres database

1. Sign up at <https://supabase.com> and create a new project.
2. Go to **Connect** and copy the connection string (the "Transaction pooler" one works well with Vercel). Replace `[YOUR-PASSWORD]` with your database password.
3. Optional: in **SQL Editor**, run `db/schema.sql`. The app also creates the table automatically the first time an enquiry arrives.

Any Postgres database works, including Neon.

### 3. Import the project into Vercel

1. Go to <https://vercel.com>, choose **Add New > Project**, and import your GitHub repository.
2. Under **Environment Variables**, add:
   - `ADMIN_PASSWORD`: your staff password
   - `DATABASE_URL`: the connection string from Supabase
3. Click **Deploy**. Vercel gives you the public link.

To test the database from your laptop, put the same `DATABASE_URL` in `.env.local` and restart `npm run dev`.

---

## Testing checklist (before submission)

Automated:

- [ ] `npm test` passes
- [ ] `npm run build` finishes without errors

By hand, on a phone, a tablet (or a narrow browser window) and a desktop:

- [ ] Every menu link works; the "Menu" button opens and closes on a phone
- [ ] Searching "beach" on the home page shows only beaches
- [ ] Region and type filters work, and "Clear filters" resets them
- [ ] A search with no matches shows the "No destinations match" message
- [ ] Gallery viewer opens, Next/Previous and arrow keys work, Escape closes it
- [ ] Every "Enquire about this package" button pre-selects that package
- [ ] Sending the form empty shows an error for each required field
- [ ] A past date, an invalid email and 0 travellers are each rejected
- [ ] A valid enquiry shows "Enquiry sent" with a reference number
- [ ] The enquiry appears in `/admin` with the correct date and time
- [ ] A wrong admin password is rejected
- [ ] The site can be used with the keyboard alone (Tab, Enter, Escape)

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm` is not recognised | Install Node.js, then close and reopen the terminal |
| `Port 3000 is in use` | Next.js picks another port automatically; use the address it prints |
| `/admin` says "The staff page is switched off" | Create `.env.local` with `ADMIN_PASSWORD` (8+ characters) and restart `npm run dev` |
| Enquiries disappear on the live site | Add `DATABASE_URL` in Vercel's Environment Variables and redeploy |
| Errors after changing `.env.local` | Stop the server with `Ctrl + C` and run `npm run dev` again |

---

## Technology

- **Front end:** React 19 and Next.js 16 (App Router), TypeScript, plain CSS
- **Back end:** Next.js Route Handlers running on Node.js
- **Validation:** Zod, shared between browser and server
- **Database:** Postgres through the open-source `postgres` package (online); a JSON file while developing
- **Fonts:** Bricolage Grotesque and Source Sans 3, bundled through Fontsource (open-source licences)
- **Version control:** Git and GitHub
- **Hosting:** Vercel
