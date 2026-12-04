(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var roots = document.querySelectorAll('.digivantec-quote-root');
    roots.forEach(function (root) {
      var svc = root.getAttribute('data-service') || 'web-ecommerce';
      var isEn = (window.digivantecConfig && window.digivantecConfig.lang === 'en');
      root.innerHTML =
        '<div class="digivantec-wp-quote-card">' +
        '<h3>' + (isEn ? 'Request a Custom Quote' : 'Solicitar cotización personalizada') + '</h3>' +
        '<p>' + (isEn ? 'Preliminary estimate computed securely via WordPress REST API.' : 'Estimación preliminar calculada de forma segura mediante REST API de WordPress.') + '</p>' +
        '<button type="button" class="digivantec-btn-primary" data-calc>' +
        (isEn ? 'Calculate Initial Reference' : 'Calcular referencia inicial') +
        '</button>' +
        '<div class="digivantec-wp-quote-result" style="margin-top:12px;"></div>' +
        '</div>';

      var btn = root.querySelector('[data-calc]');
      var out = root.querySelector('.digivantec-wp-quote-result');
      btn.addEventListener('click', function () {
        if (!window.digivantecConfig) return;
        fetch(window.digivantecConfig.restUrl + 'quote/estimate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-WP-Nonce': window.digivantecConfig.nonce
          },
          body: JSON.stringify({ primaryService: svc, answers: {} })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var est = data.estimate;
            if (!est) return;
            if (est.isCustomQuoteOnly) {
              out.textContent = isEn ? 'Custom Evaluation Required' : 'Evaluación personalizada requerida (A cotizar)';
            } else {
              out.textContent = (isEn ? 'Estimated investment starting at $' : 'Cotización desde $') +
                Number(est.totalWithVatMxn).toLocaleString('en-US') + ' MXN';
            }
          });
      });
    });
  });
})();
