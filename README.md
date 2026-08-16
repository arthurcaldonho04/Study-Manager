# Study Manager

Aplicação simples e visualmente limpa para registrar as tecnologias de programação que estou estudando.

A interface foi pensada para ser objetiva, moderna e profissional, com foco em organização e experiência de uso.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%20Modules-f7df1e)
![API](https://img.shields.io/badge/GitHub%20API-integrada-2ea44f)
![License](https://img.shields.io/badge/license-MIT-blue)

## Demonstração

### Tela inicial
![Tela inicial com input](images-readme/printcominput.png)

### Adicionando uma tecnologia
![Adicionando tecnologia com sucesso](images-readme/printinputadd.png)

### Tentativa de duplicata
![Mensagem de erro ao tentar adicionar tecnologia já existente](images-readme/printinputrepetido.png)

## Funcionalidades

- Adicionar novas tecnologias
- Impedir duplicidade de itens (normalização de texto, ignorando maiúsculas/minúsculas e espaços)
- Remover tecnologias da lista
- Exibir o total de tecnologias cadastradas
- Mostrar mensagens de sucesso e erro
- Contador visual animado
- Suporte a leitores de tela nas mensagens de status (`aria-live`)
- Estrutura modular em JavaScript (ES6 Modules)
- Consulta de informações reais sobre cada tecnologia via GitHub Search API (descrição e número de estrelas do repositório mais popular)
- Tradução automática da descrição para português (via MyMemory Translation API), com fallback para o texto original em inglês caso a tradução falhe
- Modal acessível para exibir os detalhes: fecha com Esc, clique fora ou botão dedicado, movendo e devolvendo o foco do teclado corretamente

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro (Vanilla JS)
- DOM API
- Módulos ES6 (`import` / `export`)
- Consumo de APIs REST (fetch, async/await, tratamento de erros)
- [GitHub Search API](https://docs.github.com/en/rest/search)
- [MyMemory Translation API](https://mymemory.translated.net/)

## Como executar

Você pode abrir o arquivo `index.html` diretamente no navegador.

Ou, se preferir, pode usar um servidor local simples.

Exemplo com Python:

```bash
python -m http.server
```

Depois acesse:

```text
http://localhost:8000
```

## Estrutura do projeto

```text
Study Manager/
├── index.html
├── main.js
├── assets/
│   └── style.css
├── componentes/
│   ├── adicionarTecnologia.js
│   ├── removerTecnologia.js
│   ├── tecnologias.js
│   ├── contadorTecnologias.js
│   ├── detalhesTecnologia.js
│   └── modalTecnologia.js
└── services/
    ├── githubApi.js
    └── translateApi.js
```

### Responsabilidade de cada módulo

| Arquivo | Responsabilidade |
|---|---|
| `tecnologias.js` | Fonte única de verdade: mantém o array de tecnologias e a função de normalização de texto |
| `adicionarTecnologia.js` | Valida e adiciona novas tecnologias, impedindo duplicidade |
| `removerTecnologia.js` | Remove uma tecnologia da lista |
| `contadorTecnologias.js` | Renderiza o contador com animação e mensagens de estado (vazio/com itens) |
| `detalhesTecnologia.js` | Orquestra a busca de detalhes, aciona a API do GitHub, a tradução, e controla o ciclo de vida do modal |
| `modalTecnologia.js` | Cria, exibe e fecha o modal de detalhes, cuidando de foco e acessibilidade |
| `services/githubApi.js` | Busca dados de um repositório na GitHub Search API |
| `services/translateApi.js` | Traduz a descrição retornada para português, com fallback seguro |
| `main.js` | Orquestra tudo: conecta o DOM aos módulos, sem lógica de negócio própria |

## Roadmap

### Sprint 3 (concluída)
- [x] Persistência de dados com `localStorage`

### Sprint 4 (concluída)
- [x] Botão "Saiba mais" para cada tecnologia cadastrada
- [x] Integração com a GitHub Search API (descrição e popularidade/estrelas)
- [x] Tradução automática da descrição para português, com fallback para o texto original
- [x] Estado de carregamento durante a busca
- [x] Tratamento de erros de rede/API reaproveitando o sistema de mensagens existente
- [x] Modal acessível (fecha com Esc, clique fora ou botão; gerencia foco do teclado)

### Ideias futuras
- [ ] Cache simples de resultados já buscados, para evitar nova chamada à API ao reabrir a mesma tecnologia
- [ ] Adicionar categorias ou níveis de estudo (ex: iniciante, intermediário, avançado)
- [ ] Filtrar tecnologias por status
- [ ] Deploy em GitHub Pages / Netlify / Vercel
- [ ] Testes automatizados (unitários para os módulos de adicionar/remover)
- [ ] Melhorias visuais adicionais (dark mode, drag-and-drop para reordenar)

## Autor

Desenvolvido por **Arthur Caldonho**

## Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, estudar e adaptar.
