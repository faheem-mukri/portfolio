import type { ProjectCaseStudy } from "./types";

export const pixoraProject: ProjectCaseStudy = {
  slug: "pixora",
  number: "02",
  title: "Pixora",
  category: "Social Platform / Full-stack Development",
  shortDescription:
    "Pinterest-inspired visual discovery platform pairing a responsive masonry feed with MongoDB-backed search history, LRU-cached Pexels proxying, and personalized recommendations.",
  status: {
    label: "Deployed",
    state: "completed",
    summary:
      "Full-stack MERN application deployed across Vercel and Render with JWT auth, MongoDB indexing, and server-side LRU API caching.",
  },
  links: {
    github: "https://github.com/faheem-mukri/Pixora",
    live: "https://pixora-liard.vercel.app/",
  },
  featuredStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Pexels API"],
  keyAreas: [
    "Authentication",
    "Image discovery",
    "Search",
    "Personalized recommendations",
    "Content feeds",
    "Database modelling",
    "REST APIs",
  ],
  bentoVariant: "pixora",
  overview:
    "Pixora is a visual discovery web application built with React, Express, and MongoDB. It integrates the Pexels API behind an Express caching proxy to power infinite-scroll masonry feeds, instant keyword search, pin detail views, and a recommendation stream shaped by each user's recent search history.",
  problemAndMotivation: [
    "Building a responsive visual discovery feed around third-party stock media APIs quickly runs into rate-limit bottlenecks (Pexels' free tier allows 45 requests per hour) and repetitive, unpersonalized feeds.",
    "The goal was to design an Express + MongoDB backend that shields upstream API quotas through layered caching while still delivering personalized, paginated discovery streams.",
  ],
  goals: [
    "Build a fluid multi-column masonry feed with infinite scrolling and graceful loading skeletons.",
    "Prevent Pexels API rate-limit exhaustion using server-side LRU caching with endpoint-specific TTLs.",
    "Generate personalized, paginated recommendations by blending a user's recent searches with curated feeds.",
    "Model user search history, multi-device refresh tokens, and pin engagement counts cleanly in MongoDB.",
  ],
  features: [
    {
      title: "Infinite-Scroll Responsive Masonry Feed",
      detail:
        "Breakpoint-aware masonry grid scaling from 2 columns on mobile up to 6 columns on wide displays with ID deduplication across pages.",
      status: "implemented",
    },
    {
      title: "LRU-Cached Pexels Search & Curated Proxy",
      detail:
        "Express search router backed by an in-memory 500-entry LRUCache with separate TTLs for curated (10m), search (5m), and recommendations (15m).",
      status: "implemented",
    },
    {
      title: "Search-History Recommendation Engine",
      detail:
        "Combines a user's last 5 unique search queries with curated Pexels pages using ?page= offsets for continuous variety.",
      status: "implemented",
    },
    {
      title: "JWT Auth & Multi-Device Refresh Token Rotation",
      detail:
        "bcrypt password hashing via Mongoose pre-save hooks, JWT verification middleware, and capped per-user refresh token lists (max 10 sessions).",
      status: "implemented",
    },
    {
      title: "Pin Engagement Tracking & Saved Metadata",
      detail:
        "Atomic Mongoose $addToSet / $pull / $inc operations on the Pin collection alongside user savedPins arrays.",
      status: "implemented",
    },
    {
      title: "Boards, User Follows & Pin Comments",
      detail:
        "Schema relationships for followers/following are defined in User.js; full board management, social following UI, and comment threads remain on the roadmap.",
      status: "planned",
    },
  ],
  stackGroups: [
    {
      layer: "Frontend",
      items: [
        "React 18",
        "React Router v6",
        "React Responsive Masonry",
        "Infinite Scroll",
        "Axios",
      ],
    },
    {
      layer: "Backend",
      items: ["Node.js", "Express.js", "LRU Cache", "Helmet", "Express Rate Limit"],
    },
    {
      layer: "Database & Auth",
      items: ["MongoDB", "Mongoose", "JWT", "bcryptjs", "Cookie Parser"],
    },
    {
      layer: "External API & Hosting",
      items: ["Pexels REST API", "Vercel", "Render", "MongoDB Atlas"],
    },
  ],
  architecture: {
    summary:
      "The React SPA communicates with a hardened Express REST API that acts as both the authentication/persistence layer (MongoDB) and a rate-limit-aware proxy in front of the Pexels API via an in-memory LRU cache.",
    nodes: [
      {
        id: "spa",
        label: "React 18 SPA",
        sublabel: "Masonry Feed · Context API · Axios",
        layer: "client",
      },
      {
        id: "express",
        label: "Express API Server",
        sublabel: "Helmet · CORS Allowlist · Auth Middleware",
        layer: "server",
      },
      {
        id: "lru",
        label: "In-Memory LRUCache",
        sublabel: "500 Keys · Tiered 5m/10m/15m TTL",
        layer: "worker",
      },
      {
        id: "mongo",
        label: "MongoDB + Mongoose",
        sublabel: "Users · Pins · Indexed Queries",
        layer: "data",
      },
      {
        id: "pexels",
        label: "Pexels API v1",
        sublabel: "Curated & Search Media Upstream",
        layer: "external",
      },
    ],
    edges: [
      { from: "spa", to: "express", label: "REST / Bearer JWT" },
      { from: "express", to: "lru", label: "Cache lookup by query/page/user" },
      { from: "lru", to: "pexels", label: "Upstream fetch on cache miss" },
      { from: "express", to: "mongo", label: "Search history, auth & pin likes" },
    ],
    flowSteps: [
      "Client requests /api/search/curated or /api/search/images with page and query parameters.",
      "Express checks the LRUCache key first; cache hits return immediately without touching Pexels.",
      "Authenticated searches persist the query term into the user's searchHistory in MongoDB and invalidate that user's recommendation cache.",
      "When visiting /recommendations, the backend reads the user's latest 5 unique queries, merges upstream results with curated photos, and caches the paginated response for 15 minutes.",
    ],
  },
  databaseDesign: {
    engine: "MongoDB with Mongoose ODM",
    summary:
      "Two primary collections separate user-centric session/history state from globally shared pin engagement counters so likes and saves scale without document bloat.",
    tables: [
      {
        name: "users (User.js)",
        purpose:
          "Stores account credentials, capped multi-device refreshTokens (max 10), searchHistory timestamps, savedPins, createdPins, and follower references.",
        keyColumns: [
          "username (unique)",
          "email (unique)",
          "searchHistory[]",
          "refreshTokens[]",
          "savedPins[]",
        ],
        indexes: [
          "searchHistory.timestamp (-1)",
          "savedPins.imageId (1)",
          "createdAt (-1)",
        ],
      },
      {
        name: "pins (Pin.js)",
        purpose:
          "Decouples global pin engagement metrics (likeCount, saveCount, likedBy[]) and cached image metadata from individual user documents.",
        keyColumns: [
          "imageId (unique)",
          "likeCount",
          "saveCount",
          "likedBy[].userId",
          "metadata{}",
        ],
        indexes: ["likeCount (-1)", "saveCount (-1)", "likedBy.userId (1)", "createdAt (-1)"],
      },
    ],
  },
  engineeringDecisions: [
    {
      decision: "Separating Pin engagement into its own collection instead of embedding globally",
      rationale:
        "Storing engagement counts inside individual User documents makes trending queries and atomic like increments expensive.",
      tradeoff:
        "Requires syncing savedPins metadata with Pin engagement counters, but enables atomic $addToSet / $inc updates and fast sorting by likeCount.",
    },
    {
      decision: "Server-side LRUCache keyed by query, pagination, and user ID",
      rationale:
        "Pexels' free tier enforces a strict 45 requests/hour quota that concurrent infinite-scroll users would quickly exhaust.",
      tradeoff:
        "In-memory cache resets on server restarts and is per-instance, which is acceptable for a single-node Render deployment before introducing Redis.",
    },
  ],
  challengesAndSolutions: [
    {
      challenge: "Duplicate pins appearing during infinite scroll pagination",
      rootCause:
        "Upstream curated pages shift slightly over time, causing consecutive page fetches to occasionally return overlapping photo IDs.",
      solution:
        "Added client-side Set-based ID deduplication in HomePage state before appending incoming pages to the masonry feed.",
    },
    {
      challenge: "Stale personalized recommendations after a user performs a new search",
      rootCause:
        "Caching recommendations per user for 15 minutes prevented newly searched topics from surfacing immediately.",
      solution:
        "Invalidated the user's recommendation cache entries whenever a new query is recorded to searchHistory.",
    },
  ],
  screenshots: [
    {
      src: "/images/projects/pixora-feed.png",
      alt: "Pixora masonry image discovery feed interface",
      caption: "Pixora live masonry discovery feed powered by the cached Pexels proxy.",
    },
  ],
};
