document.addEventListener('DOMContentLoaded', function () {
  var paragraphes = document.querySelectorAll('.suite-article p');

  paragraphes.forEach(function (p) {
    var texte = p.textContent.trim();

    if (/^le point historique\s*:/i.test(texte)) {
      p.classList.add('guide-histoire');

      if (!texte.startsWith('📜')) {
        p.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">📜 </span>');
      }
    }
  });
});