# TinyLink 🔗

TinyLink is a modern, open-source URL shortener built with performance and aesthetics in mind. Create short, memorable links and track their performance with built-in analytics.

![TinyLink Preview](/public/preview.png)

## ✨ Features

- **🔗 Shorten URLs**: Instantly create short links for long URLs.
- **🎨 Custom Aliases**: Choose your own custom short codes (e.g., `tinylink.com/my-link`).
- **📊 Analytics**: Track clicks, last active times, and referrers for every link.
- **🌓 Dark/Light Mode**: Beautiful UI that adapts to your system preference or manual toggle.
- **⚡ Fast & Responsive**: Built with Next.js for optimal performance on all devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A PostgreSQL database (local or cloud like Neon/Vercel Postgres)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/tinylink.git
    cd tinylink
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your database URL:
    ```env
    DATABASE_URL="postgresql://user:password@host:port/database?schema=public"
    NEXT_PUBLIC_BASE_URL="http://localhost:3000"
    ```

4.  **Initialize the Database:**
    ```bash
    npx prisma migrate dev
    ```

5.  **Run the Development Server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📦 Deployment

The easiest way to deploy TinyLink is using [Vercel](https://vercel.com).

1.  Push your code to GitHub.
2.  Import the project into Vercel.
3.  Add the `DATABASE_URL` and `NEXT_PUBLIC_BASE_URL` environment variables in the Vercel dashboard.
4.  Deploy! 🚀

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
