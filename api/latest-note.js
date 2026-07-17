const NOTE_RSS_URL = 'https://note.com/asaka_natural/rss';

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractTag(xml, tag) {
  const cdata = new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`);
  const plain = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`);
  const match = xml.match(cdata) || xml.match(plain);
  return match ? decodeEntities(match[1].trim()) : null;
}

function parseLatestItem(xml) {
  const firstItem = xml.match(/<item>[\s\S]*?<\/item>/);
  if (!firstItem) return null;

  const item = firstItem[0];
  return {
    title: extractTag(item, 'title'),
    link: extractTag(item, 'link'),
    pubDate: extractTag(item, 'pubDate'),
  };
}

function formatDisplayDate(pubDate) {
  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

function toIsoDate(pubDate) {
  const date = new Date(pubDate);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

module.exports = async function handler(request, response) {
  response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');

  try {
    const rssResponse = await fetch(NOTE_RSS_URL, {
      headers: { 'User-Agent': 'asakanatural.jp/latest-note' },
    });

    if (!rssResponse.ok) {
      throw new Error(`RSS fetch failed: ${rssResponse.status}`);
    }

    const xml = await rssResponse.text();
    const item = parseLatestItem(xml);

    if (!item?.title || !item?.link) {
      throw new Error('No RSS item found');
    }

    response.status(200).json({
      title: item.title,
      link: item.link,
      date: formatDisplayDate(item.pubDate),
      datetime: toIsoDate(item.pubDate),
    });
  } catch {
    response.status(502).json({ error: 'Failed to fetch latest note article' });
  }
};
