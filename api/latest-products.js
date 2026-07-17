const BASE_SHOP_URL = 'https://asakanatural.base.shop/';
const PRODUCT_LIMIT = 4;

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function parseProducts(html) {
  const items = [];
  const anchorPattern =
    /<a class="items-grid_anchor[^"]*"[^>]*href="(https:\/\/asakanatural\.base\.shop\/items\/\d+)">([\s\S]*?)<\/a>/g;

  let match;
  while ((match = anchorPattern.exec(html)) !== null && items.length < PRODUCT_LIMIT) {
    const link = match[1];
    const inner = match[2];

    const titleMatch = inner.match(/items-grid_itemTitleText[^>]*>([^<]+)</);
    const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : null;

    const imageMatch =
      inner.match(/data-src1280="([^"]+)"/) ||
      inner.match(/items-grid_image[^>]*\ssrc="([^"]+)"/);
    const image = imageMatch ? decodeEntities(imageMatch[1]) : null;

    if (title && link && image) {
      items.push({ title, link, image });
    }
  }

  return items;
}

module.exports = async function handler(request, response) {
  response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');

  try {
    const shopResponse = await fetch(BASE_SHOP_URL, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; asakanatural.jp/latest-products)',
      },
    });

    if (!shopResponse.ok) {
      throw new Error(`BASE fetch failed: ${shopResponse.status}`);
    }

    const html = await shopResponse.text();
    const products = parseProducts(html);

    if (products.length === 0) {
      throw new Error('No products found');
    }

    response.status(200).json({ products });
  } catch {
    response.status(502).json({ error: 'Failed to fetch latest BASE products' });
  }
};
