# Priyanshu — Digital World

A responsive personal portfolio website with a 3D Three.js hero scene and an AI-powered portfolio chatbot.

## Run the website with the AI chatbot

1. Install a current Node.js LTS version.
2. Extract this folder and open it in VS Code.
3. Open the VS Code terminal in this folder.
4. Run `npm install`.
5. Copy `.env.example` and rename the copy to `.env`.
6. Add your own API key to `.env` as `OPENAI_API_KEY=...`. Never paste the key into `index.html`, `script.js`, chat, or a public repository.
7. Run `npm start`.
8. Open `http://localhost:3000` in your browser.

The AI API may have separate usage charges and availability limits. Check the provider's current pricing and ask a parent/guardian to help with any account or payment setup. Do not share your API key with anyone.

## Chatbot architecture

- `script.js` sends chat messages to the same-origin `/api/chat` endpoint.
- `server.js` validates the input and calls the OpenAI Responses API.
- The secret API key is read only by the server from `.env`.
- `.env` is excluded from Git by `.gitignore`.

The chatbot can answer questions about the portfolio using the information configured in `server.js`. It does not know private facts that are not listed on the site.

## Customize before publishing

- In `index.html`, replace `hello@example.com` with your real email address before publishing.
- Update the About text, skills and project descriptions to match your real experience.
- Add your own GitHub, Instagram, YouTube or other links if you want them shown.
- Change the page title and description in the `<head>` section.

## Files

- `index.html` — page structure and content
- `styles.css` — visual design and responsive layout
- `script.js` — Three.js scene, navigation, reveal effects and chatbot UI
- `server.js` — secure backend endpoint for AI replies
- `.env.example` — environment variable template
