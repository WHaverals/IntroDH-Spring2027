# Resources review — 2 December 2026

Link check of `src/content/resources/*.md` (190 links) and a search for datasets missing from the Datasets page, one research agent per group. Every link finding below has been applied, and the recommended candidates (all entries not marked `# maybe`, plus TidyTuesday and the two hubs in the introduction) were added to `datasets.md` on 2 December 2026. Still to decide: the `# maybe` entries (seven from the groups, plus the Rick and Morty API). Candidate entries are in the YAML of `src/content/resources/datasets.md`, ready to paste under the right group.

## Link check

190 links in the three files. 157 answered straight away. The other 33 were re-checked in a real browser and, where they failed there too, investigated by an agent; the outcome is below. Nothing has been changed yet.

### Dead or retired

Applied on 2 December 2026: the WW1 Poetry Archive, the French Revolution archive (main link now the Stanford images exhibit; the Archives parlementaires link stays in the note), the Bechdel data (GitHub, with the archived article linked from the note) and the NYC dog-licensing data. The Graphic Novel Corpus was dropped and the ballads now link to the SOLO collection search (both 2 December 2026). Nothing in this table is open.

| Entry | What happened | Options |
| --- | --- | --- |
| French Revolution Digital Archive | `frda.stanford.edu` no longer exists (DNS gone, still archived Feb 2026). Its two parts live on. | Point the entry at https://exhibits.stanford.edu/frenchrevolution (images) and keep the Archives parlementaires link https://sul-philologic.stanford.edu/philologic/archparl/; or drop. |
| Graphic Novel Corpus (Paderborn) | Site removed, no successor. Paper: Dunst, Hartel & Laubrock, ICDAR 2017. | Drop, or link the Wayback copy http://web.archive.org/web/20260608152803/https://groups.uni-paderborn.de/graphic-literature/gncorpus/corpus.php |
| The First World War Poetry Digital Archive | `oxford.omeka.net` is dead; the archive moved. | https://war.site.ox.ac.uk/fwwpda |
| Broadside Ballads Online (Bodleian) | Standalone site retired late 2024; records searchable in SOLO; images promised on Digital Bodleian "at the end of 2026". | Use the Bodleian page https://www.bodleian.ox.ac.uk/collections-and-resources/special-collections/finding-aids-and-catalogues/ballads for now, or drop until Digital Bodleian has it. |
| Bechdel Test Film Dataset | FiveThirtyEight closed in 2025; the article URL now lands on ABC News. The data repository is alive; bechdeltest.com is up but its API returns 410 Gone. | Link the data https://github.com/fivethirtyeight/data/tree/master/bechdel and the archived article https://web.archive.org/web/20241214184607/https://fivethirtyeight.com/features/the-dollar-and-cents-case-against-hollywoods-exclusion-of-women/ |
| Dog Names in New York City | The GitHub data repo (Kaz-A/dog_names) is gone; the NYC page still works. | Replace the inner "dataset" link with NYC Open Data: https://data.cityofnewyork.us/Health/NYC-Dog-Licensing-Dataset/nu7n-tubp |

### Moved: URLs updated on 2 December 2026 (applied; kept for the record)

| Entry | Old | New |
| --- | --- | --- |
| REED Online | https://ereed.library.utoronto.ca/ | https://ereed.org/ |
| The Digital Library of the Middle East | https://dlme.clir.org/ | https://dlmenetwork.org/library |
| The Rijksmuseum API | https://data.rijksmuseum.nl/object-metadata/api/ | https://data.rijksmuseum.nl/ (the old API was replaced by Rijksmuseum Data Services; docs at /docs/) |
| OpenSubtitles | http://opus.nlpl.eu/OpenSubtitles.php | https://opus.nlpl.eu/datasets/OpenSubtitles |
| IMDb Non-Commercial Datasets | https://www.imdb.com/interfaces/ | https://data.imdb.com/non-commercial-datasets/ |
| BBC Sound Effects | http://bbcsfx.acropolis.org.uk/ | https://sound-effects.bbcrewind.co.uk/ |
| COVID-19 Open Research Dataset | https://www.semanticscholar.org/cord19 | https://github.com/allenai/cord19 |
| British Newspaper Archive | …britishnewspaperarchive.co.uk | https://www.britishnewspaperarchive.com/ |
| Princeton CDH datasets (in the CDH note) | https://cdh.princeton.edu/datasets/ | https://cdh.princeton.edu/programs/humanities-data-new/ |
| Derrida's Library Annotations | DataSpace handle (DataSpace retired April 2024) | https://datacommons.princeton.edu/discovery/catalog/doi-10-34770-2ezk-1104 |
| Papers of Princeton | https://theprince.princeton.edu/princetonperiodicals/ | https://papersofprinceton.princeton.edu/ |
| PUL Special Collections "projects" (two links) | library.princeton.edu/special-collections/projects | https://dpul.princeton.edu/ |
| PUL "overarching search tool" | …/special-collections/catalogs-databases | https://findingaids.princeton.edu/ or https://libguides.princeton.edu/az/databases |
| Virgin Mary Tales | https://zenodo.org/record/6909569 | https://zenodo.org/records/6909569 |
| Melanie Walsh's compilation (intro) | …/Intro-Cultural-Analytics/blob/master/book/Datasets/Datasets.ipynb | https://melaniewalsh.github.io/Intro-Cultural-Analytics/00-Datasets/00-Datasets.html |
| Inaugural Address Corpus, The Movies Dataset, The Office, Superheroes (Kaggle) | kaggle.com/<user>/<set> | kaggle.com/datasets/<user>/<set> |
| Stylo (Tools) | sites.google.com/site/computationalstylistics (now a sign-in page) | https://computationalstylistics.github.io/ |
| WTFcsv (Tools) | https://wtfcsv.com/ | https://databasic.io/en/wtfcsv/ |
| MALLET (Tools) | http://mallet.cs.umass.edu/ | https://mimno.github.io/Mallet/ |
| NetworkX (Tools) | https://networkx.github.io/ | https://networkx.org/ |
| QGIS (Tools) | https://qgis.org/en/site/ | https://qgis.org/ |
| GeoPandas (Tools) | https://geopandas.org/ | https://geopandas.org/en/stable/ |
| Tableau Public (Tools) | https://public.tableau.com/en-us/s/ | https://public.tableau.com/app |
| Neatline (Tools) | https://neatline.org/ | https://www.neatline.org/ |

Optional: the Shipwreck Database sheet still opens, and now has an institutional home worth adding next to it, https://oxrep.classics.ox.ac.uk/databases/shipwrecks_database/ (1,784 records, Parker 1992 + Strauss 2007).

### Alive, but they block automated checks (nothing to do)

EEBO-TCP, HathiTrust, Europeana, American Verse Project, Structurae, Archives Hub, the skate-video site and the new Papers of Princeton all answer with a Cloudflare bot check; the Guardian, WordPress, Mendeley, the Art Museum, Digital Panopticon and Humanities Data load normally in a browser. Old Bailey Online returned 403 to the browser pane as well as to the script, so open it by hand once. The Victorian Women Writers Project loads but its server is slow and intermittently times out (a good Wayback copy exists from October 2026).

### Unreachable today, probably transient

