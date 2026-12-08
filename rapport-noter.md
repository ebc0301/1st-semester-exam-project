# Noter til rapporten – Robin Hood / Skarntyden

## 1. Keyword research og søgeintention

Målgruppe: familier med børn fra 6 år og teaterinteresserede i og omkring Esbjerg.

Listen er forslag. Den er **ikke** målt med et søgeværktøj, så søgevolumen skal undersøges (fx Google Keyword Planner, Google Trends eller "Andre spørger også om").

| Søgefrase | Søgeintention | Hvor på siden |
|---|---|---|
| Robin Hood teater Esbjerg | Navigation / information | Titel, H1, meta description |
| familieteater Esbjerg | Information | Titel, H1 |
| teaterforestilling for børn / hele familien | Information | H1, bånd, FAQ |
| Musikhuset Esbjerg Robin Hood billetter | Transaktion | Praktisk info, "Køb Billetter" |
| Skarntyden | Navigation | Titel, logo, footer |
| Hvornår har Robin Hood premiere? | Samtalesøgning | FAQ |
| Hvor spiller Robin Hood? | Samtalesøgning | FAQ |
| Hvilken alder passer forestillingen til? | Samtalesøgning | FAQ |
| Hvem spiller Robin Hood? | Samtalesøgning | FAQ, Om os |

## 2. Forbedringer

| Område | Før | Efter |
|---|---|---|
| Sprog | `lang="en"` | `lang="da"` |
| Meta | Korte titler, ingen description | Unikke titler og descriptions |
| Semantik | Mest `div` | `header`, `nav`, `main`, `section`, `article`, `address`, `time`, `footer` |
| Overskrifter | To H1 på Om os | Én H1 pr. side, derefter H2 og H3 |
| Indhold (AEO/GEO) | Ingen direkte svar | FAQ med spørgsmål og svar, intro på Om os |
| Structured data | Ingen | JSON-LD: TheaterEvent, FAQPage, Organization, Person |
| Plakat | PNG, 1381 KB | WebP, 161 KB |
| Portrætter | PNG/JPG, ca. 95–193 KB | WebP, 5–12 KB |
| Video | Hentede data ved sideindlæsning | `preload="none"` og forsidebillede |
| Tastatur | Burgermenu kunne ikke vælges | Rigtig `button`, Escape lukker, "Spring til indhold" |
| Kontrast | Gul på grøn ca. 3,8:1 | Mørkere grøn, ca. 4,8:1 |
| Responsivt | Kun desktop | Breakpoints ved 1240px og 768px |

## 3. Test

Udført lokalt:

- Ingen vandret scroll ved 375px, 800px og 1440px bredde.
- JSON-LD kan læses uden syntaksfejl.
- Ingen manglende filer og ingen fejl i konsollen.
- Burgermenuen åbner og lukker, og `aria-expanded` følger med.

Skal udføres og dokumenteres (indsæt screenshots og tal):

| Test | Startside | Om os |
|---|---|---|
| Lighthouse Performance (mobil / desktop) | | |
| Lighthouse Accessibility | | |
| Lighthouse Best Practices | | |
| Lighthouse SEO | | |
| Schema Markup Validator (validator.schema.org) | | |
| SEORCH (valgfri) | | |

## 4. Resterende udfordringer

- Sociale medier og de tre footerlinks mangler rigtige adresser (`href="#"`).
- "Køb Billetter" linker til Musikhusets forside (https://mhe.dk), ikke til en billetside for forestillingen.
- Videoen fylder 21,5 MB.
- Tjek at underteksterne i videoen dækker alt, der bliver sagt.
- Canonical-link, Open Graph og sitemap mangler, til den endelige webadresse kendes. Billedstien i JSON-LD bør også gøres til en fuld adresse.
- Kobl selv UX- og CC-teorien fra undervisningen på designvalgene.
