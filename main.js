import { addTechnology, getTechnologies } from './componentes/adicionarTecnologia.js'
import { removeTechnology } from './componentes/removerTecnologia.js'

const form = document.getElementById('tech-form')
const input = document.getElementById('tech-input')
const list = document.getElementById('tech-list')
const countText = document.getElementById('count-text')
const statusText = document.getElementById('status-text')

function createListItem(tech) {
  const item = document.createElement('li')
  item.className = 'tech-item'

  const label = document.createElement('span')
  label.textContent = tech

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'remove-button'
  button.dataset.remove = tech
  button.textContent = 'Remover'

  item.append(label, button)
  return item
}

function renderList() {
  list.replaceChildren(...getTechnologies().map(createListItem))
}

function renderCount() {
  const total = getTechnologies().length
  countText.textContent = total
    ? `${total} ${total === 1 ? 'tecnologia registrada' : 'tecnologias registradas'}`
    : 'Nenhuma tecnologia adicionada'
}

function updateView(message = '') {
  renderList()
  renderCount()
  statusText.textContent = message
}

function handleFormSubmit(event) {
  event.preventDefault()
  const value = input.value
  const result = addTechnology(value)
  if (!result.success) {
    statusText.textContent = result.message || ''
    input.focus()
    return
  }
  input.value = ''
  updateView('')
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
