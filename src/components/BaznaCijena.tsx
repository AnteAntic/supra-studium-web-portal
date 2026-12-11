// Bazna cijena uz istaknutu cijenu (Pravilnik o isticanju bazne cijene proizvoda, NN 132/2026).
// Iznos mora odgovarati src/data/cjenik.json (stupac bazna).
import { Link } from "react-router-dom";

export function BaznaCijena({ iznos, tamno = false, className = "" }: { iznos: string; tamno?: boolean; className?: string }) {
  const boja = tamno ? "rgba(255,255,255,0.72)" : "#5F5A52";
  return (
    <p className={`text-body font-normal ${className}`} style={{ color: boja }}>
      Bazna cijena: {iznos} ·{" "}
      <Link to="/cjenik" className="underline underline-offset-2" style={{ color: boja }}>
        Cjenik
      </Link>
    </p>
  );
}
