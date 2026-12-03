---
title: Tools
order: 2
description: Tools for digitizing, cleaning, encoding, analyzing, mapping, visualizing and publishing, and what Princeton gives you to do it with.
groups:
- title: Digitizing and Collecting Sources
  items:
  - name: Transkribus
    url: "https://www.transkribus.org/"
    note: "A platform for recognizing, transcribing and searching handwritten and printed historical documents."
  - name: eScriptorium
    url: "https://escriptorium.inria.fr/"
    note: "Open-source web application for segmenting, transcribing and training handwriting recognition models; built on Kraken, and the free alternative to Transkribus."
  - name: Kraken
    url: "https://kraken.re/main/index.html"
    note: "Open-source OCR and HTR engine that specializes in non-Latin alphabets, including right-to-left and top-to-bottom scripts; Python-based, run from the command line or through eScriptorium."
  - name: PERO OCR
    url: "https://pero-ocr.fit.vutbr.cz/"
    note: "Free web application from Brno University of Technology for OCR and handwriting recognition of historical documents."
  - name: OCRmyPDF
    url: "https://ocrmypdf.readthedocs.io/"
    note: "Adds a searchable text layer to scanned PDFs with Tesseract, the standard open-source OCR engine; command line only."
  - name: CERberus
    url: "https://github.com/WHaverals/CERberus"
    note: "Great tool for string comparison and error detection in HTR'd or OCR'd text. The tool provides an implementation of Character Error Rate calculation between a reference string and a hypothesis string, with various customization options."
  - name: FromThePage
    url: "https://fromthepage.com/"
    note: "Platform for the collaborative transcription and indexing of manuscripts, letters and diaries, used by many libraries and archives."
  - name: Buzz
    url: "https://buzzcaptions.com/"
    note: "Desktop application that transcribes and translates audio and video offline with OpenAI's Whisper models, so your recordings never leave your computer; [noScribe](https://github.com/kaixxx/noScribe) does the same for interviews, with speaker identification."
  - name: "Wayback Machine: Save Page Now"
    url: "https://web.archive.org/save"
    note: "Captures a web page on request and gives it a permanent, citable Wayback Machine address."
  - name: ArchiveWeb.page
    url: "https://archiveweb.page/"
    note: "Browser extension from Webrecorder that records the pages you browse, scrolling and clicking included, into a web archive file that [ReplayWeb.page](https://replayweb.page/) opens offline."
  - name: Zeeschuimer
    url: "https://github.com/digitalmethodsinitiative/zeeschuimer"
    note: "Firefox extension from the Digital Methods Initiative (Amsterdam) that collects the social-media posts you scroll past (TikTok, Instagram, X, LinkedIn and others) for research; its companion [4CAT](https://4cat.nl/) analyzes them without code, on a server run by your institution."
- title: Cleaning and Structuring Data
  items:
  - name: OpenRefine
    url: "https://openrefine.org/"
    note: "Desktop tool for exploring, cleaning and reconciling messy tabular data, with a record of every step you take."
  - name: DataBasic
    url: "https://databasic.io/en/"
    note: "Four small teaching tools: WTFcsv tells you WTF is going on with your .csv file, WordCounter, SameDiff and ConnectTheDots do the same for texts and networks."
  - name: regex101
    url: "https://regex101.com/"
    note: "Online tester that explains a regular expression piece by piece as you write it."
  - name: Tabula
    url: "https://tabula.technology/"
    note: "Desktop tool for pulling data tables out of text-based PDFs; no longer developed, but it still works."
  - name: pandas
    url: "https://pandas.pydata.org/"
    note: "Python library for loading, cleaning, reshaping and summarizing tables."
