# Personal Expense & Subscription Tracker

A beginner-friendly MERN project based on the supplied 3-hour project guide. It supports adding, viewing, filtering, editing, deleting, and calculating the total of expenses.

## Features
- Add an expense with title, amount, category, and date
- View all transactions
- Filter by Food, Bills, Entertainment, or Other
- Search transactions by title
- Calculate the total of the currently displayed transactions
- Edit and delete transactions
- MongoDB Atlas persistence

## Requirements
- Node.js (LTS)
- npm
- MongoDB Atlas account (or a local MongoDB server)
- VS Code

## Folder structure
```text
expense-tracker/
├── backend/
│   ├── models/Expense.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/App.jsx
│   ├── src/App.css
│   ├── src/main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 1. Configure MongoDB and backend
1. Create a MongoDB Atlas cluster.
2. Create a database user and allow your current IP address in Network Access.
3. Copy the MongoDB connection string. Replace the username, password, and cluster host with your own values.
4. Open a terminal in the `backend` folder and run:

```bash
npm install
```

5. Copy `.env.example` to a new file named `.env`.
6. In `backend/.env`, set your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/expenses?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Do not upload `.env` to GitHub. Keep your real database password private.

7. Start the backend:

```bash
npm run dev
```

You should see `MongoDB Connected Successfully!` and the API URL.

Test these URLs in your browser:
- `http://localhost:5000/`
- `http://localhost:5000/api/health`

## 2. Start the React frontend
Open a second terminal in the `frontend` folder and run:

```bash
npm install
```

Copy `.env.example` to `.env`. For local development, the value should be:

```env
VITE_API_URL=http://localhost:5000/api/expenses
```

Start React:

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## 3. Test the application
- Add an expense with a title, positive amount, category, and date.
- Check that it appears in the transaction list.
- Change the category filter and verify the total changes.
- Search by expense title.
- Edit an expense and save it.
- Delete an expense and confirm it disappears.
- Refresh the page and confirm saved data is still present.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/health` | Check API status |

## 4. GitHub submission
From the project root:

```bash
git init
git add .
git commit -m "Build personal expense tracker"
```

Create an empty repository on GitHub, then connect and push using the commands GitHub provides. Do not commit either `.env` file or `node_modules`.

## 5. Deployment overview
### Backend (Render)
1. Push the project to GitHub.
2. Create a new Web Service on Render and connect the repository.
3. Set the Root Directory to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variables `MONGO_URI` and `CLIENT_URL`. Set `CLIENT_URL` to the deployed frontend URL after it is created.
7. Copy the deployed backend URL and test `/api/health`.

### Frontend (Vercel or Netlify)
1. Import the same GitHub repository.
2. Set the project/root directory to `frontend`.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable `VITE_API_URL` with the deployed backend URL followed by `/api/expenses`, for example `https://your-backend.onrender.com/api/expenses`.
6. Deploy the frontend.
7. Update the backend's `CLIENT_URL` to the deployed frontend URL and redeploy/restart the backend if needed.

**Important:** Deployment is not completed just by downloading this ZIP. You must add your own MongoDB connection string, push to GitHub, and deploy the backend and frontend. Never share your database password or upload `.env`.
