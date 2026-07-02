# Personal Portfolio — Full Stack

A portfolio site with a real backend: projects and skills are stored in
MongoDB and served through a REST API, instead of being hardcoded into the
HTML. A contact form writes visitor messages to the database too.

```
portfolio-website/
├── backend/           Express REST API + MongoDB (Mongoose)
│   ├── models/         Project, Skill, Message schemas
│   ├── routes/         /api/projects, /api/skills, /api/contact
│   ├── middleware/      admin-key auth for write routes
│   ├── config/db.js     Mongo connection
│   ├── seed.js          sample data loader
│   └── server.js
└── frontend/          Plain HTML/CSS/JS (no build step)
    ├── index.html
    ├── css/style.css
    └── js/{config.js, main.js}
```

## How it fits together

- The **frontend** is static HTML/CSS/JS — open it with any static host.
- The **backend** exposes a JSON API and is the only thing that talks to
  the database.
- The frontend calls the API's `GET /api/projects` and `GET /api/skills`
  on page load, and `POST /api/contact` when the form is submitted.
- Creating/editing/deleting projects or skills requires an admin key
  (see below) — you don't need a login UI to manage your own content,
  just call the API with a tool like `curl` or Postman.

## 1. Run it locally

### Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env: paste your MongoDB connection string and pick an ADMIN_API_KEY
npm run seed     # loads example projects/skills so the site isn't empty
npm run dev      # starts the API on http://localhost:5000
```

You need a MongoDB database. The free tier of **MongoDB Atlas**
(https://www.mongodb.com/atlas) is the easiest path:
1. Create a free cluster.
2. Database Access → add a database user + password.
3. Network Access → allow access from anywhere (`0.0.0.0/0`) for now.
4. Connect → Drivers → copy the connection string into `MONGODB_URI`
   in your `.env`.

### Frontend

The frontend is static — just open `frontend/index.html` in a browser,
or serve it so relative paths behave the same as in production:

```bash
cd frontend
npx serve .
```

By default `frontend/js/config.js` points at `http://localhost:5000/api`,
which matches the backend's default port.

### Try it

- Visit the frontend — projects and skills should load from the API.
- Submit the contact form — it saves a `Message` document.
- Add a project without a UI:
  ```bash
  curl -X POST http://localhost:5000/api/projects \
    -H "Content-Type: application/json" \
    -H "x-admin-key: <your ADMIN_API_KEY>" \
    -d '{"title":"My App","summary":"Short one-liner","techStack":["React","Node"],"status":"shipped"}'
  ```

## 2. Deploy

A static frontend and a Node API deploy differently, so they go to two
places. (Heroku no longer has a free tier — **Render** or **Railway**
are the closest free equivalents for the backend.)

### Backend → Render (or Railway)

1. Push this repo to GitHub.
2. On Render: New → Web Service → connect the repo, set root directory
   to `backend`.
3. Build command: `npm install` — Start command: `npm start`.
4. Add environment variables: `MONGODB_URI`, `ADMIN_API_KEY`,
   `CORS_ORIGIN` (set this to your deployed frontend URL once you have
   it, e.g. `https://yourname.netlify.app`).
5. Deploy. Note the resulting URL, e.g. `https://yourapp.onrender.com`.

### Frontend → Netlify or Vercel

1. In `frontend/js/config.js`, change `API_BASE_URL` to your deployed
   backend URL, e.g. `https://yourapp.onrender.com/api`.
2. **Netlify:** New site from Git → set the base directory to
   `frontend` → no build command needed (it's static) → publish
   directory `frontend`.
   **Vercel:** New Project → Root Directory `frontend` → Framework
   preset "Other" → deploy.
3. Once you have the frontend's live URL, go back to Render and update
   `CORS_ORIGIN` to match it exactly (so the API only accepts requests
   from your site).

### After deploying

Re-run the seed script against your production database (or the
`curl` example above with your Render URL) so your live site has real
project data.

## 3. Customize it

- Swap the placeholder name/copy in `frontend/index.html`.
- Add real projects/skills via the API instead of the seed script once
  you're happy with the format.
- The design system (colors, type, spacing) lives entirely in
  `frontend/css/style.css` as CSS custom properties at the top of the
  file — change the palette there.
- Want PostgreSQL instead of MongoDB? Swap `mongoose` models for an
  ORM like Prisma or Sequelize; the route files show the exact shape
  of data each endpoint expects, so the frontend won't need changes.

## API reference

| Method | Route              | Auth  | Description                        |
|--------|--------------------|-------|-------------------------------------|
| GET    | `/api/health`      | none  | Health check                        |
| GET    | `/api/projects`    | none  | List all projects                   |
| GET    | `/api/projects/:id`| none  | Get one project                     |
| POST   | `/api/projects`    | admin | Create a project                    |
| PUT    | `/api/projects/:id`| admin | Update a project                    |
| DELETE | `/api/projects/:id`| admin | Delete a project                    |
| GET    | `/api/skills`      | none  | List all skills                     |
| POST   | `/api/skills`      | admin | Create a skill                      |
| PUT    | `/api/skills/:id`  | admin | Update a skill                      |
| DELETE | `/api/skills/:id`  | admin | Delete a skill                      |
| POST   | `/api/contact`     | none  | Submit contact form                 |
| GET    | `/api/contact`     | admin | Read submitted messages             |

Admin routes require header `x-admin-key: <ADMIN_API_KEY>`.
