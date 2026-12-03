import { useState } from "react";
import { BookOpen, Languages, ClipboardCheck, MessageSquare, ArrowRight, Check, RotateCcw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MS } from "./shared";

const SOURCES = [
  { title: "Microplastic degradation in marine sediments", author: "Wang et al. · 2023 · Marine Pollution Bulletin", cite: "[Wang et al., 2023]" },
  { title: "Sediment composition and polymer persistence", author: "Larsen et al. · 2024 · Environmental Research", cite: "[Larsen et al., 2024]" },
];
const REVIEW = [
  { label: "Sedimenttypen", comment: "Die Schlussfolgerung unterscheidet nicht zwischen Sand und Schlick. Bitte berichten Sie die Ergebnisse getrennt.", original: "Damit ist der Abbau in allen Sedimenttypen gleich.", revised: "Der Abbau verläuft in sandigen Sedimenten signifikant schneller als in Schlick (p < 0,01; Tab. 2).", answer: "Vielen Dank für diesen Hinweis. Wir haben die Analyse nach Sedimenttyp aufgeschlüsselt und Abschnitt 3 sowie Tabelle 2 ergänzt." },
  { label: "Stichprobengröße", comment: "Bitte nennen Sie die Zahl der untersuchten Proben im Ergebnisteil.", original: "Es ergab sich eine mittlere Halbwertszeit von 3,2 Jahren.", revised: "Bei 48 Proben ergab sich eine mittlere Halbwertszeit von 3,2 Jahren (95%-KI: 2,8–3,6).", answer: "Wir haben die Stichprobengröße und das Konfidenzintervall in Abschnitt 3 ergänzt." },
];
const INITIAL = "Bei 48 Proben ergab sich eine mittlere Halbwertszeit von 3,2 Jahren. Der Abbau verläuft in sandigen Sedimenten schneller als in Schlick.";

