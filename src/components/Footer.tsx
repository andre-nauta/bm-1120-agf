import boonsLogo from "@/assets/boons-markt-logo.svg";

export function Footer() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 px-4 py-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <img src={boonsLogo} alt="Boon's Markt" className="h-4 w-auto opacity-60" />
          <span>Medewerkersportaal · AGF Barendrecht</span>
        </div>
        <span className="text-[10px] text-muted-foreground">
          Interne informatie · Alleen voor medewerkers
        </span>
      </div>
    </footer>
  );
}
