---
week: 11
title: The machine reads
sessions:
  - date: 2027-04-13
    type: lab
    title: How a prompt becomes an answer
    readings:
      - cite: 'Lee, Timothy B., and Sean Trott. "Large Language Models, Explained with a Minimum of Math and Jargon." *Understanding AI*, July 27, 2023.'
        url: https://www.understandingai.org/p/large-language-models-explained-with
      - cite: 'Klein, Lauren, Meredith Martin, André Brock, Maria Antoniak, Melanie Walsh, Jessica Marie Johnson, Lauren Tilton, and David Mimno. "Provocations from the Humanities for Generative AI Research." arXiv:2502.19190, version 2, January 2026.'
        url: https://arxiv.org/abs/2502.19190
      - cite: 'Bender, Emily M., Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?" In *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency (FAccT ''21)*, 610–23. New York: ACM, 2021.'
        url: https://doi.org/10.1145/3442188.3445922
        optional: true
      - cite: 'Karpathy, Andrej. "Deep Dive into LLMs like ChatGPT." Video lecture, 2025.'
        url: https://www.youtube.com/watch?v=7xTGNNLPyMI
        optional: true
    prep:
      - 'Read Lee and Trott first, for how a model works: word vectors, then the transformer, then training. The lab walks the same path with tools.'
      - 'Read Klein, Martin, Brock et al. on Perusall and look for one thing: the one of their eight provocations that our audits this term have shown best. Post one comment that names the provocation and the audit, and one reply to a classmate.'
      - 'Bring your laptop, and check that you can open [Google Colab](https://colab.research.google.com/).'
    notes:
      - 'Audit 4 opens the hour, with a difference: the pair runs Klein et al. through Princeton ChatGPT twice, with the plain prompt and with a careful one, and marks both summaries.'
      - 'Then, from the outside in: a short poem tokenized by hand, then in [Tiktokenizer](https://tiktokenizer.vercel.app/); a small GPT-2 choosing its next word in [Transformer Explainer](https://poloclub.github.io/transformer-explainer/); and the same in a Colab notebook with a small open model, on sentences from our audit archive: why did the model say that about this article?'
      - 'Tool task 7: the notebook run to the end, with one cell of your own. It is finished in class.'
      - 'Wednesday, outside class: the comparison. One question, about an object from the shelf that no group chose: who made this, when, and why does it survive? Team A answers it with Princeton ChatGPT alone (deep research or agent mode, at one laptop, screen recorded); Team B in the library without AI (the object in the reading room, the catalog, the databases, a librarian); Team C keeps the record, one recorder with each team, the rest designing Thursday''s debrief. Each team takes ninety minutes of its own choosing between 9:00 and 4:45. Both teams start from the same packet: the object''s finding-aid entry and three photographs. The teams are on Canvas by Fri Apr 9.'
    due: 'Perusall comment and reply by Mon Apr 12, 11:59 pm; tool task 7 on Canvas by Tue Apr 13, 11:59 pm'
  - date: 2027-04-15
    type: discussion
    title: 'Agent versus library: the debrief'
    readings:
      - cite: 'Jaźwińska, Klaudia, and Aisvarya Chandrasekar. "AI Search Has a Citation Problem." *Columbia Journalism Review*, Tow Center for Digital Journalism, March 6, 2025.'
        url: https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php
      - cite: 'Chiang, Ted. "ChatGPT Is a Blurry JPEG of the Web." *The New Yorker*, February 9, 2023.'
        url: https://www.newyorker.com/tech/annals-of-technology/chatgpt-is-a-blurry-jpeg-of-the-web
        optional: true
    prep:
      - 'Each team hands in one page: its answer, its sources, and a confidence mark on each claim, with the reason for the mark.'
      - 'Read Jaźwińska and Chandrasekar with Wednesday in mind: when were the tools most confident, and when were they right?'
      - 'Your ticket, from Jaźwińska and Chandrasekar.'
    notes:
      - 'Team C runs the debrief: what each team found, what each missed, where each was sure and why, what each cost in time, and what the two accounts together do to the question. Then the class writes the one-paragraph answer it would now stand behind.'
    due: 'Your team''s one page on Canvas by Wed Apr 14, 11:59 pm; your ticket in class'
---

The machine reads. On Tuesday we take a language model apart from the outside in: how a prompt is cut into pieces, how the next word is chosen, and why a model said what it said about the articles we audited this term. On Wednesday three teams put one question about one object to a machine and to a library. On Thursday we compare what each found, what each missed, and where each was sure.
