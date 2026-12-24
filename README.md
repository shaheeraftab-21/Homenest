# HomeNest (React + Express + MongoDB)

HomeNest real estate website. Frontend: React (Vite + React Router). Backend: Node.js, Express, MongoDB (Mongoose).

## Run (2 terminals)

**1. Backend** (needs MongoDB running locally, or a MongoDB Atlas URI)
```
cd server
npm install
copy .env.example .env      (Linux/Mac: cp .env.example .env)
npm run seed                (adds the 6 sample properties, run once)
npm run dev                 (API on http://localhost:5000)
```

**2. Frontend**
```
npm install
npm run dev                 (opens on http://localhost:5173)
```
Vite proxies `/api` to the backend, so no extra setup is needed.

## Features
- Home page with hero search, featured properties and inquiry form
- Buy / Rent page with filters (text, max price, type, purpose) and sorting by price
- Property details page (`/properties/:id`) with inquiry form, Edit and Delete buttons
- Post Property form with validation, saved to MongoDB (create), Edit page (update), Delete
- Inquiries are saved in MongoDB
- Favorites: heart icon on cards, Saved page, live count in the navbar (Context API + localStorage)
- Loading and error states, 404 Not Found page

## REST API
| Method | URL | Purpose |
|---|---|---|
| GET | /api/properties | list all properties |
| GET | /api/properties/:id | one property |
| POST | /api/properties | create |
| PUT | /api/properties/:id | update |
| DELETE | /api/properties/:id | delete |
| POST | /api/inquiries | save an inquiry |
| GET | /api/inquiries | list inquiries |

## React concepts used
- Components and props, `useState`, `useEffect`, `useCallback`
- React Router (`Routes`, `Link`, `NavLink`, `useParams`, `useSearchParams`, `useNavigate`)
- Context API with a custom hook (`useApp`), fetch calls in `src/api.js`
- Controlled forms, conditional rendering, loading/error states

## Structure
- `src/pages/` Home, Properties, Details, PostProperty (post + edit), Saved, NotFound
- `src/components/` Navbar, Footer, PropertyCard, PropertyList, InquiryForm, DataState
- `src/context/AppContext.jsx` shared state and CRUD functions
- `src/api.js` all backend requests
- `server/` Express app: `models/` (Property, Inquiry), `routes/`, `seed.js`, `server.js`

## Deploy
- Database: MongoDB Atlas (free). Backend: Render (root `server`, start `npm start`, env `MONGO_URI`).
- Frontend: Vercel, with env `VITE_API_URL` set to the Render URL (`vercel.json` handles page refresh on routes).
