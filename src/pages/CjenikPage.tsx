import { useEffect } from "react";
import { CourseFooter } from "@/components/CourseFooter";
import { setPageMeta } from "@/lib/seo";
import cjenik from "@/data/cjenik.json";

// Cjenik usluga s baznim cijenama (NN 132/2026). Isti podaci kao public/cjenici/*.csv (scripts/build-cjenik.mjs).
const eur = (n: number) => `${n.toLocaleString("hr-HR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const csvName = `${cjenik.oib}_ZA_SVA_PRODAJNA_MJESTA_USLUGE_${cjenik.brojPohrane}_${cjenik.objavljeno}.csv`;
const d = cjenik.objavljeno;
const objavljeno = `${Number(d.slice(6, 8))}. ${Number(d.slice(4, 6))}. ${d.slice(0, 4)}.`;

export default function CjenikPage() {
  useEffect(() => {
    setPageMeta({
      title: "Cjenik usluga | Supra Studium",
      description: "Cjenik edukacija Učilišta Supra Studium s maloprodajnim i baznim cijenama prema pravilnicima NN 132/2026. Strojno čitljiv cjenik u CSV formatu.",
      path: "/cjenik",
    });
  }, []);

  return (
    <div style={{ background: "#F7F4EE" }}>
      <header style={{ background: "#1F1D1A" }}>
        <div className="max-w-4xl mx-auto px-6 pt-36 pb-14">
          <p className="text-label uppercase tracking-[0.28em] font-normal mb-6" style={{ color: "#B89A4F" }}>
            Cjenik usluga
          </p>
          <h1 className="font-playfair font-semibold text-3xl md:text-4xl mb-6" style={{ color: "rgba(255,255,255,0.92)" }}>
            Cjenik edukacija
          </h1>
          <p className="text-body-l leading-[1.75]" style={{ color: "rgba(255,255,255,0.72)" }}>
            {cjenik.prodavatelj}, OIB {cjenik.oib}. Cijene su u eurima i odnose se na kotizaciju po polazniku. Isti cjenik vrijedi za sve lokacije.
          </p>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 pt-12 pb-24">
        <p className="text-body-l leading-[1.75] mb-10" style={{ color: "#3D3A35" }}>
          Bazna cijena je cijena usluge na dan 10. 9. 2026., bez popusta, kako propisuje Pravilnik o isticanju bazne cijene proizvoda (NN 132/2026).
          Early Bird i paketne cijene su posebni oblici prodaje. Akontacija od 100 € je dio kotizacije, a ne zasebna usluga.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" style={{ color: "#1F1D1A" }}>
            <caption className="sr-only">Cjenik usluga s baznim cijenama</caption>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.25)" }}>
                <th scope="col" className="py-3 pr-4 text-caption uppercase tracking-[0.12em] font-medium">Usluga</th>
                <th scope="col" className="py-3 pr-4 text-caption uppercase tracking-[0.12em] font-medium text-right">Cijena</th>
                <th scope="col" className="py-3 pr-4 text-caption uppercase tracking-[0.12em] font-medium">Posebni oblik prodaje</th>
                <th scope="col" className="py-3 text-caption uppercase tracking-[0.12em] font-medium text-right">Bazna cijena</th>
              </tr>
            </thead>
            <tbody>
              {cjenik.stavke.map((s) => (
                <tr key={s.naziv} style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
                  <th scope="row" className="py-3 pr-4 text-body font-normal">{s.naziv}</th>
                  <td className="py-3 pr-4 text-body text-right whitespace-nowrap">{eur(s.cijena)}</td>
                  <td className="py-3 pr-4 text-body">{s.posebno ? "Da" : "Ne"}</td>
                  <td className="py-3 text-body text-right whitespace-nowrap">{eur(s.bazna)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="font-playfair font-semibold text-2xl mt-14 mb-4" style={{ color: "#1F1D1A" }}>Strojno čitljiv cjenik</h2>
        <p className="text-body-l leading-[1.75] mb-2" style={{ color: "#3D3A35" }}>
          Cjenik u CSV formatu (UTF-8, razdjelnik točka-zarez), prema Pravilniku o načinu objave cjenika proizvoda (NN 132/2026):
        </p>
        <ul className="text-body-l leading-[1.9] mb-6" style={{ color: "#3D3A35" }}>
          <li>
            Aktualni cjenik: <a className="underline underline-offset-2 break-all" style={{ color: "#8A6F2E" }} href="/cjenici/aktualni.csv">/cjenici/aktualni.csv</a>
          </li>
          <li>
            Ista datoteka pod propisanim nazivom: <a className="underline underline-offset-2 break-all" style={{ color: "#8A6F2E" }} href={`/cjenici/${csvName}`}>{csvName}</a>
          </li>
        </ul>
        <p className="text-body leading-[1.7]" style={{ color: "#5F5A52" }}>
          Objavljeno {objavljeno} Pitanja o cijenama: <a className="underline underline-offset-2" style={{ color: "#8A6F2E" }} href="mailto:info@uciliste-suprastudium.hr">info@uciliste-suprastudium.hr</a>
        </p>
      </main>
      <CourseFooter />
    </div>
  );
}