Project Gutenberg showed a "Temporarily Down for Maintenance" page; grouplens.org (MovieLens) timed out from both the script and the browser. Both are long-lived sites; check again in a few days.


## Candidates

Added to the site on 2 December 2026, except the entries with a `# maybe` line, which are still to decide. Notes are written in the register of the existing ones. Every URL was fetched by the agent that found it.

### Historical Texts and Documents

```yaml
- name: OpenITI (Open Islamicate Texts Initiative)
  url: https://zenodo.org/records/17767721
  note: A machine-readable corpus of about 8,600 mostly premodern Arabic and Persian texts, around 2.3 billion words, released as plain-text files with a metadata table.
  # why: KITAB project; versioned Zenodo releases with release notes; CC BY-NC-SA; release 2025.1.9
- name: Deutsches Textarchiv
  url: https://www.deutschestextarchiv.de/
  note: About 5,500 German works from the early 17th to the early 20th century, transcribed in a documented TEI format and shown next to the page images, with bulk downloads and an API.
  # why: Berlin-Brandenburg Academy of Sciences; texts CC BY-SA
- name: Sefaria-Export
  url: https://github.com/Sefaria/Sefaria-Export
  note: The full Sefaria library of Jewish texts (Hebrew Bible, Talmud, Midrash, commentaries) in Hebrew, Aramaic and translation, as about 85,000 JSON and plain-text files plus CSV tables of intertextual links.
  # why: Sefaria (non-profit); regenerated monthly; licences per text
- name: Schoenberg Database of Manuscripts
  url: https://sdbm.library.upenn.edu/
  note: A database tracing the sales, ownership and locations of pre-modern manuscripts worldwide, compiled from more than 14,000 auction and sales catalogues and inventories.
  # why: Schoenberg Institute, Penn Libraries; search results downloadable, CC BY-SA
- name: Oracc (Open Richly Annotated Cuneiform Corpus)
  url: https://oracc.museum.upenn.edu/
  note: Transliterated, translated and linguistically annotated cuneiform texts in Sumerian, Akkadian and related languages from ancient Mesopotamia, also available as JSON.
  # why: Penn Museum and partner projects; CC BY-SA; open-data documentation at /doc/opendata/
- name: Institutional Books 1.0
  url: https://huggingface.co/datasets/institutional/institutional-books-1.0
  note: About 983,000 public-domain volumes (386 million pages, mostly 19th and 20th century, 254 languages) digitized by Harvard Library through Google Books, with OCR text by page and bibliographic metadata.
  # why: Harvard Law School Institutional Data Initiative, technical report arXiv 2506.08300 (2025); needs a free Hugging Face sign-in and non-commercial terms
- name: Aozora Bunko (青空文庫)
  url: https://www.aozora.gr.jp/
  note: A volunteer-built digital library of about 17,800 Japanese literary works, mostly modern literature from the Meiji era onward, each as XHTML and plain text.
  # maybe: thinner documentation than the others
- name: British Library Books
  url: https://huggingface.co/datasets/TheBritishLibrary/blbooks
  note: About 25 million OCR'd pages from out-of-copyright books digitized by the British Library, mostly 19th century, with date, place and language metadata per page.
  # maybe: public domain, but the dataset card relies on a deprecated loader and the online viewer is broken
```

### Newspapers and Magazines

```yaml
- name: American Stories
  url: https://huggingface.co/datasets/dell-research-harvard/AmericanStories
  note: Article-level text from nearly 20 million scans of public-domain U.S. newspapers, 1774–1963, extracted from Chronicling America with a layout-aware OCR pipeline; one JSON file per scan, loadable by year.
  # why: Dell Research, Harvard; data paper arXiv 2308.12477; CC BY
- name: Delpher newspapers (KB open data)
  url: https://www.kb.nl/en/research-find/datasets/delpher-newspapers
  note: Dutch historical newspapers from the National Library of the Netherlands; the copyright-free part, 1618–1879, can be downloaded in bulk (OCR text, word coordinates, metadata, page images).
  # why: KB; documented file structure; free of copyright
- name: Europeana Newspapers (full-text download)
  url: https://europeana.atlassian.net/wiki/spaces/EF/pages/2324463617/Dataset+download+and+OAI-PMH+service
  note: Full text of historical European newspapers in several languages, mainly 19th century, as eight datasets of more than 11 million pages in ALTO XML or plain text.
  # why: Europeana Foundation; metadata CC0, text Public Domain Mark
- name: Impresso
  url: https://impresso-project.ch/
  note: A semantically enriched corpus of about 200 years of Swiss, Luxembourg and (increasingly) other European newspapers and radio archives in French, German and Luxembourgish, with named entities, topics and text reuse, reachable through a web app and a Datalab with a Python library.
  # why: EPFL, Lausanne, Zurich, C2DH Luxembourg; access terms differ per title
- name: Modernist Journals Project
  url: https://modjourn.org/
  note: Scans, catalogue metadata and TEI-encoded OCR text of English-language magazines published 1890–1922, such as The New Age, The Crisis, Poetry and Scribner's.
  # why: Brown and Tulsa; public domain in the US; the natural sibling of Princeton's Blue Mountain Project
- name: Canadian Modernist Magazines Project data
  url: https://modernistmags.ca/research/data
  note: A small combined dataset of contributors and texts from early twentieth-century Canadian little magazines, as CSV or JSON.
  # maybe: small; CC BY; University of Victoria
```

### Art and Image Collections

```yaml
- name: Art Institute of Chicago API
  url: https://api.artic.edu/docs/
  note: A public JSON API covering the museum's whole collection, with IIIF images and a public-domain flag; a full data dump is published on GitHub and updated weekly.
  # why: no key needed; public-domain images CC0; thorough documentation
- name: Cleveland Museum of Art Open Access
  url: https://github.com/ClevelandMuseumArt/openaccess
  note: Data on more than 61,000 artworks, about 30,000 with images, as JSON and CSV, also served by an API.
  # why: CC0; README and field reference
- name: National Gallery of Art Open Data
  url: https://github.com/NationalGalleryOfArt/opendata
  note: CSV tables describing more than 130,000 artworks in the National Gallery of Art, Washington, and the artists who made them, with links to images.
  # why: CC0; data dictionary in the repository; updated almost daily
- name: Paris Musées Collections
  url: https://www.parismuseescollections.paris.fr/en
  note: About 150,000 high-resolution reproductions of paintings, drawings, prints and photographs from the City of Paris's fourteen museums (Carnavalet, Petit Palais, Maison de Victor Hugo), with an API.
  # why: public-domain images CC0
- name: National Palace Museum Open Data
  url: https://digitalarchive.npm.gov.tw/opendata
  note: About 410,000 medium-resolution images of Chinese painting, calligraphy, bronzes, ceramics and rare books from the National Palace Museum in Taipei, with basic metadata and XML research datasets.
  # why: CC BY; free download without applying
- name: Iconclass AI Test Set
  url: https://iconclass.org/testset/
  note: 87,749 images of artworks, prints and book illustrations from the Arkyves database, each tagged with Iconclass subject codes in a JSON file.
  # why: Iconclass/Arkyves (2020); codes CC0; a documented mirror on Hugging Face (biglam/brill_iconclass)
- name: Getty Museum Collection API
  url: https://data.getty.edu/museum/collection/docs/
  note: Linked-data records for objects, people, places and exhibitions in the J. Paul Getty Museum, in the Linked Art JSON-LD model, with a SPARQL endpoint and IIIF APIs.
  # maybe: excellent but advanced (linked data); CC0 with exceptions
- name: Library of Congress Free to Use and Reuse Sets
  url: https://www.loc.gov/free-to-use/
  note: More than 100 themed sets of roughly 25 to 50 rights-free historical photographs, posters, maps, prints and films each, every item linked to a full loc.gov record that can also be read as JSON.
  # why: good for a first lab; curated by LoC staff
```

