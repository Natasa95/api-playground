# API Playground

A small React application for testing API endpoints with visual feedback for the request lifecycle, including request stages, timeout handling, cancellation, and response preview.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS

---

## How to run the project locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the app in your browser:

   http://localhost:5173

## How to test the application

You can use any public API endpoint. Below are some suggested endpoints for testing different scenarios.

For development and testing purposes, the app also includes a `mockFetch` utility function
to simulate delayed or failed responses while supporting request cancellation via `AbortSignal`.

Public API suggestions:

- ✅ Successful GET request: https://jsonplaceholder.typicode.com/posts
- ✅ Successful POST/PUT request: https://jsonplaceholder.typicode.com/posts 
  with e.g. request body: ```json{ "title": "foo", "body": "bar", "userId": 1 }```
- ✅ Successful DELETE request: https://jsonplaceholder.typicode.com/posts/1
- ⏳ Delayed response (useful for testing Waiting stage, timeout & cancellation): https://httpbin.org/delay/5
- ❌ Error responses: https://httpbin.org/status/500 or e.g. https://httpbin.org/status/404

