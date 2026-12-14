# ✉️ Smart Email Assistant with Spring Boot & AI

An AI-powered email assistant that automatically generates contextual, tone-specific email replies using **Spring Boot**, **Google Gemini AI**, **React**, and a **Chrome Extension** (Manifest v3).

---

## 🌟 Key Features

- 🤖 **Contextual AI Email Generation:** Generates customized email replies based on user prompts and selected tones (e.g., Professional, Casual).
- 🔌 **Chrome Extension Integration:** Directly injects AI action buttons into the Gmail composer UI.
- ⚛️ **React Frontend Dashboard:** Responsive Web UI to test and customize generated email responses.
- ⚡ **Spring Boot Reactive Backend:** Built with Spring Boot and WebClient for efficient API communication with Google Gemini AI.
- 🐳 **Dockerized Deployment:** Multi-stage Dockerfile setup for lightweight container creation and seamless Render deployment.

---

## 🛠️ Tech Stack

- **Backend:** Java 21, Spring Boot 3, Spring WebFlux (`WebClient`), Maven
- **AI Engine:** Google Gemini AI API (`gemini-3.5-flash-lite`)
- **Frontend:** React.js, JavaScript, HTML5/CSS3
- **Browser Extension:** Chrome Extension API (Manifest v3, DOM Manipulation)
- **DevOps & Cloud:** Docker, Render Cloud Platform, Git

---

## 🔗 Live Backend API

- **Base URL:** `https://smart-email-assistant-hlwj.onrender.com`
- **POST Endpoint:** `/api/email/generate`

```json
// Sample Request Body
{
  "emailContent": "Can we reschedule our meeting to tomorrow at 3 PM?",
  "tone": "professional"
}