export default function Demos() {
  const [active, setActive] = useState("literatur");
  const [source, setSource] = useState(0);
  const [cited, setCited] = useState<number | null>(null);
  const [translated, setTranslated] = useState(false);
  const [review, setReview] = useState(0);
  const [answer, setAnswer] = useState(REVIEW[0].answer);
  const [saved, setSaved] = useState(false);
  const [finding, setFinding] = useState(0);
  const current = REVIEW[review];
  return (
    <section id="demos" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm text-primary">Vom Gedanken zum Manuskript</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Probier es am<br />Manuskript aus.</h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Ein fiktives Manuskript. Vier Aufgaben, die in einem wissenschaftlichen Projekt zusammengehören.</p>
        </div>
        <Tabs value={active} onValueChange={setActive} className="mt-10">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0">
            {[["literatur", "Literatur zitieren", BookOpen], ["sprache", "In deiner Sprache", Languages], ["preflight", "Einreichung prüfen", ClipboardCheck], ["review", "Gutachten beantworten", MessageSquare]].map(([id, label, Icon]) => {
              const I = Icon as typeof BookOpen;
              return <TabsTrigger key={String(id)} value={String(id)} className="gap-2 rounded-full border border-border px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"><I className="h-4 w-4" />{String(label)}</TabsTrigger>;
            })}
          </TabsList>
        </Tabs>
        <div className="mt-7 overflow-hidden rounded-lg border border-border bg-card shadow-paper">
          <div className="flex flex-wrap justify-between gap-2 border-b border-border bg-paper px-5 py-3 text-xs text-muted-foreground"><span>{MS.title}</span><span>Beispielprojekt · Küstensedimente</span></div>
          {active === "literatur" && <div className="grid min-h-[350px] md:grid-cols-2">
            <div className="border-b border-border p-6 md:border-b-0 md:border-r"><h3 className="font-medium">Literatur · marine sediment degradation</h3><p className="mt-1 text-xs text-muted-foreground">Beispieltreffer aus der Recherche</p>
              <div className="mt-5 space-y-2">{SOURCES.map((s, i) => <Button key={s.title} variant="outline" onClick={() => setSource(i)} aria-pressed={source === i} className={`h-auto w-full flex-col items-start whitespace-normal rounded-lg p-4 text-left ${source === i ? "border-primary bg-accent" : ""}`}><span className="text-sm font-medium">{s.title}</span><span className="mt-1 text-xs font-normal text-muted-foreground">{s.author}</span></Button>)}</div>
              <Button onClick={() => setCited(source)} className="mt-5 gap-2 rounded-full" disabled={cited === source}>{cited === source ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}{cited === source ? "Zitat eingefügt" : "Im Absatz zitieren"}</Button>
            </div>
            <article className="p-6"><p className="text-xs text-muted-foreground">3 · Ergebnisse</p><p className="mt-5 font-serif text-lg leading-relaxed">Die Abbaurate folgt einer Kinetik erster Ordnung{cited !== null && <span className="bg-accent text-primary"> {SOURCES[cited].cite}</span>}. Bei 48 Proben ergab sich eine mittlere Halbwertszeit von 3,2 Jahren.</p><p className="my-5 bg-paper p-3 text-center font-serif italic">k = ln 2 / t<sub>½</sub></p>{cited !== null && <div className="border-t border-border pt-4 text-xs text-muted-foreground"><p className="font-medium text-foreground">Literaturverzeichnis</p><p className="mt-2">{SOURCES[cited].author} · {SOURCES[cited].title}</p><Button variant="ghost" size="sm" onClick={() => setCited(null)} className="mt-3 gap-2"><RotateCcw className="h-3 w-3" />Zurücksetzen</Button></div>}</article>
          </div>}
          {active === "sprache" && <div className="min-h-[350px] p-6"><div className="grid gap-8 md:grid-cols-2"><article><p className="text-xs text-muted-foreground">Dein Gedanke · Deutsch</p><p className="mt-5 font-serif text-xl leading-relaxed">{INITIAL}</p><p className="mt-5 bg-paper p-3 font-serif italic">k = ln 2 / t<sub>½</sub> · [Wang et al., 2023]</p></article><article><p className="text-xs text-muted-foreground">Englische Fassung</p><p className="mt-5 font-serif text-xl leading-relaxed">{translated ? "Across 48 samples, the mean half-life was 3.2 years. Degradation was faster in sandy sediments than in silt." : "…"}</p>{translated && <p className="mt-5 bg-paper p-3 font-serif italic">k = ln 2 / t<sub>½</sub> · [Wang et al., 2023]</p>}</article></div><div className="mt-6 flex flex-wrap items-center gap-4"><Button className="gap-2 rounded-full" onClick={() => setTranslated(!translated)}><Languages className="h-4 w-4" />{translated ? "Zurücksetzen" : "Englische Fassung anzeigen"}</Button><p className="text-xs text-muted-foreground">Übersetzung in praktisch alle Sprachen. Formeln, Zitate und Verweise bleiben erhalten.</p></div></div>}
          {active === "preflight" && <div className="grid min-h-[350px] md:grid-cols-[1fr_1.15fr]"><div className="border-b border-border p-6 md:border-b-0 md:border-r"><p className="font-medium">Einreichungsprüfung</p><dl className="mt-4 grid grid-cols-[90px_1fr] gap-2 text-sm"><dt className="text-muted-foreground">Journal</dt><dd>Marine Pollution Bulletin · Elsevier</dd><dt className="text-muted-foreground">Artikeltyp</dt><dd>Research Article</dd><dt className="text-muted-foreground">Phase</dt><dd>Ersteinreichung</dd></dl><div className="mt-6 space-y-2">{["Verweis auf Tabelle 2 fehlt", "Highlights-Datei fehlt"].map((t, i) => <Button key={t} variant="outline" onClick={() => setFinding(i)} aria-pressed={finding === i} className={`h-auto w-full justify-start gap-2 whitespace-normal py-3 text-left ${finding === i ? "border-primary bg-accent" : ""}`}><AlertCircle className="h-4 w-4 shrink-0" />{t}</Button>)}</div></div><div className="p-6"><p className="text-xs text-muted-foreground">{finding === 0 ? "manuskript.tex · Abschnitt 3 · Absatz 2" : "Upload-Dateien · Ersteinreichung"}</p><h3 className="mt-4 font-serif text-2xl">{finding === 0 ? "Der Befund führt zur Textstelle." : "Auch die Unterlagen gehören dazu."}</h3><p className="mt-4 border-l-2 border-primary bg-paper p-4 text-sm leading-relaxed">{finding === 0 ? "Die Abbauraten unterscheiden sich zwischen den Sedimenttypen. Die Ergebnisse sind in Tabelle 2 dargestellt." : "Für dieses Beispiel ist eine separate Highlights-Datei vorgesehen. Im Upload-Paket liegt noch keine highlights.docx."}</p><p className="mt-4 text-sm text-muted-foreground">{finding === 0 ? "Tabelle 2 ist vorhanden, aber im Absatz fehlt der verknüpfte Tabellenverweis." : "Betroffene Datei: highlights.docx · Status: nicht vorhanden"}</p><p className="mt-5 text-xs text-muted-foreground">Illustrativer Befund, keine aktuelle Einreichungsrichtlinie des Journals.</p></div></div>}
          {active === "review" && <div className="min-h-[350px] p-6"><div className="mb-6 flex flex-wrap items-center gap-2"><p className="mr-3 text-sm font-medium">Gutachter 2</p>{REVIEW.map((r, i) => <Button key={r.label} size="sm" variant={review === i ? "default" : "outline"} onClick={() => { setReview(i); setAnswer(r.answer); setSaved(false); }}>Punkt {i + 1}: {r.label}</Button>)}</div><div className="grid gap-6 lg:grid-cols-3"><div><p className="text-xs text-muted-foreground">Originalkommentar</p><blockquote className="mt-3 font-serif text-lg leading-relaxed">„{current.comment}“</blockquote></div><div><p className="text-xs text-muted-foreground">Geänderte Passage · Abschnitt 3</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground line-through">{current.original}</p><p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed">{current.revised}</p></div><div><label htmlFor="review-answer" className="text-xs text-muted-foreground">Antwort an die Gutachter:innen</label><Textarea id="review-answer" value={answer} onChange={e => { setAnswer(e.target.value); setSaved(false); }} className="mt-3 min-h-[140px] leading-relaxed" /><Button size="sm" className="mt-3 gap-2" disabled={!answer.trim() || saved} onClick={() => setSaved(true)}>{saved && <Check className="h-3 w-3" />}{saved ? "In der Demo gespeichert" : "Antwort übernehmen"}</Button></div></div></div>}
        </div>
      </div>
    </section>
  );
}
