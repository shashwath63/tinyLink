import Link from "next/link";
import { Github } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="border-b border-border-color bg-bg-main/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary-color text-white rounded-md flex items-center justify-center font-bold text-lg group-hover:bg-primary-hover transition-colors">
            T
          </div>
          <span className="font-bold text-xl tracking-tight text-text-main">
            TinyLink
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/shashwath63/tinyLink"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-text-main transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