### Music and Audio Archives

```yaml
- name: American Archive of Public Broadcasting
  url: https://americanarchive.org/
  note: Radio and television programmes from more than 200 U.S. public media stations, 1940s to 2010s; over 7,000 programmes stream online, with catalogue records for about 2.5 million items and speech-to-text transcripts for some.
  # why: Library of Congress and GBH
- name: PennSound
  url: https://writing.upenn.edu/pennsound/
  note: Audio of poets reading and performing their work, from early recordings to the present, organised by author, series and anthology; most recordings are free MP3 downloads.
  # why: University of Pennsylvania; non-commercial use
- name: Tobar an Dualchais / Kist o Riches
  url: https://www.tobarandualchais.co.uk/
  note: About 50,000 oral recordings in Gaelic, Scots and English from the 1930s onwards (songs, music, stories, oral history), each with a catalogue description.
  # why: School of Scottish Studies, Canna Collection, BBC Radio nan Gàidheal; free online
- name: Roud Folk Song Index
  url: https://www.folkengland.org/vwml
  note: An index of English-language folk songs and broadside ballads in printed, manuscript and sound sources, each song given a Roud number, alongside the Vaughan Williams Memorial Library's digitised manuscripts.
  # why: Steve Roud / English Folk Dance and Song Society; the search itself is at archives.vwml.org
- name: RISM Online
  url: https://rism.online/
  note: The international catalogue of music manuscripts and early prints held in libraries worldwide, mostly 1600–1850: over 1.1 million source records, with a free API, monthly exports and linked open data.
  # why: CC BY
- name: Discogs Data
  url: https://data.discogs.com/
  note: Monthly XML dumps of the Discogs database of recorded music: releases, artists, labels and master releases across all formats.
  # why: CC0; crowd-sourced but follows a documented schema
- name: PDMX (Public Domain MusicXML)
  url: https://zenodo.org/records/15571083
  note: About 250,000 public-domain sheet-music scores in MusicXML (some 6,250 hours of music) with genre and licence metadata, collected from MuseScore uploads.
  # why: UC San Diego; data paper arXiv 2409.10831; CC BY, scores CC0
```

### Movie and Dialogue Datasets

```yaml
- name: Media History Digital Library
  url: https://mediahist.org/about/data.php
  note: Full-text search over some 2 million digitized pages of film, broadcasting and recorded-sound trade papers and fan magazines, mostly 1900s–1960s, with a JSON interface that returns each page's OCR text.
  # why: University of Wisconsin–Madison (Eric Hoyt); free; files also on the Internet Archive
- name: Cinema Context
  url: https://ssh.datastations.nl/citation?persistentId=doi:10.17026/dans-z9y-c5g6
  note: A database of Dutch film culture from 1896 onward (films, cinemas, programmes, censorship, people and companies), about 51,000 films and 144,000 programmes, deposited as SQL dumps; the live site is cinemacontext.nl.
  # why: University of Amsterdam; data paper in the Research Data Journal (2020); CC0
- name: Cinema Belgica
  url: https://www.cinemabelgica.be/
  note: A database of Belgian cinema history from 1896 onward: about 51,000 films, 3,300 cinemas, 24,000 programmes and 21,000 censorship decisions.
  # why: Ghent University; CC BY-SA; no bulk download seen
- name: MovieSum
  url: https://huggingface.co/datasets/rohitsaxena/MovieSum
  note: 2,200 film screenplays in structured XML (scenes, stage directions, character, dialogue), each paired with its Wikipedia plot summary and IMDb ID.
  # why: University of Edinburgh; ACL 2024 paper; CC BY-NC
- name: Cinemetrics
  url: https://cinemetrics.uchicago.edu/
  note: Shot-length measurements of films contributed by many users, plus Barry Salt's database, for studying editing tempo across film history, with a browser tool for taking your own measurements.
  # why: Yuri Tsivian; now on the University of Chicago's OCHRE platform; no bulk download described
- name: 1922 Film Industry Trade Press Corpus
  url: https://datadryad.org/dataset/doi:10.5061/dryad.gtht76htc
  note: OCR text of American film trade papers, fan magazines and studio publications from 1922 (Variety, Photoplay, Exhibitors Herald and others), with Python scripts for text-similarity analysis.
  # maybe: small and specific; made for Hoyt's Ink-Stained Hollywood (2024)
- name: Serial Speakers
  url: https://zenodo.org/records/6815775
  note: Manual annotations of 161 episodes of Breaking Bad, Game of Thrones and House of Cards: scenes, shots and timed speech segments with speaker labels; the dialogue text is encrypted and recoverable from your own subtitle files.
  # maybe: LREC 2020 data paper; CC BY; the encryption step is a hurdle
```

### Datasets curated and maintained at Princeton University

```yaml
- name: Princeton Geniza Project data
  url: https://github.com/princetongenizalab/pgp-metadata
  note: Tabular exports of the Princeton Geniza Project's database of documents from the Cairo Geniza: about 36,600 documents, 37,100 fragments, 25,700 scholarship records, people and places, as CSV with a data package description.
  # why: built by the CDH (Marina Rustow, Rebecca Koeser); README, changelog, citation file; CC BY-NC; current to Feb 2026
- name: Nineteenth-Century Data Collective
  url: https://c19datacollective.com/data/
  note: A peer-reviewed collection of literary and cultural datasets on 1800–1900, each with a DOI and a data essay, deposited in Princeton Data Commons: Victorian pornography sales catalogues, Swinburne's library, nineteenth-century American poets on Twitter, and more.
  # why: founding editors Meredith Martin (Princeton) and Megan Ward; mostly CC BY; the Post45 sibling
- name: Manuscripts of the Islamic World
  url: https://dpul.princeton.edu/islamicmss
  note: About 3,550 digitized manuscripts, mostly Arabic with some Persian and Ottoman Turkish, from the largest such collection in North America, viewable page by page and downloadable as TIFF or PDF.
  # why: PUL Special Collections in Digital PUL, IIIF; open
- name: Digital Maps and Geospatial Data
  url: https://maps.princeton.edu/
  note: PUL's map portal: scanned historic, topographic and nautical maps, Sanborn fire-insurance maps and GIS layers, searchable by drawing on a map.
  # why: PUL Maps and Geospatial Information Center; some licensed layers limited to Princeton users
- name: Success and Failure in Cultural Markets (MusicLab)
  url: https://datacommons.princeton.edu/discovery/catalog/doi-10-34770-y56c-ym90
  note: Data from the MusicLab experiments (2004–2005), in which thousands of participants rated and downloaded 48 unknown songs in separate "worlds", some showing other people's download counts.
  # why: Matthew Salganik (Princeton Sociology); detailed README; CC BY; deposited 2026
- name: PUL Open Dataset (MARC records)
  url: https://lib-jobs.princeton.edu/open-marc-records
  note: Princeton University Library's catalogue metadata for books, journals and special collections, published in MARC format as 15 compressed files.
  # maybe: CC0; good for a metadata lab, dry otherwise
- name: Blue Mountain Project (metadata and transcriptions)
  url: https://github.com/pulibrary/BlueMountain
  note: Metadata and OCR transcriptions of the avant-garde art and literary periodicals (about 1848–1923) digitized by Princeton for the Blue Mountain Project.
  # maybe: last commit 2022; bluemountain.princeton.edu sits behind a bot check and could not be confirmed
```

