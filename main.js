import { addTechnology, getTechnologies } from './componentes/adicionarTecnologia.js'
import { removeTechnology } from './componentes/removerTecnologia.js'
import { renderCounter } from './componentes/contadorTecnologias.js'
import { handleSaibaMais } from './componentes/detalhesTecnologia.js'

const form = document.getElementById('tech-form')
const input = document.getElementById('tech-input')
const list = document.getElementById('tech-list')
const countText = document.getElementById('count-text')
const countValue = document.getElementById('count-value')
const countLabel = document.getElementById('count-label')
const statusText = document.getElementById('status-text')
const MESSAGE_TIMEOUT = 3200
let statusTimeout

export function showStatus(message = '', type = '') {
  statusText.textContent = message
  statusText.className = 'status-text'
  if (type) statusText.classList.add(type)
  if (message) {
    statusText.classList.add('visible')
  } else {
    statusText.classList.remove('visible')
  }
  clearTimeout(statusTimeout)
  if (!message) return
  statusTimeout = setTimeout(() => {
    statusText.textContent = ''
    statusText.className = 'status-text'
  }, MESSAGE_TIMEOUT)
}

function createListItem(tech) {
  const item = document.createElement('li')
  item.className = 'tech-item'

  const label = document.createElement('span')
  label.textContent = tech

  const actions = document.createElement('div')
  actions.className = 'tech-actions'

  const moreButton = document.createElement('button')
  moreButton.type = 'button'
  moreButton.className = 'more-button'
  moreButton.textContent = 'Saiba mais'
  moreButton.addEventListener('click', () => {
    handleSaibaMais(tech, moreButton, message => showStatus(message, 'error'))
  })

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'remove-button'
  button.dataset.remove = tech
  button.textContent = 'Remover'

  actions.append(moreButton, button)
  item.append(label, actions)
  return item
}

function renderList() {
  list.replaceChildren(...getTechnologies().map(createListItem))
}

function renderCount() {
  renderCounter({
    countText,
    countValue,
    countLabel,
    getTotal: () => getTechnologies().length
  })
}

function updateView() {
  renderList()
  renderCount()
}

function handleFormSubmit(event) {
  event.preventDefault()
  const value = input.value
  const result = addTechnology(value)
  if (!result.success) {
    showStatus(result.message || '', 'error')
    input.focus()
    return
  }
  input.value = ''
  updateView()
  showStatus(result.message, 'success')
}

function handleListClick(event) {
  const tech = event.target.dataset.remove
  if (!tech) return
  removeTechnology(tech)
  updateView()
}

form.addEventListener('submit', handleFormSubmit)
list.addEventListener('click', handleListClick)
updateView()