- title: Encoding and Annotation
  items:
  - name: Hypothesis
    url: "https://web.hypothes.is/"
    note: "Browser tool for annotating any web page or PDF, privately or in shared groups."
  - name: CATMA
    url: "https://catma.de/"
    note: "Web-based environment from Hamburg for annotating literary texts, alone or as a group, and querying the annotations; exports TEI."
  - name: Recogito
    url: "https://recogito.pelagios.org/"
    note: "A tool for the collaborative annotation of texts and images, which tags places against gazetteers and puts them on a map."
  - name: AVAnnotate
    url: "https://av-annotate.org/"
    note: "Free and open source workflow and application for sharing annotations of audio and video artifacts and making digital exhibits and editions with AV materials."
  - name: TEI Guidelines
    url: "https://tei-c.org/"
    note: "The Text Encoding Initiative's standard for encoding texts in XML, with guidelines and examples (see also TEI by Example under Tutorials)."
  - name: LEAF-Writer
    url: "https://leaf-writer.leaf-vre.org/"
    note: "Browser-based editor for TEI and other XML from the [LEAF](https://www.leaf-vre.org/) virtual research environment; nothing to install."
- title: Text Analysis
  items:
  - name: Voyant Tools
    url: "https://voyant-tools.org/"
    note: "Web-based text analysis environment; its [Spyral](https://voyant-tools.org/spyral/) notebooks let you go beyond the defaults."
  - name: AntConc
    url: "https://www.laurenceanthony.net/software/antconc/"
    note: "Free desktop concordancer for keyword-in-context, collocates and keyness."
  - name: Google Books Ngram Viewer
    url: "https://books.google.com/ngrams/"
    note: "Graph and compare word usage over five centuries of Google Books."
  - name: jsLDA
    url: "https://mimno.infosci.cornell.edu/jsLDA/jslda.html"
    note: "Topic modeling in the browser: upload a corpus and watch the topics form; great for experimenting."
  - name: Orange
    url: "https://orangedatamining.com/"
    note: "Drag-and-drop data mining: you connect widgets for loading, cleaning, modeling and charting on a canvas, without writing code; the Text Mining add-on does preprocessing, topic models and embeddings. For those who want the analysis without the programming."
  - name: MALLET
    url: "https://mimno.github.io/Mallet/"
    note: "Java-based package for topic modeling, document classification and other machine learning on text; the engine behind many DH topic models."
  - name: BERTopic
    url: "https://maartengr.github.io/BERTopic/"
    note: "Python library for topic modeling with language-model embeddings; the usual comparison point once you have run MALLET or jsLDA."
  - name: Stylo
    url: "https://cran.r-project.org/web/packages/stylo/index.html"
    note: "R package for stylometry (authorship attribution, genre and style comparison), with a point-and-click interface."
  - name: Natural Language Toolkit
    url: "https://www.nltk.org/"
    note: "Python library for natural language processing, with a free textbook (listed under Tutorials)."
  - name: spaCy
    url: "https://spacy.io/"
    note: "Python library for fast natural language processing: tokenizing, tagging, parsing, named entities."
  - name: BookNLP
    url: "https://github.com/booknlp/booknlp"
    note: "Python pipeline for novels: finds characters, speakers, quotations and events."
  - name: Gensim
    url: "https://radimrehurek.com/gensim/"
    note: "Python library for topic modeling, document similarity and word embeddings (it includes Word2Vec)."
- title: Networks
  items:
  - name: Gephi
    url: "https://gephi.org/"
    note: "Open-source desktop software for visualizing and analyzing all kinds of graphs and networks."
  - name: Gephi Lite
    url: "https://lite.gephi.org/"
    note: "Gephi in the browser, for exploring and laying out networks without installing anything."
  - name: Network Navigator
    url: "https://networknavigator.jrladd.com/"
    note: "A web-based tool designed to give you a first glimpse of your network data, with both metrics and visualizations."
  - name: Palladio
    url: "https://hdlab.stanford.edu/palladio/"
    note: "Web-based platform from Stanford for networks, maps, galleries and timelines from one spreadsheet; no longer developed, but still working."
  - name: Vistorian
    url: "https://vistorian.github.io/vistorian/"
    note: "Browser-based tool for networks from historical data, including how they change over time."
  - name: NetworkX
    url: "https://networkx.org/"
    note: "Python library for creating, analyzing and drawing networks."
