// Roda antes de a pagina terminar de carregar, como o `preset-cedo.js` do app: le a escolha guardada no aparelho e
// troca o endereco do manifesto e o icone da aba ANTES de o navegador decidir o que instalar.
;(function () {
  try {
    var g = window.localStorage.getItem('teste.conjunto')
    var c = g === 'b' || g === 'c' ? g : 'a'
    document.getElementById('manifesto').setAttribute('href', c === 'c' ? 'https://cdn.jsdelivr.net/gh/qtv-dev/teste-nome-icone@6f6458e4901d0bd562393be6f5ed846a7d5f538e/c.webmanifest' : c + '.webmanifest')
    document.getElementById('icone').setAttribute('href', c + '-192.png')
    document.title = 'Teste ' + c.toUpperCase()
    window.__conjunto = c
  } catch {
    window.__conjunto = 'a'
  }
})()
