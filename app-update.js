/* Apps CTV Campo desativados em 03/12/2026. Páginas antigas ainda guardadas no
   aparelho carregam este arquivo: ele remove o app guardado e recarrega,
   mostrando a página "desativado". Não apaga dados (localStorage/IndexedDB). */
(function () {
  var base = new URL('./', location.href).href;
  var tarefas = [];
  if ('serviceWorker' in navigator) {
    tarefas.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
      return Promise.all(rs.filter(function (r) { return r.scope === base; }).map(function (r) { return r.unregister(); }));
    }).catch(function () {}));
  }
  if (window.caches) {
    tarefas.push(caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k.indexOf('ctv-campo-') === 0; }).map(function (k) { return caches.delete(k); }));
    }).catch(function () {}));
  }
  Promise.all(tarefas).then(function () { if (navigator.onLine) location.reload(); });
})();
