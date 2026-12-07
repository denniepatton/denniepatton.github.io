# Dennie Patton’s personal website

The GitHub Pages ZIP contains six editable HTML pages, the site styles, photos, figures, and a public academic CV. Extract the ZIP first, then open index.html in Firefox, Safari, or Chrome to review your copy. Upload the extracted contents to GitHub. There is no build step.

## Publish with GitHub Pages

The export assumes your GitHub username is `denniepatton` and your permanent address will be `https://denniepatton.com`. Register the domain in your own account when you are ready. GitHub hosts the site, and the registrar manages the name and DNS. You can test the site on GitHub’s default address before connecting the domain.

### 1. Put the files in your GitHub account

Create an empty repository named `denniepatton.github.io` in the `denniepatton` account. If that repository already exists, clone it and review the existing site before merging these files. A public repository works on GitHub Free. A private repository also supports Pages on GitHub Pro. Visitors can view the published site in either setup.

For a new, empty repository, extract the ZIP, open Terminal in the folder containing index.html, and run these commands with your usual authenticated Git setup.

```bash
git init -b main
git add .
git commit -m "Add personal website"
git remote add origin https://github.com/denniepatton/denniepatton.github.io.git
git push -u origin main
```

If you prefer the web interface, create the repository with a README, then choose **Add file → Upload files**. Drag the extracted HTML files, assets folder, sitemap.xml, robots.txt, and this README to the root of the repository. Commit to main. If the file picker hides .nojekyll, use **Add file → Create new file**, name it `.nojekyll`, and commit the empty file. The correct repository layout puts index.html beside assets/.

### 2. Enable Pages

Open the repository’s **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, then **main** and **/ (root)**, and save. After GitHub reports a successful deployment, open the default site at `https://denniepatton.github.io/`.

[GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)

### 3. Connect denniepatton.com

1. In your personal GitHub account settings, open **Pages → Add a domain**, enter denniepatton.com, and follow GitHub’s prompts to verify ownership. Add the TXT record GitHub provides at your registrar, then click **Verify** in GitHub. Retain the verification record.
2. In the website repository’s **Settings → Pages → Custom domain**, enter `denniepatton.com` and save. When publishing from a branch, GitHub writes a CNAME file. Pull this commit before your next local edit.
3. At the registrar, create the DNS records below. Replace any parking records that conflict at these hostnames. The `@` host means the domain itself. Some providers use an empty host field for the same purpose. Each A address is a separate record.

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | denniepatton.github.io |

4. Wait for GitHub’s DNS check and certificate provisioning, then enable **Enforce HTTPS**. Open the apex and www versions of the address in a signed-out window. Check that both reach the same HTTPS homepage, the CV downloads, and Get in touch opens an email addressed to rpatton@fredhutch.org.
5. The supplied canonical URLs, social previews, robots.txt, and sitemap.xml already point to denniepatton.com. If you choose a different permanent domain, replace `https://denniepatton.com` in the six HTML files, robots.txt, and sitemap.xml and update the Pages custom-domain setting. The www DNS record continues to point to your GitHub account’s github.io address.

[Verify domain ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [GitHub DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Enforce HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

### 4. Make the site findable

Add the permanent URL to LinkedIn, your GitHub and Google Scholar profiles, your lab bio, and your CVs. Verify the domain in Google Search Console and submit `https://denniepatton.com/sitemap.xml`. The site’s metadata connects Robert D. Patton and Dennie Patton with your ORCID and institutional profile.

[Submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#addsitemap)

## Edit the site

On GitHub, open a file, click the pencil, edit, preview the diff, and choose **Commit changes**. A commit to main republishes the site. Locally, pull the latest changes before editing. To preview the site over HTTP from its folder, run `python3 -m http.server 8000` and open `http://localhost:8000/`.

| To change | Edit |
| --- | --- |
| Introduction, brief bio, tool cards, selected papers, or contact invitation | index.html |
| Research headline, diagram alt text, and two-paragraph overview | research.html |
| Complete publication list and author notes | publications.html |
| Professional news, event dates, and paper or talk images | notes.html |
| Scientific biography, Obliteride and lunar photography captions | about.html |
| Short CV, grants, talks, and download button | cv.html |
| Full public CV | Replace assets/Robert-D-Patton-CV.pdf |
| Photographs | Replace the corresponding file in assets/ (dennie-patton.webp, moon-film.webp, sloan-symposium.webp, or obliteride.webp). Update alt text and dimensions in the corresponding HTML when needed. Replace assets/portrait-share.jpg when changing the headshot to update link previews. |
| Palette, Helvetica stack, typography, spacing, and photo shape | assets/style.css. The first two rule sets contain the light and dark colours. The .hero-photo rule controls the portrait. |
| DNA and leaf logo | assets/icon.png supplies both the header mark and the favicon. Use a square, transparent PNG. The dark-theme rule in style.css lightens the header mark. |
| Header/footer navigation or contact address | Search all six HTML pages for the old label or URL. Update both link text and href as needed. |

**Add a news item.** Copy an existing `<article class="event">` in notes.html. Give the new entry a unique id and the date the event happened in both its time element and visible label. Put it in chronological order and link the underlying paper, talk, or photograph. The homepage automatically links to the title of the item with the newest date. To update the fallback displayed when JavaScript or the network is unavailable, edit the link with id="latest-news" in index.html.

**Add a publication.** Duplicate a citation inside the appropriate list in publications.html. Change its title, authors, year, journal, DOI link, and data-doi attribute. The homepage’s selected papers are edited independently. A publication you want search engines to see immediately belongs in the static list.

**How ORCID updates work.** On each visit to Publications, assets/publications.js checks the public ORCID works record 0000-0003-2159-1199. New DOI-bearing journal articles and preprints appear in their respective sections in year order. Known DOI records are skipped. The curated bibliography remains accessible offline or when ORCID has no response. New work must first be public on your ORCID record for discovery. Add any works without DOIs and any author or correction notes manually. Adding the DOI to the curated HTML makes it a permanent entry there.

**Update illustrations.** The Tools & software cards use local copies of the repository logos. The research page uses a single image, assets/research_overview.webp. Replace it and update the alt text and intrinsic dimensions in research.html when the diagram changes.

**Update news images.** The Cancer Research graphical abstract, symposium photograph, and Proteus Figure 1 live in assets/cancer-research-abstract.webp, assets/sloan-symposium.webp, and assets/proteus-figure1.webp. The News page links directly to the full-size images. Keep the source and license alongside reused figures. The Proteus illustration is Figure 1 of [Patton et al., bioRxiv, version 2](https://www.biorxiv.org/content/10.64898/2026.02.10.705188v2.full#F1), under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The local display copy was resized and the outer whitespace trimmed.
