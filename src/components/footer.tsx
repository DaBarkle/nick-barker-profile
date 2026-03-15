export function Footer() {
  return (
    <footer className="py-8 border-t border-border-subtle">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-text-tertiary text-sm">
          Nicholas Barker &middot; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
