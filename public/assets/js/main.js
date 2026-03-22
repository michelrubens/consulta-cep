const input = document.getElementById('search-input')
const result = document.getElementById('result')

function showResult(message, type) {
  result.innerHTML = message
  result.className = `result ${type}`
}

async function handleCepSearch() {
  const rawCep = input.value.replace(/\D/g, '')

  if (rawCep.length != 8) {
    showResult(
      'CEP inválido. Use 8 números (Ex: 12345678 ou 12.345-678).',
      'error'
    )
  } else {
    showResult('Consultando CEP...', 'loading')
    const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`)
    if (!response.ok) {
      showResult('Falha no serviço. Tente novamente mais tarde.', 'error')
    } else {
      const data = await response.json()
      if (data.erro) {
        showResult('CEP não encontrado.', 'error')
        return
      } else {
        const message = `<p><strong>CEP:</strong> ${data.cep}</p>
          <p><strong>Logradouro:</strong> ${data.logradouro || '-'}</p>
          <p><strong>Bairro:</strong> ${data.bairro || '-'}</p>
          <p><strong>Cidade:</strong> ${data.localidade || '-'}</p>
          <p><strong>UF:</strong> ${data.uf || '-'}</p>
          <p><strong>Estado:</strong> ${data.estado || '-'}</p>
          <p><strong>Região:</strong> ${data.regiao || '-'}</p>
          <p><strong>IBGE:</strong> ${data.ibge || '-'}</p>
          <p><strong>DDD:</strong> ${data.ddd || '-'}</p>`
        showResult(message, 'success')
      }
    }
  }
}

input.addEventListener('keydown', function (event) {
  if (event.key == 'Enter') handleCepSearch()
})

input.addEventListener('input', function () {
  if (input.value.trim() == '') {
    result.innerHTML = ''
    result.className = 'result'
  }
})
