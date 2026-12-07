// News is edited in notes.html. Keep the initial link usable for offline previews.
(async () => {
  const link = document.getElementById('latest-news');
  if (!link || location.protocol === 'file:') return;
  try {
    const response = await fetch('notes.html');
    if (!response.ok) return;
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    let latestDate = '';
    for (const item of page.querySelectorAll('.news-feed article[id]')) {
      const date = item.querySelector('time[datetime]')?.dateTime;
      const title = item.querySelector('h2')?.textContent.trim();
      if (!date || !title || date <= latestDate) continue;
      latestDate = date;
      link.textContent = title;
      link.href = 'notes.html#' + encodeURIComponent(item.id);
    }
  } catch {
    // The headline embedded in index.html remains available.
  }
})();