### Miscellaneous

```yaml
- name: Lichess Open Database
  url: https://database.lichess.org/
  note: Every game played on the Lichess chess server since 2013, one compressed PGN file per month, plus 6.2 million tagged puzzles and 418 million engine-evaluated positions.
  # why: CC0; documented on the page; updated monthly
- name: Eurovision Song Contest Dataset
  url: https://github.com/Spijkervet/eurovision-dataset
  note: Metadata, rankings, lyrics and voting for 1,735 Eurovision entries from 1956 to 2023, including 47,007 country-to-country votes with jury and televote split from 2016.
  # why: University of Amsterdam; ISMIR 2023 paper; Zenodo releases; no licence stated
- name: Baby Names from Social Security Card Applications
  url: https://catalog.data.gov/dataset/baby-names-from-social-security-card-applications-national-data
  note: Annual counts of first names by sex for every U.S. Social Security card application from 1880 to 2025, one file per year; state-level files too.
  # why: U.S. Social Security Administration; CC0
- name: Lahman Baseball Database
  url: https://sabr.org/lahman-database/
  note: Batting, pitching, fielding, team and postseason statistics for Major League Baseball from 1871 to 2025, plus Negro Leagues data to 1948, as CSV, SQL and Access files.
  # why: Society for American Baseball Research; readme and table docs; reuse terms unstated
- name: xd crossword corpus
  url: https://xd.saul.pw/data/
  note: More than 6 million crossword clue/answer pairs grouped by year, plus 5,688 public-domain puzzles from before 1965 in a plain-text format.
  # why: Saul Pwanson; format documented on GitHub (century-arcade/xd); no licence stated
- name: UFO Sightings (TidyTuesday)
  url: https://github.com/rfordatascience/tidytuesday/blob/main/data/2023/2023-06-20/readme.md
  note: Reports from the National UFO Reporting Center, cleaned and joined to place data and sunrise/sunset times, as three CSV files with a data dictionary.
  # why: CC0; cleaning script included
- name: Geographic Names Information System
  url: https://www.usgs.gov/us-board-on-geographic-names/download-gnis-data
  note: The official federal list of place names in the United States and its territories, with coordinates and feature classes, as text and GIS files.
  # why: U.S. Geological Survey; public domain; refreshed every other month
```

### Hubs, for the "compilations by other scholars" paragraph

- **Post45 Data Collective** — https://data.post45.org/ — peer-reviewed literary and cultural datasets from 1945 on, each with a data essay (NYT bestsellers 1931–2020, literary prizes, the Iowa Writers' Workshop…). The old post45.org/sections/data/ address is dead.
- **Responsible Datasets in Context** — https://www.responsible-datasets-in-context.com/ — datasets published with a data essay and teaching materials; Melanie Walsh, Os Keyes, Anna Preus, Miriam Posner.
- **Nineteenth-Century Data Collective** — https://c19datacollective.com/data/ — see the Princeton group above.
- **TidyTuesday** — https://github.com/rfordatascience/tidytuesday — one cleaned dataset a week since 2018, each with a readme and data dictionary; CC0.

### Fun, with provenance (added 2 December 2026, except Rick and Morty)

Companions for The Office, The Simpsons and Superheroes: pop-culture data that students enjoy but that has a documented source and a licence. Friends went under Movie and Dialogue Datasets, the rest under Miscellaneous; The Office note now also links `schrute`.

```yaml
- name: Friends Corpus (ConvoKit)
  url: https://convokit.cornell.edu/documentation/friends.html
  note: Every conversation from the ten seasons of Friends, 236 episodes, 3,107 scenes and 67,373 utterances by 700 speakers, loadable as a ConvoKit corpus in Python; built on Emory NLP's Character Mining transcripts, which add annotations for emotion and speaker.
  # why: Cornell ConvoKit; Chen & Choi, SIGDIAL 2016; Apache 2.0. Could go under Movie and Dialogue Datasets instead.
- name: Comic Characters (FiveThirtyEight)
  url: https://github.com/fivethirtyeight/data/tree/master/comic-characters
  note: About 23,000 Marvel and DC characters from the fan wikis (2014) with alignment, sex, number of appearances and year of first appearance, in two CSV files; the data behind "Comic Books Are Still Made By Men, For Men And About Men".
  # why: README with data dictionary; CC BY. The documented cousin of the Superheroes set.
- name: Bob Ross paintings (FiveThirtyEight)
  url: https://github.com/fivethirtyeight/data/tree/master/bob-ross
  note: Every episode of The Joy of Painting coded for 67 elements present in the painting (trees, mountains, cabins, clouds), one CSV and a clustering script.
  # why: README; CC BY; "A Statistical Analysis of the Work of Bob Ross"
- name: LEGO sets (TidyTuesday)
  url: https://github.com/rfordatascience/tidytuesday/blob/main/data/2022/2022-09-06/readme.md
  note: Every official LEGO set in the Rebrickable database, with name, year, theme, number of parts and image, plus the inventory tables, as CSV files with a data dictionary.
  # why: TidyTuesday readme; the source is Rebrickable's database downloads (their page refused the agent's fetch)
- name: PokéAPI
  url: https://pokeapi.co/
  note: A free REST and GraphQL API for the main-series Pokémon games: Pokémon, moves, items, locations, evolution chains and games, as JSON, with sprites in a separate repository.
  # why: open-source community project, documented, maintained since 2014; BSD code, Nintendo trademarks
- name: taylor (R package)
  url: https://taylor.wjakethompson.com/
  note: Taylor Swift's discography as an R package: 18 albums and EPs with critic and user scores, and 384 tracks with lyrics and audio characteristics.
  # why: W. Jake Thompson; documented package site; MIT
- name: Game of Thrones character networks
  url: https://github.com/mathbeveridge/gameofthrones
  note: Character-interaction networks for the HBO series, built from fan-made scripts, with edges weighted by five kinds of interaction (speaking after, speaking about, appearing in a scene together).
  # why: Andrew Beveridge (Macalester), with an essay; CC BY-NC-SA. A classic first network-analysis exercise.
- name: The Rick and Morty API
  url: https://rickandmortyapi.com/documentation
  note: A REST and GraphQL API with 826 characters, 126 locations and 51 episodes (status, species, origin, appearances), as JSON without a key.
  # maybe: fan-built, documented, source on GitHub, but no stated licence
```

