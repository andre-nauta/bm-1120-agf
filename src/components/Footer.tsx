import boonsLogo from "@/assets/boons-markt-logo.svg";

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-card">
      <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <img src={boonsLogo} alt="Boon's Markt" className="h-4 w-auto opacity-60" />
          <span>Medewerkerswiki · AGF Barendrecht</span>
        </div>
        <span className="text-xs text-muted-foreground">
          Interne informatie · Alleen voor medewerkers
        </span>
      </div>
    </footer>
  );
}
