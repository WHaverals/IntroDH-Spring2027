---
week: 8
title: Patterns and authors
sessions:
  - date: 2027-03-23
    type: discussion
    title: Topic modeling
    readings:
      - cite: 'Blei, David M. "Topic Modeling and Digital Humanities." *Journal of Digital Humanities* 2, no. 1 (2012).'
        url: https://journalofdigitalhumanities.org/2-1/topic-modeling-and-digital-humanities-by-david-m-blei/
      - cite: 'Froehlich, Heather. "Moby Dick Is About Whales, or Why Should We Count Words?" Blog post, September 27, 2019.'
        url: https://hfroehli.ch/2019/09/27/moby-dick-is-about-whales-or-why-should-we-count-words/
      - cite: 'Nelson, Robert K. *Mining the Dispatch*. Digital Scholarship Lab, University of Richmond.'
        url: https://dsl.richmond.edu/dispatch/
    prep:
      - 'Read Blei on Perusall and look for one thing: one of the model''s assumptions about how texts are made, and whether it holds for texts you know. Post one comment where you find it, and one reply to a classmate.'
      - 'Spend ten minutes in *Mining the Dispatch*: pick one topic, look at its graph over the war years, and read two of the articles behind it.'
      - 'For Thursday, install R and the stylo package, following the installation pages of the [Stylo how-to](https://github.com/computationalstylistics/stylo_howto/blob/master/stylo_howto.pdf) (on a Mac you also need XQuartz). Check that `stylo()` opens its window; if it does not, write to me before Wednesday night.'
      - 'Your ticket, from Blei or Froehlich.'
    notes:
      - 'Audit 3: the next pair brings Princeton ChatGPT''s summary of Blei, printed, with three places marked where it flattens, skips or invents something.'
      - 'I run a topic model live in class; there is nothing to install for Tuesday.'
    due: 'Perusall comment and reply by Mon Mar 22, 11:59 pm; your ticket in class'
  - date: 2027-03-25
    type: lab
    title: Who wrote this? Stylometry with Stylo
    readings:
      - cite: 'Juola, Patrick. "Rowling and ''Galbraith'': An Authorial Analysis." *Language Log*, July 16, 2013.'
        url: https://languagelog.ldc.upenn.edu/nll/?p=5315
      - cite: 'Holmes, David I., and Judit Kardos. "Who Was the Author? An Introduction to Stylometry." *Chance* 16, no. 2 (2003): 5–8.'
      - cite: 'Dederer, Claire. "The Fan." In *Monsters: A Fan''s Dilemma*. New York: Alfred A. Knopf, 2023.'
        optional: true
      - cite: 'Eder, Maciej, Jan Rybicki, and Mike Kestemont. "Stylometry with R: A Package for Computational Text Analysis." *The R Journal* 8, no. 1 (2016): 107–21.'
        url: https://journal.r-project.org/articles/RJ-2016-007/
        optional: true
    prep:
      - 'Read Juola for what he actually measured: four kinds of evidence, not one.'
      - 'Read Holmes and Kardos on Perusall and look for one thing: the kind of evidence stylometry trusts, and why it is not what a reader notices. Post one comment where you find it, and one reply to a classmate.'
      - 'Bring your laptop with R and stylo working, and your ticket, from Juola or Holmes and Kardos.'
    notes:
      - 'Thirty minutes of discussion, ten of them on whether and how to study Rowling''s work; then fifty minutes of Stylo on one case, replicating Juola. The corpus comes with the lab and stays in it; last Thursday was about why.'
      - 'Tool task 4: one Stylo plot of the case, with two sentences on what it would take for you to trust it.'
    due: 'Perusall comment and reply by Wed Mar 24, 11:59 pm; your ticket in class; tool task 4 on Canvas by Sun Mar 28, 11:59 pm'
---

Patterns and authors: two ways a computer reads for what no reader sees. On Tuesday, topic models, which find words that travel together; on Thursday, stylometry, which finds an author in the words nobody notices.

A note on Thursday's case. The lab replicates Patrick Juola's analysis of *The Cuckoo's Calling*, which J. K. Rowling published as Robert Galbraith. Rowling's public statements about transgender people have made her a figure of controversy, and studying her style is not an endorsement of her views. Whether and how to study her work is a question we take up in class; Dederer's chapter is there if you want to think it through first.
