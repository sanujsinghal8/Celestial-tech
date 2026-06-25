export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Engineering" | "Security" | "Database" | "Design";
  author: {
    name: string;
    role: string;
    avatarInitials: string;
  };
  date: string;
  readTime: string;
  tags: string[];
  content: string[]; // split by paragraphs for easy rendering
}

export const mockPosts: BlogPost[] = [
  {
    slug: "nextjs-app-router-enterprise",
    title: "Why We Choose Next.js App Router for Enterprise Architectures",
    excerpt: "An in-depth review of how server components, streaming rendering, and cache management in Next.js speed up web products.",
    category: "Engineering",
    author: {
      name: "Alex Mercer",
      role: "Lead Software Architect",
      avatarInitials: "AM",
    },
    date: "June 24, 2026",
    readTime: "6 min read",
    tags: ["Next.js", "React Server Components", "Web Performance"],
    content: [
      "Modern enterprise applications demand speed, reliability, and search engine discoverability. While client-side rendering (CSR) enabled rich interactive products in the past, it suffered from large JavaScript bundle downloads, slower initial page mounts, and poor indexing scores. Next.js App Router changes this landscape by introducing React Server Components (RSCs) as the default architecture.",
      "React Server Components run exclusively on the server. Because the compiler renders these nodes directly to HTML strings before shipping to the client, the client browser downloads zero JavaScript for static parts of the layout. This drastically reduces initial load sizes, improves PageSpeed Core Web Vitals, and simplifies data fetching pipelines.",
      "In our engineering practice at Celestial Technologies, migrating client systems to RSCs has yielded up to 45% reductions in bundle weights. Furthermore, by fetching database data directly inside async layout components, we eliminate complex Redux hooks or axios fetches from client bundles entirely. This creates clean, secure, and maintainable enterprise codebases.",
    ],
  },
  {
    slug: "security-audit-checklist-owasp",
    title: "The Ultimate Security Audit Checklist: Blocking OWASP Top 10",
    excerpt: "How we secure custom software codebases from day one, covering cross-site scripting (XSS), SQL injections, and secure authentication.",
    category: "Security",
    author: {
      name: "Sophia Martinez",
      role: "Cybersecurity Lead",
      avatarInitials: "SM",
    },
    date: "June 18, 2026",
    readTime: "8 min read",
    tags: ["Security", "OWASP", "Authentication", "Databases"],
    content: [
      "Security is never an afterthought. When building platforms handling sensitive data, healthcare booking details, or financial ledger actions, security must be baked directly into the system design. The OWASP Top 10 highlights critical vulnerabilities that expose systems to unauthorized data access, code execution, and configuration leaks.",
      "Our security checklist starts at the input boundaries. We enforce strict data sanitization rules on all API endpoints. By using parameterized PostgreSQL query scripts instead of raw string concatenations, we block SQL Injection attempts. Furthermore, we run automated security linters in our CI/CD pipelines to flag out-of-date npm packages containing known exploits.",
      "For authentication, we integrate secure token standards (such as JSON Web Tokens or OAuth2) with secure cookie flags (HttpOnly, Secure, SameSite=Strict). This blocks Cross-Site Scripting (XSS) and Session Hijacking. Security auditing is a continuous lifecycle that we enforce on every single software codebase we deploy.",
    ],
  },
  {
    slug: "database-caching-redis-strategies",
    title: "Optimal Database Caching Strategies Using Redis",
    excerpt: "Learn how to use key-value databases to cache heavy SQL query loads, optimizing performance and reducing database server stress.",
    category: "Database",
    author: {
      name: "Marcus Vance",
      role: "Lead Database Engineer",
      avatarInitials: "MV",
    },
    date: "June 10, 2026",
    readTime: "5 min read",
    tags: ["Redis", "PostgreSQL", "Database Caching", "DevOps"],
    content: [
      "In high-traffic systems, reading repeating datasets from primary databases like PostgreSQL or MySQL on every page request causes database locks and CPU spikes. Caching database responses in high-speed, in-memory key-value databases like Redis resolves this bottleneck and scales system capacities.",
      "We implement a Cache-Aside pattern. When a user requests data (such as product categories or property listings), the application first checks Redis. If the data exists (a cache hit), it returns instantly. If the data is missing (a cache miss), the server queries PostgreSQL, saves the results to Redis with a Time-To-Live (TTL) expiration, and returns the response.",
      "Determining TTL values and cache invalidation rules is crucial. For rarely changing items (FAQ listings, navigation layouts), we set long TTL expirations (24 hours). For rapidly updating lists (stock counts, checkout carts), we invalidate the Redis cache key immediately when database updates occur. This guarantees data accuracy while maintaining sub-50ms server responses.",
    ],
  },
];
