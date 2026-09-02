export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 px-6 py-10 sm:px-10 lg:px-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          Goa, 19–29 Sept · plan lives here, adjust as bookings firm up.
        </p>
        <a href="#top" className="text-sm text-foreground/70 hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  );
}
