const boxes = document.querySelectorAll('.filters input');

function filterNews() {
  const chosen = [...boxes].filter(b => b.checked).map(b => b.value);

  document.querySelectorAll('article').forEach(news => {
    news.hidden = chosen.length > 0 && !chosen.includes(news.dataset.type);
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') filterNews();
});

boxes.forEach(box => box.addEventListener('change', filterNews));