# Понимаю.DE / Розумію.DE

Mobile-first Lern-App für Deutsch mit russischen oder ukrainischen Erklärungen. Die Anwendung funktioniert ohne Konto, Backend, KI oder externen API-Aufruf; Lernsprache und Fortschritt bleiben in `localStorage` des Geräts.

## Inhalt

- 18 geführte Lektionen auf den Stufen A1–B1
- 505 kuratierte Vokabel-, Satz- und Beispielkarten in 16 Themen
- 505 vollständig lokalisierte deutsche Ausdrücke mit jeweils einem echten Beispielsatz
- schnelles Üben aus dem gesamten Curriculum
- Chat- und E-Mail-Simulationen mit begründeten Antwortbewertungen
- separate Bereiche für Lernen, Wörter, Praxis, Dialoge und Fortschritt
- deutsche Sprachausgabe über die Browser-Sprechfunktion

## Entwicklung

```text
npm install
npm run dev
```

## Produktionsprüfung

```text
npm run build
npm run preview
```

## Vercel

Das Repository ist über `vercel.json` für Vite vorbereitet. Beim Import in Vercel werden automatisch `npm run build` und das Ausgabeverzeichnis `dist` verwendet.