- title: Mapping and Spatial Analysis
  items:
  - name: uMap
    url: "https://umap.openstreetmap.fr/en/"
    note: "Make and embed a map with markers, lines and polygons on OpenStreetMap; no coding, no account needed."
  - name: StoryMap JS
    url: "https://storymap.knightlab.com/"
    note: "Create stories with maps."
  - name: ArcGIS StoryMaps
    url: "https://storymaps.arcgis.com/"
    note: "Esri's story-telling maps; Princeton has a licence, see the Princeton group below."
  - name: Kepler.gl
    url: "https://kepler.gl/"
    note: "Drop in a CSV with coordinates to explore large point and time-based datasets on a map, in the browser."
  - name: Allmaps
    url: "https://allmaps.org/"
    note: "Georeference historical maps from library IIIF collections, in the browser, and lay them over a modern map."
  - name: Map Warper
    url: "https://mapwarper.net/"
    note: "Upload a scanned map, match it to points on a modern map, and export the georeferenced result."
  - name: QGIS
    url: "https://qgis.org/"
    note: "A free and open-source desktop GIS for making and analyzing maps."
  - name: GeoJSON.io
    url: "https://geojson.io/"
    note: "Draw, inspect and share GeoJSON in the browser."
  - name: OpenStreetMap
    url: "https://www.openstreetmap.org/"
    note: "A free, editable map of the world, and the base layer behind most of the tools above."
  - name: Pleiades
    url: "https://pleiades.stoa.org/"
    note: "A community-built gazetteer of ancient places, with coordinates and sources."
  - name: GeoPandas
    url: "https://geopandas.org/en/stable/"
    note: "Python library for working with geospatial data: pandas for maps."
  - name: Leaflet
    url: "https://leafletjs.com/"
    note: "The JavaScript library behind most interactive web maps, uMap included; for those who want to write the map themselves."
- title: Images, Sound and Video
  items:
  - name: Fiji
    url: "https://fiji.sc/"
    note: "ImageJ with its plugins bundled: the scientific image-processing program, for measuring and comparing scans."
  - name: Collection Space Navigator
    url: "https://collection-space-navigator.github.io/"
    note: "A browser-based visualization tool to explore, research, and curate large collections of visual digital artifacts that are associated with multidimensional data, such as vector embeddings or tables of metadata."
  - name: PixPlot
    url: "https://github.com/pleonard212/pix-plot"
    note: "Yale DHLab tool that arranges thousands of images in a browser view by visual similarity; on maintenance only, and the install takes patience."
  - name: Distant Viewing Toolkit
    url: "https://distantviewing.org/"
    note: "Python toolkit and lab (Arnold and Tilton) for the computational analysis of film, television and photographs."
  - name: Mirador
    url: "https://projectmirador.org/"
    note: "Open-source viewer for comparing and annotating [IIIF](https://iiif.io/) images from different libraries side by side."
  - name: VGG Image Annotator
    url: "https://www.robots.ox.ac.uk/~vgg/software/via/"
    note: "Oxford's VIA: a single HTML file that runs in the browser for drawing and labelling regions in images, audio and video; no install, no account."
  - name: Juxtapose JS
    url: "https://juxtapose.knightlab.com/"
    note: "Makes an embeddable slider that compares two images of the same scene or object: before and after, scan and restoration."
  - name: Forensically
    url: "https://29a.ch/photo-forensics/"
    note: "Free browser tools for image forensics: clone detection, error-level analysis, metadata."
  - name: Audacity
    url: "https://www.audacityteam.org/"
    note: "Free, open-source program for recording, editing and inspecting audio."
  - name: Sonic Visualiser
    url: "https://www.sonicvisualiser.org/"
    note: "Desktop program for looking at, analyzing and annotating audio recordings, built for musicologists and archivists."
  - name: Praat
    url: "https://www.fon.hum.uva.nl/praat/"
    note: "The phonetician's program for analyzing, annotating and manipulating speech recordings: pitch, formants, spectrograms."
  - name: PySceneDetect
    url: "https://www.scenedetect.com/"
    note: "Python tool and command-line program that finds the cuts in a video and splits it into shots, the first step of a film analysis."
