export default function Footer() {
  return (
    <footer className="border-t border-border-color bg-bg-main py-8 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-text-secondary text-sm">
          © {new Date().getFullYear()} TinyLink. Open source URL shortener.
        </p>
        <div className="flex items-center gap-6 text-sm text-text-secondary">
          <a href="#" className="hover:text-text-main transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-text-main transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-text-main transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
