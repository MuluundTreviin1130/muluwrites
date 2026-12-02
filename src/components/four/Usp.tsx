const ITEMS = [
  ["Gemeinsam schreiben", "Im vertrauten Fließtext arbeiten, Formeln und Tabellen bearbeiten und sich direkt am Manuskript abstimmen."],
  ["Literatur finden und zitieren", "Datenbanksuche und Zotero direkt im Schreibfluss nutzen."],
  ["Mit KI und in deiner Sprache arbeiten", "Argumente reflektieren, Text entwerfen und Stil überarbeiten. Die Oberfläche ist in 36 Sprachen verfügbar."],
  ["Für Journals und Konferenzen formatieren", "Passende Originalvorlagen auswählen und die Einreichung für das konkrete Ziel vorbereiten."],
  ["Gutachten Punkt für Punkt bearbeiten", "Reviewer-Kommentare, Manuskriptänderungen und Antworten im selben Projekt zusammenführen."],
];
const Usp = () => (
  <section className="border-y border-border bg-paper">
    <div className="mx-auto grid max-w-7xl divide-y divide-border px-6 md:grid-cols-5 md:divide-x md:divide-y-0">
      {ITEMS.map(([t, d], k) => (
        <div key={t} className="py-8 md:px-5 md:first:pl-0 md:last:pr-0">
          <p className="font-serif text-sm text-primary">0{k + 1}</p>
          <h3 className="mt-2 font-medium leading-snug">{t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
        </div>
      ))}
    </div>
  </section>
);
export default Usp;
