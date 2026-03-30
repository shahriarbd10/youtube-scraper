# YouTube Scrapper Starter (Next.js)

This project is a Next.js App Router starter that searches YouTube videos through a secure server API route.

## Project Files

- `src/app/page.tsx`: Client UI for searching and showing results.
- `src/app/api/youtube/search/route.ts`: Server route that calls YouTube Data API v3.
- `.env.local.example`: Environment variable template.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create your local env file:

```bash
cp .env.local.example .env.local
```

3. Add your key in `.env.local`:

```env
YOUTUBE_API_KEY=your_youtube_data_api_v3_key_here
```

4. Run the app:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Google Cloud / YouTube API Setup (Step-by-Step)

1. Go to Google Cloud Console: https://console.cloud.google.com/
2. Create a new project (or choose an existing one).
3. Open APIs & Services -> Library.
4. Search for **YouTube Data API v3** and click **Enable**.
5. Go to APIs & Services -> Credentials.
6. Click **Create Credentials** -> **API key**.
7. Copy the key and add it to `.env.local` as `YOUTUBE_API_KEY`.
8. Restrict the key:
	 - API restrictions -> Restrict key -> select **YouTube Data API v3**.
	 - Application restrictions:
		 - Local dev: None (quickest for testing).
		 - Production web app: HTTP referrers and add your domain.
9. Save changes and restart the Next.js dev server.

## API Endpoint

Use this local endpoint from your browser or app:

`/api/youtube/search?q=nextjs&maxResults=10`

The server route keeps your API key out of the browser.
