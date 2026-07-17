(function () {
  const NOTE_PROFILE_URL = 'https://note.com/asaka_natural';

  const aside = document.querySelector('[data-note-feed]');
  if (!aside) return;

  const link = aside.querySelector('.hero-news-link');
  const dateEl = aside.querySelector('.hero-news-date');
  const titleEl = aside.querySelector('.hero-news-title');

  function showFallback() {
    link.href = NOTE_PROFILE_URL;
    dateEl.removeAttribute('datetime');
    dateEl.hidden = true;
    aside.querySelector('.hero-news-divider').hidden = true;
    titleEl.textContent = '最新の記事をnoteで見る';
    aside.hidden = false;
  }

  fetch('/api/latest-note')
    .then(function (response) {
      if (!response.ok) throw new Error('API error');
      return response.json();
    })
    .then(function (data) {
      link.href = data.link;
      dateEl.dateTime = data.datetime;
      dateEl.textContent = data.date;
      dateEl.hidden = false;
      aside.querySelector('.hero-news-divider').hidden = false;
      titleEl.textContent = data.title;
      aside.hidden = false;
    })
    .catch(function () {
      showFallback();
    });
})();