Also: The Office has a properly documented home in the R package `schrute` (https://bradlindblad.github.io/schrute/): 55,130 lines with character, director, writer, IMDb rating and air date, MIT, though it does not name its transcript source. Worth adding as a second link in The Office note. No documented home was found for the Simpsons images or the Superheroes data.

### Pruning (done 2 December 2026)

Removed: The Inaugural Address Corpus (NLTK ships it), The Movies Dataset (no provenance), Doctor Who Villain List (2010), Museum Salary Transparency (2019, no longer updated). Kept on purpose, because students find them fun: The Office dialogue, The Simpsons characters, Superheroes. Fixed: the repeated sentence in the Free Music Archive note, the duplicate GeoJSON.io under Tools, the stray `**` in the MALLET note.

## Tools (proposal of 2 December 2026, applied 3 December 2026)

Eight research agents checked the 55 entries of `tools.md` and looked for what is missing, one per area, plus one for what Princeton provides. I fetched every URL again afterwards (all answer; FromThePage and the princeton.edu pages sit behind a Cloudflare bot check and were confirmed in the browser). The result was a complete draft of the page (`notes/tools-proposal.md`, deleted after it was applied): 13 groups, 108 entries (trimmed from 122 to 96 the same day, then 12 restored on Wouter's annotations, see below). Applied to `src/content/resources/tools.md` on 3 December 2026; the open maybes and the trimmed entries are listed below with their URLs.

### Groups

Old: Text Analysis · Content Management Systems · Text Digitization · Data Visualization · Mapping and Spatial Analysis · Image Analysis · Bibliographic Tools (7).

Proposed, in the order of a project: Digitizing and Collecting Sources (11) · Cleaning and Structuring Data (5) · Encoding and Annotation (6) · Text Analysis (12) · Networks (6) · Mapping and Spatial Analysis (12) · Images, Sound and Video (12) · Charts and Timelines (6) · Machine Learning and Language Models (5) · Publishing and Exhibits (10) · Managing and Citing Research (4) · Working Environment (9) · Software and support at Princeton University 🐯 (10).

Why: the course teaches OpenRefine, jsLDA, Flourish, Colab, Markdown and GitHub, none of which were on the page; Networks has its own week; "Content Management Systems" held static site generators, which are not CMSs; "Bibliographic Tools" held Tropy, which is not; web archiving, annotation, sound and video, and the LLM session had no home. The Princeton group mirrors the one on the Datasets page.

### What happens to the 55 current entries

| Entry | Proposal |
| --- | --- |
| Transkribus | New URL https://www.transkribus.org/ (readcoop.eu is the co-op). Free plan: 50 credits a month, no student tier. |
| Kraken, CERberus | Kept. |
| daiR | Dropped to maybe: needs R and a Google Cloud billing account. |
| Voyant, AntConc, MALLET, NLTK, spaCy, Gensim | Kept; notes sharpened (Voyant links Spyral; Gensim says it includes Word2Vec). jsLDA becomes its own entry (it was taught). |
| Google Books Ngram Viewer | New URL https://books.google.com/ngrams/ |
| Stylo | New URL (CRAN page); the old one was the research group's homepage. |
| Stanford CoreNLP | Replaced by Stanza, Stanford's own Python successor. |
| TextBlob | Dropped to maybe: a thin wrapper over NLTK. |
| Word2Vec | Dropped: the 2013 Google Code archive; Gensim is what students would use. |
| TAPoR | Move to the Tutorials page: it is a directory of tools, not a tool (new URL https://tapor.ca/home). |
| WordNet | Move to the Datasets page, Princeton group: a lexical database, not a tool. |
| Omeka | Kept, note now tells Classic, S (Mapping module) and omeka.net apart. |
| WordPress | New URL https://wordpress.org/ (the software, not the hosting company). |
| Drupal | Dropped: no intro student builds in it; the site now only serves a JavaScript challenge. |
| Jekyll, Hugo | Kept; Astro and GitHub Pages join them. |
| AVAnnotate | Moved to Encoding and Annotation. |
| LEAF | Replaced by LEAF-Writer, the browser-based TEI editor students would actually open (LEAF linked from the note). |
| Tableau Public, Datawrapper, RAWGraphs, TimelineJS | Kept (RAWGraphs typo fixed). ClioVis trimmed: terms unclear, TimelineJS covers it. |
| Gephi, Network Navigator, NetworkX | Moved to Networks. Kumu trimmed: free only for public projects, Flourish does the same. |
| Palladio | https URL; note says it is no longer developed (last commit 2020) but works. |
| Cytoscape | Dropped to maybe: built for biology, overlaps with Gephi. |
| WTFcsv | Becomes DataBasic (WTFcsv, WordCounter, SameDiff, ConnectTheDots) under Cleaning. |
| Tiki-Toki | Dropped: free tier is one timeline of 200 events, no embedding. |
| QGIS, StoryMap JS, GeoPandas, GeoJSON.io, OpenStreetMap | Kept; notes added where there was none. Mapshaper (technical) and HistoGIS (narrow, and data rather than a tool) trimmed; Leaflet trimmed, then kept at Wouter's request. |
| ArcGIS | Becomes ArcGIS StoryMaps https://storymaps.arcgis.com/, the part students use. |
| Mapbox | Dropped: developer platform with billing; uMap, Kepler.gl and My Maps cover the use. |
| Recogito | Moved to Encoding and Annotation (old URL still the free one; Recogito Studio is self-hosted or paid). |
| Neatline | Dropped: Omeka Classic only, last release 2021; Omeka S Mapping named in the Omeka note. |
| ImageJ | Replaced by Fiji, which is ImageJ with the plugins bundled. |
| Collection Space Navigator, Zotero, Tropy | Kept. |
| Mendeley, EndNote | Dropped: commercial, and Princeton gives Zotero unlimited storage. |

### Trimmed on request (2 December 2026)

Cut from the draft (URLs in the list below, so they can come back): Tesseract, Zooniverse, oTranscribe, 4CAT (now a link in the Zeeschuimer note), Datasette, Lexos, #LancsBox X, Stanza, Kumu, igraph, Google My Maps, Mapshaper, HistoGIS, Leaflet, World Historical Gazetteer, VIKUS Viewer, PySceneDetect, ClioVis, Vega-Altair, LM Studio, Wax, Hugo, Thonny, Zettlr, Adroit and MyAdroit, Using Zotero at Princeton (now a link in the Zotero note). The rule: one tool per job, point-and-click before code, one Python library per area, nothing that needs a server or a terminal when a browser tool does the same.

Wouter's annotations in the draft (same day, applied): added back or in: OCRmyPDF, Orange (note explains the drag-and-drop canvas and whom it is for), Pleiades, PixPlot, Manifold, Zettlr, HackMD, and Teachable Machine (his "keep, no??"; placed first in the Machine Learning group as the five-minute demonstration of what a classifier is). Folded into notes: noScribe (in Buzz), the Zotero guide (in Zotero). Rejected for good: OCR4all, daiR, csvkit, DuckDB, Cytoscape, Mapshaper. His other "keep, no??" questions I had answered no: Leaflet (JavaScript, which the course does not teach; uMap and Kepler.gl make the web maps, GeoPandas is the code route), PySceneDetect (command line; the Distant Viewing Toolkit covers film), VGG Image Annotator (region labelling for machine-learning training sets, not a job in this course), Praat (phonetics; Sonic Visualiser covers audio). He kept all four anyway (same day): the page may list tools worth knowing even when the class does not reach them. The 24 maybes he did not mark stay open, listed below.

If it should be shorter still, the next cut is the code libraries (pandas, BERTopic, NLTK, spaCy, BookNLP, Gensim, NetworkX, GeoPandas, Matplotlib, Sentence Transformers, scikit-learn, Git): 12 entries, which would leave 96.

### Open maybes (24) and trimmed entries, by group

Carried over from the draft when it was applied on 3 December 2026, with the URLs, so that any of them can go on the page with a copy of the line.

- **Digitizing and Collecting Sources.** Trimmed: Tesseract https://tesseract-ocr.github.io/; Zooniverse https://www.zooniverse.org/; oTranscribe https://otranscribe.com/; 4CAT https://4cat.nl/.
- **Cleaning and Structuring Data.** Trimmed: Datasette https://datasette.io/.
- **Encoding and Annotation.** Maybe: TEI Publisher https://tei-publisher.org/ (builds digital editions from TEI files; 11.0.2, November 2026); Oxygen XML Editor https://www.oxygenxml.com/ (the editor most TEI projects use; commercial, academic licences); INCEpTION https://eclipse-inception.github.io/ (corpus annotation with machine-learning suggestions; needs a server).
- **Text Analysis.** Maybe: Topic Modeling Tool https://github.com/senderle/topic-modeling-tool (point-and-click MALLET; last commit 2021); quanteda https://quanteda.io/ (R package for quantitative text analysis); Distant Reader https://distantreader.org/ (study carrels from collections of texts; one-person project); HTRC Analytics http://analytics.hathitrust.org/ (redirects to a staging host at the moment); TextBlob https://textblob.readthedocs.io/en/dev/ (currently listed; thin wrapper over NLTK). Trimmed: Lexos http://lexos.wheatoncollege.edu/upload; #LancsBox X https://lancsbox.lancs.ac.uk/; Stanza https://stanfordnlp.github.io/stanza/.
- **Networks.** Trimmed: Kumu https://kumu.io/; igraph https://igraph.org/.
- **Mapping and Spatial Analysis.** Maybe: Felt https://felt.com/ (browser GIS, free classroom plan; commercial and now sold as "AI-native"); Overpass Turbo https://overpass-turbo.eu/ (query OpenStreetMap for features and export them; needs query syntax); MapLibre https://maplibre.org/ (open-source vector-map library, the alternative to Mapbox). Trimmed: Google My Maps https://www.google.com/maps/about/mymaps/; World Historical Gazetteer https://whgazetteer.org/; HistoGIS https://histogis.acdh.oeaw.ac.at/.
- **Images, Sound and Video.** Maybe: Have I Been Trained? https://haveibeentrained.com/ (are your images in AI training sets; "under maintenance" today). Trimmed: VIKUS Viewer https://vikusviewer.fh-potsdam.de/.
- **Charts and Timelines.** Maybe: Plotly https://plotly.com/python/ (interactive charts from Python); ggplot2 https://ggplot2.tidyverse.org/ (the R charting package); Histropedia https://histropedia.com/ (timelines built from Wikidata); Observable Plot https://github.com/observablehq/plot and D3 https://d3js.org/ (JavaScript; steep). Trimmed: ClioVis https://cliovis.com/; Vega-Altair https://altair-viz.github.io/.
- **Machine Learning and Language Models.** Trimmed: LM Studio https://lmstudio.ai/.
- **Publishing and Exhibits.** Maybe: Ed. https://minicomp.github.io/ed/ (Jekyll theme for minimal editions; last commit 2023); Eleventy https://www.11ty.dev/ and Quarto https://quarto.org/ (more static site generators). Trimmed: Wax https://minicomp.github.io/wax/; Hugo https://gohugo.io/.
- **Managing and Citing Research.** Maybe: Better BibTeX https://retorque.re/zotero-better-bibtex/ (Zotero plugin for citing from Markdown and LaTeX); ResearchRabbit https://www.researchrabbit.ai/ (related literature by following citations; freemium); OpenAlex https://openalex.org/ (open catalogue of scholarly works; a dataset more than a tool).
- **Working Environment.** Maybe: Quarto https://quarto.org/ (notebooks and Markdown to web pages, PDFs or slides); Posit Cloud https://posit.cloud/ (RStudio in the browser; limited free tier). Trimmed: Thonny https://thonny.org/.
- **Software and support at Princeton University 🐯.** Maybe: CDH Transcribe Lab https://cdh.princeton.edu/projects/transcribe-lab/ (CDH's open infrastructure for handwritten text recognition). Trimmed: Adroit and MyAdroit https://researchcomputing.princeton.edu/systems/adroit.

### Flags for you

- **Transkribus has been offline since 1 December 2026** ("security incident", per readcoop.eu and status.transkribus.org). Worth watching before the HTR weeks; eScriptorium and PERO OCR are the free fallbacks.
- **Constellate (JSTOR) was sunset on 1 July 2025.** Not on the page, and not in the Fall 2024 modules either.
- **Princeton AI tools:** students currently get only Microsoft 365 Copilot Chat; ChatGPT, Gemini, Claude, GitHub Copilot and the AI Sandbox are faculty and staff only (OIT page, 2 December 2026). Relevant for an LLM session; Ollama and LM Studio run open models locally.
- **Lexos** answers only on http, not https.
- **HTRC Analytics** redirects to a staging host (analytics.stage.htrc.indiana.edu); left as maybe.
- **Spotify's audio-features API** has been closed to new apps since November 2024 (checked because of the Music group; it is not listed anywhere).
- The Princeton pages block link checkers (Cloudflare 403); recheck them by hand once per term. Several deeper OIT and library links already 404, so the draft links overview pages only.
- CERberus has no LICENSE file.

### Also, on other pages (applied 3 December 2026)

- Datasets, Princeton group: WordNet (https://wordnet.princeton.edu/) added after the Prosody Archive.
- Tutorials: TAPoR (https://tapor.ca/home, directory of text tools) added after The Programming Historian, and Text Mining with R (https://www.tidytextmining.com/, free book on tidytext) after the NLTK book.

### Checked and left out

Breve (dead), RegExr (offline), Conifer (discontinued June 2026), Charticulator (archived 2024), Onodo (closed 2024), ImagePlot (404), Juxta Commons (domain lost), Peripleo (archived 2021), Humap (no response), Nomic Atlas (company pivoted), Videogrep, HiPSTAS, Soundcite, brat, CollateX, Versioning Machine (all stale), PubPub (journals), Sketch Engine, Paperpile, Obsidian, Typora, Overleaf (commercial or off-topic), olmOCR, Mistral OCR, MacWhisper, Docling, Marker (programmer or paid), Beautiful Soup and Scrapy (belong in the Python week), vendor AI consoles (accounts, billing, churn), Excel and Google Sheets (nothing to say).

## Tutorials (proposal of 3 December 2026, applied the same day)

Eight research agents, one per area, checked the 11 entries of `tutorials.md` and looked for what is missing: DH hubs, Python, R and statistics, text analysis, machine learning and AI, data and maps, networks and encoding, media and ethics. I fetched all 137 candidate URLs again afterwards (all answer; Data Feminism, Critical AI and Ted Underwood's blog block scripts and were opened in the browser). The result was a complete draft of the page (`notes/tutorials-proposal.md`, deleted after it was applied): 13 groups, 86 entries. Applied to `src/content/resources/tutorials.md` on 3 December 2026; the 48 open maybes are listed below with their URLs.

The rules: free and open, no login where a login can be avoided (a note says so where one is needed); the gentlest route first in each group; a note says when something needs Python or R; "In depth" opens the notes meant for the keen (12 of them). Age was not held against a tutorial that is still correct: Underwood (2012), Weingart (2011), Grandjean (2015), R2D3 (2015), Calling Bullshit (2017) and the Walsh and Horowitz coursebook (2018) are in, each with its date in the note.

### The 11 current entries

| Entry | Finding | Proposal |
|---|---|---|
| The Programming Historian | Alive, lessons added through 30 November 2026 | Keep; link the lessons page (`/en/lessons/`), which filters by topic |
| TAPoR | Alive, "4.0 pre-release"; a directory of tools, not tutorials | Keep, in Where to Start |
| FlowingData | Tutorials and courses are members-only (about $100–200 a year); only the blog is free | Drop |
| Humanities Data Analysis | 2021, still correct; the in-depth Python book | Keep, marked In depth |
| Data Carpentry | Maintained; its OpenRefine lesson is the social-science one; Library Carpentry is the closer fit | Maybe |
| Software Carpentry | Maintained; its Git lesson is the one students need | The Git lesson is listed directly; the hub is a maybe |
| TEI by Example | The bare domain serves an eXist-db splash page; the site lives at `/exist/`; last revised September 2020, no 2024 edition | Keep with the new URL |
| Machine Learning Glossary | Maintained (6 November 2026), now with generative-AI terms, written for engineers | Maybe; AI for Humanists has a friendlier glossary |
| Natural Language Processing with Python | Python 3, no second edition planned; predates spaCy and language models | Keep, last in Text Analysis, as a reference |
| Text Mining with R | Built April 2025, maintained package | Keep |
| #dariahTeach | Dormant: news stopped December 2018, courses behind a login or guest login and a bot check | Replace with DARIAH-Campus, which is maintained and lists the old courses |

### Groups

Old: one untitled list (11). Proposed, from orientation to practice: Where to Start (5) · Python and Colab (8) · Command Line, Git and Regular Expressions (5) · R and Statistics (8) · Text Analysis (10) · Machine Learning and AI (9) · Cleaning Data and Making Charts (11) · Maps (5) · Networks (4) · Encoding, Transcribing and Publishing (7) · Images, Sound and Video (7) · Web Archives and Social Media (2) · Data Ethics, Rights and Research Practice (5).

### Open maybes (48), by group

Carried over from the draft when it was applied on 3 December 2026, with the URLs, so that any of them can go on the page with a copy of the line.

- **Where to Start.** Software Carpentry https://software-carpentry.org/lessons/ (the original Carpentries lessons; its Git lesson is listed below); Data Carpentry https://datacarpentry.org/lessons/ (lessons by discipline; the social-science OpenRefine lesson overlaps with Library Carpentry's); How Did They Make That? https://miriamposner.com/blog/how-did-they-make-that/ (Posner, 2013: what skills seven kinds of DH project need; some links aged); The Digital Humanities Literacy Guidebook https://cmu-lib.github.io/dhlg/ (CMU orientation site, last updated 2022); OpenLearn, Digital humanities https://www.open.edu/openlearn/history-the-arts/digital-humanities-humanities-research-the-digital-age/ (three-week conceptual course, 2020; free account to enrol).
- **Python and Colab.** Library Carpentry: Python Intro for Libraries https://librarycarpentry.github.io/lc-python-intro/ (13 episodes on a library dataset; overlaps with Walsh); Python for Everybody https://www.py4e.com/ (gentle full course with videos and autograded exercises; not DH-specific); 10 minutes to pandas https://pandas.pydata.org/docs/user_guide/10min.html (the official tour; terse, a reference after Kaggle).
- **Command Line, Git and Regular Expressions.** regular-expressions.info tutorial https://www.regular-expressions.info/tutorial.html (thorough reference after RegexOne; dense, with ads); Markdown Guide is on the Tools page, under Working Environment.
- **R and Statistics.** Hands-On Programming with R https://rstudio-education.github.io/hopr/ (2014, still correct; base R for non-programmers); swirl https://swirlstats.com/ (learn R inside R; last updated 2023); ModernDive https://moderndive.com/v2/ (statistics with the tidyverse; overlaps with Introduction to Modern Statistics); quanteda tutorials https://tutorials.quanteda.io/ (R text analysis; terse, after Text Mining with R); Data Carpentry: R for Social Scientists https://datacarpentry.github.io/r-socialsci/ (workshop notes; R for Data Science reads better alone); Humanities Data in R (2nd ed., 2024) and Text Analysis with R for Students of Literature (2nd ed., 2020) are Springer books, paywalled; via the library only.
- **Text Analysis.** Getting Started with Topic Modeling and MALLET https://programminghistorian.org/en/lessons/topic-modeling-and-mallet (2012, install-heavy; Walsh's Colab chapter does the same more easily); Sentiment Analysis for Exploratory Data Analysis https://programminghistorian.org/en/lessons/sentiment-analysis (2018; Walsh covers it for a literary audience); Constellate notebooks https://github.com/ithaka/constellate-notebooks (archived July 2025; run only in a local Jupyter); BERTopic documentation https://maartengr.github.io/BERTopic/index.html (the modern successor to LDA; written for developers); CS224N https://web.stanford.edu/class/cs224n/ (Stanford's graduate NLP course; 2024 lectures on YouTube; math-heavy).
- **Machine Learning and AI.** Machine Learning Glossary https://developers.google.com/machine-learning/glossary (currently listed; maintained, now with generative-AI terms, but written for engineers; AI for Humanists has a friendlier glossary); AI Fluency: Framework & Foundations https://academy.claude.com/courses/ai-fluency-framework-foundations (a four-hour course on working with chatbots, written with two academics, CC BY-NC-SA; made by Anthropic, so your call); Elements of AI https://www.elementsofai.com/ (Helsinki's AI course, 2018; sound on fundamentals, predates ChatGPT; account for exercises); PAIR Explorables https://pair.withgoogle.com/explorables/ (Google's interactive essays on bias and datasets; "Datasets Have Worldviews" fits a DH class); Practical Deep Learning for Coders https://course.fast.ai/ (fast.ai; excellent, but the 2022 edition, pre-LLM); The Illustrated Transformer https://jalammar.github.io/illustrated-transformer/ (2018; more technical than 3Blue1Brown); Teachable Machine is on the Tools page.
- **Cleaning Data and Making Charts.** Tidy Data https://www.jstatsoft.org/article/view/v059i10 (Wickham's 2014 paper; the Library Carpentry lesson teaches the same more gently); TimelineJS and StoryMap JS guides: the tools are on the Tools page; a rewritten TimelineJS was announced in August 2026, so pick the editor closer to the session.
- **Maps.** Mapping Historical Data in QGIS https://mapping.share.library.harvard.edu/workshops/archival/ (Harvard Library's one worked example for historians); QGIS Training Manual https://docs.qgis.org/latest/en/docs/training_manual/index.html (the full official course; modules 1 to 5 only); Leaflet tutorials https://leafletjs.com/examples.html (JavaScript web maps; for those who want to code their own); The Programming Historian's QGIS lessons date from 2013 (QGIS 2.0) and were never retested; left out.
- **Networks.** From Hermeneutics to Data to Networks https://programminghistorian.org/en/lessons/creating-network-diagrams-from-historical-sources (2015; excellent on turning a source into node and edge data, dated Palladio screens); The Network Turn https://www.cambridge.org/core/elements/network-turn/CC38F2EA9F51A6D1AFCB7E005218BBE5 (open-access short book on why humanists use networks; a reading, not a tutorial).
- **Encoding, Transcribing and Publishing.** A Gentle Introduction to XML https://tei-c.org/release/doc/tei-p5-doc/en/html/SG.html (the TEI Guidelines' own chapter; current, but a reference rather than a tutorial); Automated Text Recognition course https://thodel.github.io/atr/ (Hodel et al., 2026; the most up-to-date treatment, dense); CollectionBuilder walkthroughs https://collectionbuilder.github.io/cb-docs/docs/walkthroughs/ (the project's own; the tool is on the Tools page); Building a static website with Jekyll and GitHub Pages https://programminghistorian.org/en/lessons/building-static-sites-with-jekyll-github-pages (2016; the local install is where students get stuck); Omeka Classic manual https://omeka.org/classic/docs/ and Scalar 2 guide https://scalar.usc.edu/works/guide2/index (only if students pick those tools).
- **Images, Sound and Video.** Audacity support guides https://support.audacityteam.org/ (official beginner guides; the tool is on the Tools page); Creating and Hosting Basic IIIF Images and Manifests https://programminghistorian.org/en/lessons/iiif-images-and-manifests-github (2026; for a student building an image project); PySceneDetect documentation https://www.scenedetect.com/docs/latest/ (shot cuts; the Distant Viewing pages cover the idea more gently); The Programming Historian's Audacity lesson (2016) and Twitter lesson (2019) are stale; left out.
- **Web Archives and Social Media.** Zeeschuimer and 4CAT guides https://4cat.nl/ (the Digital Methods Initiative's social-media tooling; needs a 4CAT server, Princeton has none); Bluesky data science notebooks https://github.com/brianckeegan/bluesky-datascience (in depth; Python and R notebooks on the Bluesky API, re-run weekly).
- **Data Ethics, Rights and Research Practice.** Zotero documentation https://www.zotero.org/support/ and Tropy user guide https://docs.tropy.org/ (official manuals; both tools are on the Tools page, Zotero with the Princeton guide).

### Flags for you

- **Constellate (JSTOR) closed on 1 July 2025.** Its notebooks survive only as an archived repository that runs in a local Jupyter. Any Constellate links in Fall 2024 materials are dead.
- **Posit retired its interactive R Primers in December 2023**; old links open an empty Posit Cloud page. The draft links Andrew Heiss's community revival instead.
- **Renamed or moved:** Hugging Face's NLP Course is now the LLM Course; bertforhumanists.org is aiforhumanists.com; the Datawrapper Academy moved to datawrapper.de/docs; the Walsh textbook's LLM chapter moved to `08-LLMs-and-AI/`; GitHub Skills moved to learn.github.com/skills.
- **TimelineJS:** Knight Lab announced a rewritten editor on 13 August 2026 whose media uploads need an Atmosphere (Bluesky-type) account; the classic Google Sheets version still works. Pick the editor closer to the session.
- **Network Navigator's old domain (networknavigator.org) now redirects to an unrelated company.** The Tools page uses networknavigator.jrladd.com, which works.
- **Distant Viewing Lab runs a free online mini-course on 25–26 February 2027**, no application needed. Worth an announcement.
- **Paywalled, so not listed:** Humanities Data in R (2nd ed., 2024) and Text Analysis with R for Students of Literature (2nd ed., 2020), both Springer; Learn Enough Command Line; R for the Rest of Us; Generative AI for Everyone's graded track.
- **AI Fluency** (academy.claude.com) is a maybe rather than an entry because Anthropic made it, and Anthropic made the assistant that wrote this proposal. Your call.
- **Programming Historian lessons left out as stale:** topic modeling with MALLET (2012), the QGIS 2.0 lessons (2013), Markdown (2015), Audacity (2016), Twitter data (2019), GPT-2 (2022, its library is unmaintained), Preserving Your Research Data (2014).
- **Official docs of tools that are already on the Tools page** (Markdown Guide, Teachable Machine, Zotero, Tropy, Audacity, CollectionBuilder, TimelineJS, StoryMap JS) are maybes, so that the two pages do not list the same thing twice; OpenRefine, Voyant, Flourish, Transkribus and Gephi keep their guides here because the course teaches them.
- Princeton students get Colab through their Google accounts as far as the agents could tell; worth a check before the Python week.

### Checked and left out

Karsdorp's Python Programming for the Humanities (archived 2021, Python 3.4; Humanities Data Analysis is its successor), freeCodeCamp Python (exam-oriented, no notebooks), Beazley's Practical Python (not for beginners), A Byte of Python, the official Python tutorial and Pro Git (references, not tutorials), the Programming Historian's 2012 Python series, Library Carpentry R (alpha), OpenIntro Statistics (superseded by Introduction to Modern Statistics), Statistical Thinking for the 21st Century (psychology, unfinished companions), Text Analysis Pedagogy Institute (ended 2024, materials scattered), the Distant Horizons companion repository, Gensim and BookNLP (documentation, not teaching), Applied Language Technology MOOC (login, for linguists), Dive into Deep Learning (graduate mathematics), OpenAI's and Anthropic's prompting docs (need API keys), Hands-On Large Language Models (paid), Geospatial Data Carpentry (retired), RAWGraphs tutorials (2022), Kepler.gl docs (for data scientists), Geographic Data Science with Python (graduate), Tableau training (not used), Storytelling with Data (mostly paid), Miriam Posner's network tutorials (2014–16; she points to Grandjean), Six Degrees of Francis Bacon (a project, not a tutorial), the Programming Historian's cloud-OCR lessons (paid APIs), eScriptorium (no public server), FromThePage (paid), LEAF-Writer docs (assume XML), the TEI "Teach Yourself TEI" page (dead links), minimal-computing sites (nothing recent), Edinburgh's Gephi tutorial (404), Conifer (closed June 2026), PixPlot (dormant), Manovich's Cultural Analytics (free PDF gone), Collections as Data (ended 2018), Lantern (a portal), vendor guides to scraping Reddit and Bluesky, the fair-use codes of 2012 and 2019, the AoIR ethics guidelines (a reading), SSH Open Marketplace (sprawling), Alan Liu's DH Toychest (2017), UVA's Humanities Programming course (2018), DHSI (no open materials).
