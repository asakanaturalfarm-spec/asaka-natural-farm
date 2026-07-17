(function () {
  const cards = document.querySelectorAll('[data-base-products] .home-food-card');
  if (cards.length === 0) return;

  fetch('/api/latest-products')
    .then(function (response) {
      if (!response.ok) throw new Error('API error');
      return response.json();
    })
    .then(function (data) {
      const products = data.products;
      if (!Array.isArray(products) || products.length === 0) return;

      for (var i = 0; i < cards.length && i < products.length; i++) {
        var product = products[i];
        var card = cards[i];
        var img = card.querySelector('.home-food-card-thumb img');
        var title = card.querySelector('.home-food-card-title');

        card.href = product.link;
        if (img) {
          img.src = product.image;
          img.alt = product.title;
        }
        if (title) {
          title.textContent = product.title;
        }
      }
    })
    .catch(function () {
      // 取得失敗時は HTML の固定表示をそのまま残す
    });
})();
