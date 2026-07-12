# InvestVision AI

## 📖 Overview — What it does
InvestVision AI is an institutional-grade investment intelligence platform designed to empower retail and professional investors. It provides real-time quantitative scoring, deep balance sheet summaries, and automated risk profiling for equities. By leveraging LLMs and live semantic search, the platform synthesizes complex financial data into actionable, easy-to-digest insights, eliminating the need to manually parse SEC filings, 10-Ks, and earnings call transcripts.

## 🚀 How to run it

### Setup and Run Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/InvestVision_AI.git
   cd InvestVision_AI
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up the Database:**
   Ensure you have a Postgres database (e.g., Neon). Initialize the Prisma client and schema:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```

### Environment Variables Needed
Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"

# Authentication (NextAuth)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-key"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_ID="your-github-id"
GITHUB_SECRET="your-github-secret"

# AI & Data Providers
GEMINI_API_KEY="your-gemini-key"
GROQ_API_KEY="your-groq-key"
TAVILY_API_KEY="your-tavily-key"
FINNHUB_API_KEY="your-finnhub-key"
```

## 🏗 How it works — Approach and Architecture
The application is built on a modern, serverless architecture optimized for performance and rapid iteration:
- **Frontend & Backend Framework:** **Next.js 16 (App Router)** handles both the React UI and the serverless API routes.
- **Styling:** **Tailwind CSS v4** combined with **Framer Motion** for premium, glassmorphic UI components and smooth micro-animations.
- **Database Layer:** **Neon Postgres** accessed via **Prisma ORM**, ensuring type-safe database queries and scalable connections.
- **Authentication:** **NextAuth.js** handling secure OAuth flows (Google & GitHub) without storing raw passwords.
- **AI & Data Layer:** A multi-agent approach using **Google Gemini 2.5 Flash** for deep reasoning, **Tavily** for real-time semantic web search, and **Groq** for high-speed inference. 

## ⚖️ Key Decisions & Trade-offs
- **Next.js App Router vs. Separate Backend:** 
  *Decision:* Chose Next.js for a unified full-stack codebase. 
  *Trade-off:* While it simplifies deployment (Vercel) and state management, it tightly couples the backend to the Next.js ecosystem, making it slightly harder to migrate to an isolated microservices architecture later.
- **Neon Postgres + Prisma vs. NoSQL (MongoDB):** 
  *Decision:* Chose relational Postgres with Prisma. 
  *Trade-off:* Relational data ensures strict schema enforcement for user portfolios and watchlists, but requires migrations and strict typings compared to the rapid flexibility of a NoSQL document store.
- **Serverless API vs. WebSockets:** 
  *Decision:* Used standard stateless HTTP requests for AI analysis. 
  *Trade-off:* Easier to scale globally on Vercel, but lacks real-time streaming capabilities (which would require WebSockets or Server-Sent Events for word-by-word LLM streaming).
- **What was left out:** A dedicated back-testing engine. Building a robust back-tester requires massive historical tick data and complex state management, which was out of scope for this MVP iteration.

## 📊 Example Runs
*(Below is an example of the agent's synthesized output architecture for a company like Apple (AAPL))*
- **AAPL (Apple Inc.):** 
  - *Algorithmic Score:* 85/100 
  - *Risk Profile:* Low-to-Moderate (High cash reserves, but heavy reliance on Asian supply chains and regulatory scrutiny in the EU). 
  - *Sentiment:* Bullish on services revenue growth and AI integration (Apple Intelligence), bearish on hardware upgrade super-cycles.

## 🛠 What I would improve with more time
1. **Streaming AI Responses:** Implement the Vercel AI SDK to stream the LLM responses word-by-word to the client, massively improving perceived latency for the user.
2. **WebSocket Integration:** Add live price tickers using Finnhub's WebSocket API instead of polling REST endpoints.
3. **Advanced Portfolio Analytics:** Build a drag-and-drop dashboard where users can backtest their custom portfolios against the S&P 500.
4. **Caching Layer:** Introduce Redis (Upstash) to cache expensive LLM and Tavily search queries for popular tickers like TSLA or NVDA to save on API costs and improve speed.

## 🤖 BONUS: LLM Chat Session Logs
This entire project was heavily pair-programmed in an iterative workflow utilizing **Google Deepmind's Antigravity Agent**. 
*The development process involved continuous, rapid dialogue with the AI to architect the Next.js foundation, debug complex Framer Motion animations, resolve strict TypeScript interface errors, and orchestrate the Vercel deployment pipeline.* 
(Note: Full transcripts of the chat sessions are available upon request or attached in the submission portal, showcasing the AI-assisted engineering workflow).
