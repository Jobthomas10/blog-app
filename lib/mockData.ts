import { Post } from "@/types";

export const MOCK_POSTS: Post[] = [
  {
    id: "1",
    title: "Beyond UI: Crafting the Perfect Design System for Modern SaaS",
    description:
      "Explore the systematic approach to building a scalable, accessible, and themeable component library that elevates your team's velocity and visual standards.",
    content: `## The Evolution of Component-Based UI

In the early days of web development, we built pages with ad-hoc styling, copy-pasting code blocks from one project to another. Today, the complexity of SaaS applications requires a much more systematic approach. A design system is not just a UI kit—it's a shared language between product, design, and engineering.

> "A design system acts as the single source of truth for a product's visual identity and user experience guidelines."

By codifying design decisions into reusable components and tokens, teams can build consistent interfaces at 10x velocity. Let's break down the core pillars of building a production-ready design system.

---

### 1. The Power of Design Tokens

Design tokens are the visual atoms of your system. They represent raw values like colors, font-sizes, spacing, and border-radii, stored as platform-agnostic variables.

In Tailwind CSS v4, tokens are declared directly inside your CSS file using the \`@theme\` directive:

\`\`\`css
@theme {
  --color-primary: #7c3aed; /* Violet */
  --color-secondary: #18181b; /* Zinc 900 */
  --font-sans: "Inter", sans-serif;
  --radius-xl: 1rem;
}
\`\`\`

By utilizing tokens instead of raw hardcoded values, modifying the primary brand color or global border radius becomes a one-line change.

---

### 2. Component Composition and Slots

A common mistake is creating monolithic components with too many boolean flags (e.g., \`isSmall\`, \`hasIcon\`, \`darkTheme\`). This quickly leads to unmaintainable code.

Instead, prioritize **composition**. Create atomic components that can be combined dynamically:

\`\`\`tsx
interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={\`rounded-xl border border-border bg-card p-6 shadow-sm glow-card \${className}\`}>
      {children}
    </div>
  );
}
\`\`\`

---

### 3. Elevating the User Experience with Micro-Animations

Static interfaces can feel clinical and lifeless. By adding subtle transitions on interactive states, you make the application feel responsive and premium.

Using Framer Motion, we can add smooth hover cards:

\`\`\`tsx
import { motion } from "framer-motion";

export function HoverCard({ children }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="p-4 bg-card rounded-lg"
    >
      {children}
    </motion.div>
  );
}
\`\`\`

---

### Summary and Next Steps

Building a design system is an ongoing journey. Start with your tokens, establish your core typography hierarchy, and build out atomic elements first. As you scale, document the behavior and usage guidelines to keep everyone aligned. Keep iterating!`,
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    author: "Sarah Jenkins",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    category: "Design",
    publishedAt: "2026-06-20T10:00:00Z",
    readingTime: 6,
    tags: ["Design System", "Figma", "SaaS", "UX"],
    featured: true,
    views: 1245,
  },
  {
    id: "2",
    title: "React 19 & Next.js 15: The New Era of Frontend Architecture",
    description:
      "Deep dive into React Server Components, the React Compiler, Actions API, and the structural upgrades forming the future of server-side web frameworks.",
    content: `## A Paradigm Shift in Web Architecture

The release of React 19 and Next.js 15 marks a historic milestone in web development. We are moving away from heavy client-side JavaScript execution towards a balanced, server-centric architecture.

In this article, we'll examine how Server Components and the new React Compiler work in harmony to deliver blazing fast web pages.

---

### The React Compiler (React Forget)

For years, React developers spent significant effort optimizing renders using hooks like \`useMemo\` and \`useCallback\`. The React Compiler automates this optimization.

It compiles your code and automatically memoizes components, props, and dependency arrays. The compiler detects when components only need re-rendering if their dependencies change, eliminating manual hooks:

\`\`\`tsx
// Before React Compiler:
const MemoizedComponent = React.memo(({ data }) => {
  const processedData = useMemo(() => process(data), [data]);
  return <div>{processedData}</div>;
});

// After React Compiler:
// Just write normal code, no memos needed!
export function OptimizedComponent({ data }) {
  const processedData = process(data);
  return <div>{processedData}</div>;
}
\`\`\`

---

### React Server Components (RSC)

React Server Components allow you to run component rendering exclusively on the server. This drastically reduces the JavaScript bundle size shipped to the client.

Because Server Components run on the server, you can fetch database records or query APIs directly from the component itself:

\`\`\`tsx
// app/page.tsx (Server Component by default)
import { getPosts } from "@/lib/api";
import { BlogCard } from "@/components/BlogCard";

export default async function Page() {
  const posts = await getPosts(); // Direct server execution!
  
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {posts.map(post => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
\`\`\`

---

### Implementing the Actions API

React 19 introduces a standardized way to handle asynchronous operations, form submissions, and loading states via **Actions**. It manages state transitions, loading indicators, and error boundaries out of the box.

Using the \`useActionState\` hook:

\`\`\`tsx
import { useActionState } from "react";
import { subscribeNewsletter } from "./actions";

export function SubscribeForm() {
  const [state, formAction, isPending] = useActionState(subscribeNewsletter, null);

  return (
    <form action={formAction}>
      <input name="email" type="email" required />
      <button disabled={isPending}>
        {isPending ? "Subscribing..." : "Subscribe"}
      </button>
      {state?.error && <p className="text-red-500">{state.error}</p>}
    </form>
  );
}
\`\`\`

With these improvements, React 19 simplifies state management while delivering unprecedented performance.`,
    coverImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    author: "Alex Rivera",
    authorAvatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    category: "Technology",
    publishedAt: "2026-06-22T08:30:00Z",
    readingTime: 8,
    tags: ["React 19", "Next.js", "Server Components", "Frontend"],
    featured: false,
    views: 934,
  },
  {
    id: "3",
    title: "Mastering Tailwind CSS v4: Advanced Layouts & Styling Techniques",
    description:
      "A practical guide to the brand new CSS-first Tailwind engine, exploring custom directives, cascading properties, container queries, and native variants.",
    content: `## Styling Reimagined: The Tailwind v4 Engine

Tailwind CSS v4 introduces a complete rewrite of the compilation engine, replacing JavaScript-based configuration files with native CSS directives. This leads to 10x faster build times and a much cleaner syntax.

Let's explore the essential techniques for building modern, responsive grids and card borders.

---

### 1. Declaring Themes inside CSS

Instead of a \`tailwind.config.js\` file, you customize theme values directly in your stylesheet using the new \`@theme\` directive:

\`\`\`css
@import "tailwindcss";

@theme {
  --color-primary: #7c3aed;
  --color-accent: #06b6d4;
  --radius-xl: 1rem;
}
\`\`\`

Tailwind v4 reads these variables and compiles them into helper utility classes like \`bg-primary\` and \`rounded-xl\` automatically.

---

### 2. Native Dark Mode Variants

Enabling class-based dark mode (for toggling themes) is simplified using the \`@variant\` directive:

\`\`\`css
@variant dark (&:where(.dark, .dark *));
\`\`\`

Once compiled, you can combine this utility on any component:

\`\`\`html
<div class="bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 border border-zinc-200 dark:border-zinc-800">
  <!-- Dynamic theme container -->
</div>
\`\`\`

---

### 3. Native Container Queries

Tailwind v4 comes with built-in container query support out of the box, allowing elements to style themselves depending on the size of their parent container rather than the screen viewport.

This is highly useful for reusable cards placed in sidebars vs. main columns:

\`\`\`html
<div class="@container">
  <div class="flex flex-col @md:flex-row gap-4">
    <!-- Layout changes based on the containing element size! -->
  </div>
</div>
\`\`\`

By mastering these native CSS features, your code becomes leaner and aligned with modern web standards.`,
    coverImage:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80",
    author: "Marcus Chen",
    authorAvatar:
      "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    category: "Code",
    publishedAt: "2026-06-23T14:15:00Z",
    readingTime: 5,
    tags: ["Tailwind CSS", "CSS v4", "Web Styling", "Responsive"],
    featured: false,
    views: 821,
  },
  {
    id: "4",
    title: "Scaling to 100k Users: The Clean Architecture Blueprint",
    description:
      "Learn how to structure database wrappers, business logic, and API route proxies to prepare your web application for enterprise scale without codebase rot.",
    content: `## Structuring for Scale

Many startups experience code rot within the first 12 months. This happens because business logic, styling, and data-fetching rules get tightly coupled inside components. When traffic spikes or requirements change, refactoring becomes a nightmare.

Clean Architecture solves this by introducing boundaries between different layers of your application.

---

### 1. Separate the Core API Layer

Avoid calling \`fetch\` directly inside React components. This couples the UI to your database endpoints and makes testing impossible.

Instead, write modular service fetchers in a separate file (e.g. \`lib/api.ts\`) and access them using hooks:

\`\`\`typescript
// lib/api.ts
import { fetcher } from "./fetcher";
import { Post } from "@/types";

export async function getPosts(): Promise<Post[]> {
  return fetcher<Post[]>("/api/posts");
}
\`\`\`

---

### 2. Client-Side State Hydration

For high-performance applications, combine Server-Side Rendering (SSR) with Client-Side caching. 

When loading the page:
1. Fetch data on the server during the initial page request.
2. Render the markup immediately.
3. Pass the fetched records into TanStack Query's cache on the client, ensuring subsequent actions (like search or category filtering) run instantly without loaders.

---

### 3. Decouple Database Models

Always map API database responses to strong TypeScript interfaces. If your backend changes a column name (e.g. \`cover_image\` to \`coverImage\`), you should only have to update a single adapter function, rather than replacing 50 occurrences across your UI components.`,
    coverImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    author: "Elena Rostova",
    authorAvatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    category: "Startup",
    publishedAt: "2026-06-24T09:00:00Z",
    readingTime: 7,
    tags: ["Software Architecture", "Clean Code", "Next.js", "Scale"],
    featured: false,
    views: 1102,
  },
  {
    id: "5",
    title: "Maximizing Developer Velocity: Modern Workflows and Tooling",
    description:
      "Explore the key factors in building high-performance workflows: linting rules, task runners, hot reload systems, and advanced browser dev tools.",
    content: `## Velocity Over Effort

In modern engineering, the speed at which a developer goes from writing code to seeing it live on a staging site is a primary indicator of team health. Low developer velocity leads to delayed projects and frustrated engineers.

Let's examine the tools that can streamline your workspace.

---

### Linting and Code Formatting

Manually styling code is a waste of mental energy. By integrating ESLint and Prettier, you can automate consistent styling rules on every save.

A modern \`eslint.config.mjs\` helps you catch bugs early (like unused variables or unhandled promises) before they hit production:

\`\`\`javascript
// eslint.config.mjs
import nextPlugin from "@next/eslint-plugin-next";

export default [
  {
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      "@next/next/no-img-element": "error",
      "no-console": "warn",
    },
  },
];
\`\`\`

---

### Leveraging React DevTools and Network Panel

Understanding what components are re-rendering and when requests are fired is crucial for performance tuning. Make it a habit to check:
1. The **React DevTools Profiler** to find heavy nodes.
2. The **Query Explorer** in TanStack Query to observe caching durations.
3. The **Network Tab** to analyze bundle size and gzip payloads.`,
    coverImage:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
    author: "Alex Rivera",
    authorAvatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    category: "Productivity",
    publishedAt: "2026-06-25T11:00:00Z",
    readingTime: 4,
    tags: ["Dev Velocity", "Tooling", "ESLint", "Next.js"],
    featured: false,
    views: 742,
  },
  {
    id: "6",
    title: "Typography Principles Every Frontend Engineer Must Master",
    description:
      "An in-depth study of letter spacing, line heights, hierarchical scales, and typography contrast to achieve premium visual quality in SaaS layouts.",
    content: `## The Voice of Text

Many developers think of typography as simply picking a font. However, typography is the backbone of UI design. Up to 95% of information on the web is text, meaning your typography choices dictate how users interact with your content.

Let's study the core rules for spacing and sizing.

---

### 1. Dynamic Type Scale

A consistent ratio must govern your heading sizes. Using a Modular Scale ensures that heading sizes grow proportionally:

| Tailwind Class | Font Size | Line Height | Usage |
| :--- | :--- | :--- | :--- |
| \`text-4xl\` | 2.25rem | 2.5rem | Page Titles (h1) |
| \`text-2xl\` | 1.5rem | 2.0rem | Section Titles (h2) |
| \`text-lg\` | 1.125rem | 1.75rem | Sub-headings (h3) |
| \`text-base\` | 1.0rem | 1.5rem | Body Copy |

---

### 2. The Line Height Balance (Leading)

As font sizes increase, line-heights should decrease proportionally. 
* For body copy, a line-height of \`1.5\` (or \`leading-relaxed\`) is optimal for reading comfort.
* For large display headers (e.g. \`text-4xl\`), a tight line height of \`1.1\` to \`1.2\` (or \`leading-tight\`) prevents the heading from falling apart visually.

---

### 3. Letter Spacing (Tracking)

Large display headers look more cohesive when they have a negative letter-spacing, while small capitals or captions benefit from tracking-wider:

\`\`\`html
<h1 class="text-4xl font-extrabold tracking-tight">Large Headings</h1>
<span class="text-xs font-semibold uppercase tracking-wider">Category Chip</span>
\`\`\`

By implementing these structural principles, your blog app will look polished, clean, and highly readable.`,
    coverImage:
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=80",
    author: "Sarah Jenkins",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    category: "Design",
    publishedAt: "2026-06-26T14:00:00Z",
    readingTime: 5,
    tags: ["Typography", "Design Rules", "CSS Styling", "Web Accessibility"],
    featured: false,
    views: 864,
  },
];
