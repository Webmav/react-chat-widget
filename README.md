<h1 align="center">React Chat Widget</h1>

<p align="center">
  A friendly AI chatbot website powered by Google Gemini.
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React"></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></a>
  <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Google-Gemini-4285F4?logo=googlegemini&logoColor=white" alt="Gemini"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License: MIT"></a>
</p>

<p align="center">
  <a href="https://react-chat-widget-one.vercel.app"><b>Live Demo</b></a>
</p>

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Demo](#demo)
- [Author](#author)
- [License](#license)

## About

React Chat Widget is a small website that shows a friendly AI chatbot. You type a message, send it, and the bot replies using Google's Gemini AI.

> [!NOTE]
> This project is still in beta.

## Features

- Chat with an AI assistant powered by Gemini
- A greeting message when the chat opens ("Hi, How may I help you?")
- Chat history is kept in memory, so the bot remembers earlier messages in the same session
- Shows a "thinking" state while waiting for the AI's reply
- Messages are shown in different colors so they are easy to tell apart

## Tech Stack

| Area | Tools |
| ---- | ----- |
| UI | React 19, React Router 7 |
| Build tool | Vite |
| Styling | Tailwind CSS 4 |
| AI | Google Gemini via `@google/genai` |
| Linting | Oxlint |

## How It Works

1. You type a message and press **Send**.
2. The app sends your message, along with the earlier messages in the chat, to Gemini.
3. While it waits, the app shows that the bot is thinking.
4. The reply appears in the chat.

The Gemini API is called directly from the browser, and the conversation lives in memory only, so refreshing the page starts a new chat.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### Install

```bash
git clone https://github.com/Webmav/react-chat-widget.git
cd react-chat-widget
npm install
```

### Environment Variables

| Variable | Description |
| -------- | ----------- |
| `VITE_GEMINI_API_KEY` | Your Gemini API key from Google AI Studio |

Create a `.env` file in the project root. A `.env.example` like this is a good starting point:

```dotenv
VITE_GEMINI_API_KEY=
```

> [!IMPORTANT]
> Do not commit your `.env` file. Make sure it is listed in `.gitignore`.

> [!WARNING]
> Variables that start with `VITE_` are bundled into the code that runs in the browser, and this app calls Gemini from the browser. Anyone who opens the deployed site could find the key. Use a restricted key with usage limits, and never reuse a key that matters.

### Run

```bash
npm run dev
```

Then open the local address that Vite prints in your terminal.

## Available Scripts

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with Oxlint |

## Project Structure

```text
react-chat-widget/
├── src/
│   ├── App.jsx
│   ├── components/
│   │   ├── AiChat.jsx        # chat UI and Gemini logic
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── New.jsx
│   ├── index.css
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── main.jsx
│   └── pages/
│       └── HomePage.jsx
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Roadmap

- [ ] Chat history
- [ ] And others

## Demo

[react-chat-widget-one.vercel.app](https://react-chat-widget-one.vercel.app)

## Author

**Munawar Ali (WebMav)**
GitHub: [@Webmav](https://github.com/Webmav)

## License

This project is licensed under the MIT License.

<p align="right"><a href="#react-chat-widget">Back to top</a></p>