# Aurora Tasks

A beautiful, modern, and simple Task Management application built with Node.js, Express, and Vanilla JavaScript/CSS. 
It features a premium glassmorphism design, smooth animations, and a responsive layout.

## Features
- **Frontend**: Clean Vanilla JS and CSS architecture with no frontend framework dependency.
- **Backend**: Express.js REST API with an in-memory data store.
- **Design**: Premium glassmorphism UI, vibrant gradient background blobs, Inter font, and CSS micro-animations.
- **Responsive**: Fully responsive design that looks great on mobile and desktop.
- **Dockerized**: Includes a `Dockerfile` for easy containerization and deployment.

## Prerequisites
- Node.js (v14 or higher recommended)
- Docker (optional, for containerized running)

## Running Locally (Without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Running with Docker

1. **Build the Docker image:**
   ```bash
   docker build -t aurora-tasks .
   ```

2. **Run the container:**
   ```bash
   docker run -p 3000:3000 -d aurora-tasks
   ```

3. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure
- `server.js`: The Express backend application.
- `public/`: Contains the static frontend files.
  - `index.html`: Main HTML structure.
  - `style.css`: All styles, including animations and glassmorphism.
  - `script.js`: Frontend logic for fetching, creating, and updating tasks via API.
