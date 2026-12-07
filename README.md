# Dennie Patton’s personal website

## Editing the site

**Add a news item.** Copy an existing `<article class="event">` in notes.html. Give the new entry a unique id and the date the event happened in both its time element and visible label. Put it in chronological order and link the underlying paper, talk, or photograph. The homepage automatically links to the title of the item with the newest date. To update the fallback displayed when JavaScript or the network is unavailable, edit the link with id="latest-news" in index.html.

**Add a publication.** Duplicate a citation inside the appropriate list in publications.html. Change its title, authors, year, journal, DOI link, and data-doi attribute. The homepage’s selected papers are edited independently. A publication you want search engines to see immediately belongs in the static list.

**How ORCID updates work.** On each visit to Publications, assets/publications.js checks the public ORCID works record 0000-0003-2159-1199. New DOI-bearing journal articles and preprints appear in their respective sections in year order. Known DOI records are skipped. The curated bibliography remains accessible offline or when ORCID has no response. New work must first be public on your ORCID record for discovery. Add any works without DOIs and any author or correction notes manually. Adding the DOI to the curated HTML makes it a permanent entry there.

**Update illustrations.** The Tools & software cards use local copies of the repository logos. The research page uses a single image, assets/research_overview.webp. Replace it and update the alt text and intrinsic dimensions in research.html when the diagram changes.

**Update news images.** The Cancer Research graphical abstract, symposium photograph, and Proteus Figure 1 live in assets/cancer-research-abstract.webp, assets/sloan-symposium.webp, and assets/proteus-figure1.webp. The News page links directly to the full-size images. Keep the source and license alongside reused figures. The Proteus illustration is Figure 1 of [Patton et al., bioRxiv, version 2](https://www.biorxiv.org/content/10.64898/2026.02.10.705188v2.full#F1), under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The local display copy was resized and the outer whitespace trimmed.
