# Consulta CEP

Uma aplicação web simples para consulta de Código de Endereçamento Postal (CEP) brasileiro, consumindo a API gratuita do ViaCEP.

## Funcionalidades

- **Consulta de Endereço:** Busca informações completas a partir de um CEP informado.
- **Validação:** Verifica se o CEP inserido possui o formato correto (8 dígitos).
- **Feedback de Status:** Exibe mensagens de "Consultando...", erros de conexão ou CEP inválido.
- **Exibição de Dados:** Mostra Logradouro, Bairro, Cidade, UF, Estado, Região, IBGE e DDD.

## Tecnologias Utilizadas

- **Node.js** & **Express**: Para o servidor backend que entrega os arquivos estáticos.
- **JavaScript**: Para manipulação do DOM e requisições assíncronas (`fetch`) no frontend.
- **HTML5**: Estrutura da página.
- **ViaCEP API**: Serviço externo utilizado para obter os dados do endereço.
- **Dotenv**: Gerenciamento de variáveis de ambiente.

## Pré-requisitos

Você precisará ter o Node.js instalado em sua máquina.

## Instalação

1. Clone o repositório e acesse a pasta do projeto:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd consulta-cep
   ```

2. Instale as dependências do projeto:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto e defina a porta do servidor:
   ```env
   PORT=3002
   ```

## Como Executar

1. Inicie o servidor:

   ```bash
   node server.js
   ```

2. Acesse a aplicação no seu navegador através do endereço exibido no terminal (ex: `http://localhost:3002`).

## Estrutura do Projeto

```text
consulta-cep
├── .env
├── server.js
├── package.json
└── public
    ├── assets
    │   ├── css/main.css
    │   └── js/main.js
    └── pages/index.html
```

- `server.js`: Ponto de entrada do servidor backend.
- `public/pages/index.html`: Página principal da aplicação.
- `public/assets/js/main.js`: Lógica de busca e interação com a API ViaCEP.
