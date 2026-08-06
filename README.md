# Study Manager

Aplicação simples e visualmente limpa para registrar as tecnologias de programação que você está estudando.

A interface foi pensada para ser objetiva, moderna e profissional, com foco em organização e experiência de uso.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%20Modules-f7df1e)
![License](https://img.shields.io/badge/license-MIT-blue)

## Demonstração

### Tela inicial
![Tela inicial com input](images%20readme/printcominput.png)

### Adicionando uma tecnologia
![Adicionando tecnologia com sucesso](images%20readme/printinputadd.png)

### Tentativa de duplicata
![Mensagem de erro ao tentar adicionar tecnologia já existente](images%20readme/printinputrepetido.png)

## Funcionalidades

- Adicionar novas tecnologias
- Impedir duplicidade de itens (normalização de texto, ignorando maiúsculas/minúsculas e espaços)
- Remover tecnologias da lista
- Exibir o total de tecnologias cadastradas
- Mostrar mensagens de sucesso e erro
- Contador visual animado
- Suporte a leitores de tela nas mensagens de status (`aria-live`)
- Estrutura modular em JavaScript (ES6 Modules)

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro (Vanilla JS)
- DOM API
- Módulos ES6 (`import` / `export`)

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
└── componentes/
    ├── adicionarTecnologia.js
    ├── removerTecnologia.js
    ├── tecnologias.js
    └── contadorTecnologias.js
```

### Responsabilidade de cada módulo

| Arquivo | Responsabilidade |
|---|---|
| `tecnologias.js` | Fonte única de verdade: mantém o array de tecnologias e a função de normalização de texto |
| `adicionarTecnologia.js` | Valida e adiciona novas tecnologias, impedindo duplicidade |
| `removerTecnologia.js` | Remove uma tecnologia da lista |
| `contadorTecnologias.js` | Renderiza o contador com animação e mensagens de estado (vazio/com itens) |
| `main.js` | Orquestra tudo: conecta o DOM aos módulos, sem lógica de negócio própria |

## Roadmap

### Sprint 3 (próxima)
- [ ] Persistência de dados com `localStorage`

### Ideias futuras
- [ ] Adicionar categorias ou níveis de estudo (ex: iniciante, intermediário, avançado)
- [ ] Filtrar tecnologias por status
- [ ] Deploy em GitHub Pages / Netlify / Vercel
- [ ] Testes automatizados (unitários para os módulos de adicionar/remover)
- [ ] Melhorias visuais adicionais (dark mode, drag-and-drop para reordenar)

## Autor

Desenvolvido por **Arthur Caldonho**

## Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, estudar e adaptar.
