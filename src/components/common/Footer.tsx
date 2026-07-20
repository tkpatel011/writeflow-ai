export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-text">WriteFlow AI</span>
        </div>
        <p className="text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} WriteFlow AI. Built with AI.
        </p>
      </div>
    </footer>
  );
}