- title: Charts and Timelines
  items:
  - name: Flourish
    url: "https://flourish.studio/"
    note: "Browser-based tool for interactive charts, maps and network graphs from a spreadsheet, no coding; the free plan publishes publicly."
  - name: Datawrapper
    url: "https://www.datawrapper.de/"
    note: "Create charts, maps, and tables."
  - name: RAWGraphs
    url: "https://rawgraphs.io/"
    note: "Open-source data visualization framework, turning spreadsheets into beautiful graphics."
  - name: Tableau Public
    url: "https://public.tableau.com/app"
    note: "Create interactive data visualizations."
  - name: TimelineJS
    url: "https://timeline.knightlab.com/"
    note: "Interactive timelines from a Google spreadsheet; the default timeline tool."
  - name: Matplotlib
    url: "https://matplotlib.org/"
    note: "The standard Python library for static charts and figures."
- title: Machine Learning and Language Models
  items:
  - name: Teachable Machine
    url: "https://teachablemachine.withgoogle.com/"
    note: "Train a simple image, sound or pose classifier in the browser in a few minutes, and see what machine learning is before you read about it."
  - name: Hugging Face
    url: "https://huggingface.co/"
    note: "Hub for open machine-learning models and datasets, with browser demos (Spaces) you can try without installing anything, and the Transformers library."
  - name: Ollama
    url: "https://ollama.com/"
    note: "Free program for downloading and running open language models on your own computer, so your texts stay local."
  - name: Sentence Transformers
    url: "https://www.sbert.net/"
    note: "Python library for turning sentences into embeddings, for similarity and semantic search."
  - name: scikit-learn
    url: "https://scikit-learn.org/stable/"
    note: "Python library for classification, clustering and other standard machine-learning methods."
- title: Publishing and Exhibits
  items:
  - name: Omeka
    url: "https://omeka.org/"
    note: "Free, open-source web publishing for library, museum and archival collections and exhibitions: Omeka Classic for a single exhibit site, Omeka S for linked data and several sites (its Mapping module replaces Neatline), and the hosted [omeka.net](https://www.omeka.net/) with a free plan."
  - name: CollectionBuilder
    url: "https://collectionbuilder.github.io/"
    note: "Templates for digital collection and exhibit websites built from a spreadsheet of metadata, hosted free on GitHub Pages."
  - name: Scalar
    url: "https://scalar.me/anvc/scalar/"
    note: "Free platform for born-digital, media-rich essays and books with non-linear paths and annotations."
  - name: Manifold
    url: "https://manifoldapp.org/"
    note: "Open-source platform for publishing annotated editions and open textbooks on the web, with resources and reader annotation."
  - name: Mukurtu
    url: "https://mukurtu.org/"
    note: "Open-source platform built with Indigenous communities to share digital heritage under culturally specific access rules."
  - name: WordPress
    url: "https://wordpress.org/"
    note: "A free and open-source content management system; wordpress.com is one company that hosts it."
  - name: Jekyll
    url: "https://jekyllrb.com/"
    note: "A simple, blog-aware, static site generator."
  - name: Astro
    url: "https://astro.build/"
    note: "Static site generator; this course website is built with it."
  - name: GitHub Pages
    url: "https://pages.github.com/"
    note: "Free hosting for a static website straight from a GitHub repository."
  - name: Twine
    url: "https://twinery.org/"
    note: "Open-source tool for writing interactive, non-linear stories that publish as a single web page."
- title: Managing and Citing Research
  items:
  - name: Zotero
    url: "https://www.zotero.org/"
    note: "Great reference manager, free and open source; the library's [Using Zotero at Princeton](https://libguides.princeton.edu/zotero) guide explains the setup and the free unlimited storage for Princeton users."
  - name: Tropy
    url: "https://tropy.org/"
    note: "A tool for managing and organizing research photos."
  - name: Zenodo
    url: "https://zenodo.org/"
    note: "Free CERN-run repository for depositing data, code and papers with a citable DOI."
  - name: Creative Commons licence chooser
    url: "https://creativecommons.org/chooser/"
    note: "Walks you through picking a Creative Commons licence for your own work."
