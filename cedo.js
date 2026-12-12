// Roda antes de a pagina terminar de carregar, como o `preset-cedo.js` do app: le a escolha guardada no aparelho e
// troca o endereco do manifesto e o icone da aba ANTES de o navegador decidir o que instalar.
;(function () {
  try {
    var c = window.localStorage.getItem('teste.conjunto') === 'b' ? 'b' : 'a'
    document.getElementById('manifesto').setAttribute('href', c + '.webmanifest')
    document.getElementById('icone').setAttribute('href', c + '-192.png')
    document.title = c === 'b' ? 'Teste B' : 'Teste A'
    window.__conjunto = c
  } catch {
    window.__conjunto = 'a'
  }
})()
