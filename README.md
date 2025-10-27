📰 News Feed App

A simple and stylish React-based News Feed App that fetches live news articles using a free public News API.
The app includes search functionality, category filters, loading and error states, and clean UI styling powered by Tailwind CSS.

🎯 Objective

To build an interactive, responsive news application that dynamically displays real-time news content fetched from an API, demonstrating skills in:

React Functional Components

Hooks (useState, useEffect)

Tailwind CSS

API Integration and Async Fetching

⚙️ Tech Stack
Component	Technology
Frontend	React.js (Functional Components + Hooks)
Styling	Tailwind CSS
API	NewsAPI.org
 or GNews.io

Deployment	Netlify / Vercel
Version Control	Git + GitHub
✨ Features

✅ Fetches and displays latest news articles with:

Title

Image

Description or short content

✅ Search bar to filter articles by keyword

✅ Loading and error handling states

✅ Responsive design using Tailwind

✅ (Optional Bonus Features)

Category filters (Technology, Sports, Business, etc.)

Dark/Light theme toggle

Pagination or infinite scroll

🧩 Project Structure
news-feed-app/
├── src/
│   ├── components/
│   │   ├── NewsList.jsx
│   │   ├── NewsItem.jsx
│   │   └── SearchBar.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── public/
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md

🧠 How to Run Locally

1️⃣ Clone this repository

git clone https://github.com/<your-username>/news-feed-app.git
cd news-feed-app


2️⃣ Install dependencies

npm install


3️⃣ Run the app
If using Vite:

npm run dev


If using Create React App:

npm start


4️⃣ Open in browser

http://localhost:5173


or

http://localhost:3000

🔑 API Configuration

Get a free API key from:

https://newsapi.org/

or

https://gnews.io/

Create a .env file in your project root:

VITE_NEWS_API_KEY=your_api_key_here


Access it in your code as:

const apiKey = import.meta.env.VITE_NEWS_API_KEY;

🌐 Deployment

The app is deployed on Netlify (or Vercel).
You can view the live version here:
👉 Live Demo

🧑‍💻 Developer

Name: Surja Mondal
Role: Frontend Developer | React Enthusiast