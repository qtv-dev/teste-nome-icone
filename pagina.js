;(function () {
  var c = window.__conjunto || 'a'
  var nome = 'Teste ' + c.toUpperCase()
  document.getElementById('nome').textContent = nome
  document.getElementById('figura').setAttribute('src', c + '-192.png')
  document.body.setAttribute('data-conjunto', c)

  function escolher(novo) {
    window.localStorage.setItem('teste.conjunto', novo)
    window.location.reload()
  }
  document.getElementById('botao-a').addEventListener('click', function () { escolher('a') })
  document.getElementById('botao-b').addEventListener('click', function () { escolher('b') })
  document.getElementById('botao-c').addEventListener('click', function () { escolher('c') })

  var registro = null
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(function (r) { registro = r; mostrar() }, function () { mostrar() })
  }

  document.getElementById('botao-aviso').addEventListener('click', function () {
    var saida = document.getElementById('resultado-aviso')
    if (!('Notification' in window)) { saida.textContent = 'Este navegador não tem avisos.'; return }
    Notification.requestPermission().then(function (permissao) {
      if (permissao !== 'granted') { saida.textContent = 'Permissão: ' + permissao + ' (o aviso não foi mostrado).'; return }
      return navigator.serviceWorker.ready.then(function (r) {
        return r.showNotification('Aviso de teste (' + nome + ')', {
          body: 'Olhe que NOME e que ÍCONE aparecem no alto deste aviso.',
          icon: c + '-192.png',
          tag: 'teste',
        })
      }).then(function () { saida.textContent = 'Aviso mostrado. Puxe a barra de cima do celular para ver.' })
    }).catch(function (e) { saida.textContent = 'Erro: ' + e })
  })

  var instalavel = 'ainda não'
  window.addEventListener('beforeinstallprompt', function () { instalavel = 'sim (o Chrome ofereceu instalar)'; mostrar() })
  window.addEventListener('appinstalled', function () { instalavel = 'acabou de ser instalado'; mostrar() })

  function mostrar() {
    var aberto = window.matchMedia('(display-mode: standalone)').matches ? 'como APP INSTALADO' : 'numa ABA do navegador'
    var versao = (navigator.userAgent.match(/Chrome\/([0-9.]+)/) || [])[1] || 'não é Chrome'
    document.getElementById('estado').textContent = [
      'Conjunto escolhido: ' + nome,
      'Manifesto pedido:   ' + document.getElementById('manifesto').getAttribute('href'),
      'Aberto:             ' + aberto,
      'Chrome ofereceu instalar: ' + instalavel,
      'Service worker:     ' + (registro ? 'registrado' : 'não registrado'),
      'Permissão de aviso: ' + ('Notification' in window ? Notification.permission : 'não existe'),
      'Chrome:             ' + versao,
      'Agora:              ' + new Date().toLocaleString('pt-BR'),
    ].join('\n')
  }
  mostrar()
})()