- title: Working Environment
  items:
  - name: Google Colab
    url: "https://colab.research.google.com/"
    note: "Hosted Python notebooks that run in the browser; nothing to install."
  - name: Jupyter
    url: "https://jupyter.org/"
    note: "Notebooks that mix code, results and prose, for working on your own machine; JupyterLab is the usual interface."
  - name: Visual Studio Code
    url: "https://code.visualstudio.com/"
    note: "Free code editor that also handles Markdown, notebooks and Git."
  - name: Git
    url: "https://git-scm.com/"
    note: "Version-control system that records every change to a set of files; the [Software Carpentry lesson](https://swcarpentry.github.io/git-novice/) is the way in."
  - name: GitHub Desktop
    url: "https://github.com/apps/desktop"
    note: "Point-and-click application for using Git and GitHub."
  - name: Markdown Guide
    url: "https://www.markdownguide.org/"
    note: "Reference and cheat sheet for Markdown, the plain-text format used throughout this course."
  - name: Pandoc
    url: "https://pandoc.org/"
    note: "Converts documents between formats such as Markdown, Word, HTML and PDF."
  - name: Zettlr
    url: "https://zettlr.com/"
    note: "Markdown editor for academic writing, with citations from Zotero and export through Pandoc."
  - name: HackMD
    url: "https://hackmd.io/"
    note: "Shared online Markdown editor for notes written together in real time."
- title: Software and support at Princeton University 🐯
  items:
  - name: Princeton Software Center
    url: "https://oit.princeton.edu/services/software-licenses"
    note: "Free downloads for students, including Microsoft 365, Adobe Creative Cloud and ArcGIS; open the student guide and sign in with your netID."
  - name: Princeton Virtual Desktops
    url: "https://kb.princeton.edu/KB0012822"
    note: "Campus lab software (RStudio, Stata, Zotero, Inkscape, LaTeX, Office) in your web browser, with your netID."
  - name: AI tools at Princeton
    url: "https://oit.princeton.edu/services/ai-guidance-tools"
    note: "Which AI tools the University licenses for students and what data you may put into them."
  - name: Research Computing workshops
    url: "https://researchcomputing.princeton.edu/learn"
    note: "Workshops each semester, and recorded materials, on Python, the Linux command line and version control."
  - name: Digital Scholarship Services (Library)
    url: "https://library.princeton.edu/services/digital-scholarship"
    note: "Consultations and the Digital Scholarship Foundations workshops on text analysis, mapping, research websites and machine learning."
  - name: Data and Statistical Services (Library)
    url: "https://library.princeton.edu/services/data-and-statistical-services"
    note: "Help finding data and working with it in R or Stata; walk-in hours on weekday afternoons in Firestone, or book an appointment."
  - name: Maps and Geospatial Information Center (Library)
    url: "https://library.princeton.edu/services/maps-geospatial-information-center"
    note: "GIS workstations, scanned maps, geospatial data and appointments with the GIS librarian."
  - name: Makerspace (Library)
    url: "https://library.princeton.edu/services/makerspace"
    note: "Borrow equipment, reserve the video room or the Booklab, and sign up for tool trainings."
  - name: Text Mining Resources (Library)
    url: "https://libguides.princeton.edu/textmining"
    note: "Which library databases allow text and data mining, and how to request the data the right way."
  - name: Center for Digital Humanities
    url: "https://cdh.princeton.edu/consult/"
    note: "Request a consultation on a digital humanities project."
---

This page provides a curated list of tools that can be used for Digital Humanities projects. Whether you're interested in text analysis, data visualization, mapping, or any other area, the following resources can be incredibly useful.

The groups follow the life of a project, from digitizing sources to publishing results. Within each group, point-and-click tools come first and code libraries last; a note says so when a tool needs Python or R. Everything is free, or free for students, unless the note says otherwise.

Remember to explore each tool and dataset to see how they can best fit into your project or research!
