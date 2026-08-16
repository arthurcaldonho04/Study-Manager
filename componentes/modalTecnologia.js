let overlayElement = null
let dialogElement = null
let titleElement = null
let bodyElement = null
let closeButtonElement = null
let previousActiveElement = null

function trimDecimal(value) {
  return value.toFixed(1).replace(/\.0$/, '')
}

function formatStars(count) {
  if (typeof count !== 'number') return ''
  if (count >= 1000000) return `${trimDecimal(count / 1000000)}M`
  if (count >= 1000) return `${trimDecimal(count / 1000)}k`
  return `${count}`
}

function handleKeydown(event) {
  if (event.key === 'Escape') closeModal()
}

function handleOverlayClick(event) {
  if (event.target === overlayElement) closeModal()
}

function createModal() {
  overlayElement = document.createElement('div')
  overlayElement.className = 'modal-overlay'

  dialogElement = document.createElement('div')
  dialogElement.className = 'modal card'
  dialogElement.setAttribute('role', 'dialog')
  dialogElement.setAttribute('aria-modal', 'true')
  dialogElement.tabIndex = -1

  const header = document.createElement('div')
  header.className = 'modal-header'

  titleElement = document.createElement('h2')
  titleElement.className = 'modal-title'

  closeButtonElement = document.createElement('button')
  closeButtonElement.type = 'button'
  closeButtonElement.className = 'modal-close'
  closeButtonElement.setAttribute('aria-label', 'Fechar')
  closeButtonElement.textContent = '×'
  closeButtonElement.addEventListener('click', closeModal)

  header.append(titleElement, closeButtonElement)

  bodyElement = document.createElement('div')
  bodyElement.className = 'modal-body'

  dialogElement.append(header, bodyElement)
  overlayElement.append(dialogElement)
  document.body.append(overlayElement)

  overlayElement.addEventListener('click', handleOverlayClick)
}

export function openModal({ nome, triggerButton }) {
  if (!overlayElement) createModal()

  previousActiveElement = triggerButton || document.activeElement
  titleElement.textContent = nome
  setModalLoading()

  overlayElement.classList.add('visible')
  document.addEventListener('keydown', handleKeydown)
  dialogElement.focus()
}

export function setModalLoading() {
  bodyElement.replaceChildren()
  const loading = document.createElement('p')
  loading.className = 'modal-loading'
  loading.textContent = 'Buscando informações...'
  bodyElement.append(loading)
}

export function setModalContent({ description, stars }) {
  bodyElement.replaceChildren()

  const desc = document.createElement('p')
  desc.className = 'modal-description'
  desc.textContent = description || 'Sem descrição disponível.'

  const starsText = document.createElement('p')
  starsText.className = 'modal-stars'
  starsText.textContent = typeof stars === 'number' ? `${formatStars(stars)} estrelas` : ''

  bodyElement.append(desc, starsText)
}

export function closeModal() {
  if (!overlayElement || !overlayElement.classList.contains('visible')) return
  overlayElement.classList.remove('visible')
  document.removeEventListener('keydown', handleKeydown)
  if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
    previousActiveElement.focus()
  }
  previousActiveElement = null
}
