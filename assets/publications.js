// The papers in publications.html are always visible. This supplements them with
// public journal articles and preprints the author adds to his own ORCID record.
(() => {
  const orcid = '0000-0003-2159-1199';
  const endpoint = 'https://pub.orcid.org/v3.0/' + orcid + '/works';
  const works = document.querySelectorAll('#articles [data-doi], #preprints [data-doi]');
  const normalize = value => (value || '').trim().toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
  const known = new Set([...works].flatMap(row => [row.dataset.doi, row.dataset.alias].filter(Boolean).map(normalize)));
  // This meeting abstract can be classified as a journal article by DOI registries.
  known.add('10.1158/1538-7445.am2026-lb006');
  function dois(ids) {
    return (ids?.['external-id'] || []).filter(item =>
      item['external-id-type']?.toLowerCase() === 'doi' &&
      (!item['external-id-relationship'] || ['self', 'version-of'].includes(item['external-id-relationship']))
    ).map(item => normalize(item['external-id-value'])).filter(id => /^10\.\d{4,9}\/[^\s]+$/.test(id));
  }
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function insertRecord(record) {
    const list = document.querySelector(record.type === 'preprint' ? '#preprints ul' : '#articles ul');
    const row = element('li'), meta = element('div', '', 'pub-meta');
    meta.append(element('span', record.year || 'Undated', 'mono'), element('span', record.venue));
    const heading = element('h3'), link = element('a', record.title);
    link.href = 'https://doi.org/' + record.doi;
    heading.append(link);
    row.append(meta, heading);
    row.dataset.doi = record.doi;
    const next = [...list.children].find(item =>
      (Number(item.querySelector('.mono')?.textContent) || 0) <= (Number(record.year) || 0));
    list.insertBefore(row, next || null);
  }
  async function update() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(endpoint, {headers: {Accept: 'application/json'}, credentials: 'omit', signal: controller.signal});
      if (!response.ok) return;
      const {group} = await response.json();
      const records = [];
      for (const entry of group || []) {
        const summaries = entry['work-summary'] || [];
        const summary = summaries.find(s => s.type === 'journal-article') || summaries.find(s => s.type === 'preprint');
        if (!summary) continue;
        const ids = dois(summary['external-ids']);
        const doi = ids[0], title = summary.title?.title?.value;
        if (!doi || !title) continue;
        const knownGroup = [...ids, ...dois(entry['external-ids'])].some(id => known.has(id));
        // A journal DOI newly linked to a known preprint deserves its own entry.
        const publishedUpdate = summary.type === 'journal-article' && !known.has(doi) &&
          [...works].some(row => row.closest('#preprints') && dois(entry['external-ids']).includes(normalize(row.dataset.doi)));
        if (knownGroup && !publishedUpdate) continue;
        known.add(doi);
        records.push({doi, title, type: summary.type, year: summary['publication-date']?.year?.value,
          venue: summary['journal-title']?.value || (summary.type === 'preprint' ? 'Preprint' : 'Journal article')});
      }
      for (const record of records) insertRecord(record);
    } catch {
      // The complete curated list still works offline or if ORCID is unavailable.
    } finally { clearTimeout(timeout); }
  }
  update();
})();
