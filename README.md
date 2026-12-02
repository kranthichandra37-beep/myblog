# MyBlog

A simple Node.js blog app built with Express, EJS, and MongoDB.

## What this project is about

**MyBlog** is a beginner-friendly full-stack blogging web app. You can create, list, view, and delete blog posts, all stored in MongoDB and rendered server-side with EJS templates.

It’s useful as a learning / practice project for:

- Building an Express server and REST-style routes
- Connecting to MongoDB with Mongoose
- Server-side rendering with EJS views
- Handling forms and CRUD for blog posts (title, snippet, and body)
- Configuring the app with environment variables (`.env`)

The app includes a home/blogs list, a create-post form, individual post pages, an about page, and a 404 page.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- A MongoDB database — either [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud) or MongoDB running locally

## 1. Install dependencies

```bash
npm install
```

## 2. Get your MongoDB URI

### Option A — MongoDB Atlas (recommended)

1. Sign up / log in at [https://cloud.mongodb.com](https://cloud.mongodb.com).
2. Create a **free cluster** (M0).
3. Under **Database Access**, create a database user with a username and password.  
   Save the password — you’ll need it for the URI.
4. Under **Network Access**, click **Add IP Address**:
   - For local development you can use **Add Current IP Address**, or temporarily allow `0.0.0.0/0` (anywhere). Prefer your own IP for security.
5. Go to **Database** → **Connect** → **Drivers**.
6. Copy the connection string. It looks like:

   ```text
   mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/?retryWrites=true&w=majority
   ```

7. Replace `USER` and `PASSWORD` with your database user credentials.  
   If your password has special characters (`@`, `#`, `/`, etc.), [URL-encode](https://www.urlencoder.org/) them.
8. Optionally add a database name before the `?`:

   ```text
   mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/myblog?retryWrites=true&w=majority
   ```

### Option B — Local MongoDB

1. Install and start [MongoDB Community Server](https://www.mongodb.com/try/download/community).
2. Use this URI:

   ```text
   mongodb://127.0.0.1:27017/myblog
   ```

## 3. Create your `.env` file

1. Copy the example env file:

   ```bash
   # Windows (PowerShell)
   Copy-Item .env.example .env

   # macOS / Linux
   cp .env.example .env
   ```

2. Open `.env` and set your values:

   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string_here
   ```

   Example with Atlas:

   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/myblog?retryWrites=true&w=majority
   ```

   Example with local MongoDB:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/myblog
   ```

> **Security:** Never commit `.env` — it is already listed in `.gitignore`. Only commit `.env.example` (placeholders, no real secrets).

## 4. Start the app

```bash
npm start
```

The server starts only after MongoDB connects successfully. Then open:

**http://localhost:3000**

If `PORT` in `.env` is something else (for example `4000`), use that port instead.

## Troubleshooting

| Problem | What to check |
|--------|----------------|
| `Missing MONGODB_URI` | Create `.env` from `.env.example` and set `MONGODB_URI`. |
| `ENOTFOUND` / DNS error | Atlas cluster name is wrong, or the cluster was deleted. Create a new cluster and update the URI. |
| Authentication failed | Wrong username/password, or password needs URL-encoding. |
| Connection timed out | Add your IP under Atlas **Network Access**. |
| Port already in use | Change `PORT` in `.env`, or stop the other process using that port. |

## Project scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm start` | Start the server (`node app`) |

## Tech stack

- Express
- EJS
- Mongoose / MongoDB
- dotenv
- Morgan
