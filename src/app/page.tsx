"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

type YoutubeSearchItem = {
  id?: { videoId?: string };
  snippet?: {
    title?: string;
    channelTitle?: string;
    description?: string;
    thumbnails?: {
      medium?: { url?: string };
      default?: { url?: string };
    };
  };
};

type YoutubeSearchResponse = {
  items?: YoutubeSearchItem[];
  error?: string;
};

export default function Home() {
  const [query, setQuery] = useState("next.js tutorial");
  const [items, setItems] = useState<YoutubeSearchItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(
        `/api/youtube/search?q=${encodeURIComponent(query)}&maxResults=10`,
      );

      const payload: YoutubeSearchResponse = await response.json();

      if (!response.ok) {
        setItems([]);
        setError(payload.error ?? "Search failed");
        return;
      }

      setItems(payload.items ?? []);
    } catch {
      setItems([]);
      setError("Unexpected network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-12">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">YouTube Search Starter</h1>
        <p className="text-sm text-zinc-600">
          Search videos through a secure server route in Next.js.
        </p>
      </section>

      <form onSubmit={onSearch} className="flex flex-col gap-3 sm:flex-row">
        <input
          className="w-full rounded-md border border-zinc-300 px-4 py-2 outline-none ring-0 focus:border-zinc-500"
          placeholder="Search YouTube videos..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="rounded-md bg-black px-5 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const videoId = item.id?.videoId;
          const title = item.snippet?.title ?? "Untitled";
          const description = item.snippet?.description ?? "";
          const channelTitle = item.snippet?.channelTitle ?? "Unknown channel";
          const imageUrl =
            item.snippet?.thumbnails?.medium?.url ??
            item.snippet?.thumbnails?.default?.url;

          return (
            <article
              key={videoId ?? `${title}-${channelTitle}`}
              className="overflow-hidden rounded-lg border border-zinc-200 bg-white"
            >
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={title}
                  width={640}
                  height={360}
                  className="h-44 w-full object-cover"
                />
              ) : null}

              <div className="space-y-2 p-4">
                <h2 className="line-clamp-2 text-base font-semibold">{title}</h2>
                <p className="text-xs text-zinc-500">{channelTitle}</p>
                <p className="line-clamp-3 text-sm text-zinc-700">{description}</p>
                {videoId ? (
                  <a
                    className="inline-block text-sm font-medium text-blue-700 hover:underline"
                    href={`https://www.youtube.com/watch?v=${videoId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch on YouTube
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
