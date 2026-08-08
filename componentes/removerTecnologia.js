import { tecnologias, normalizar, saveToStorage } from './tecnologias.js'

export function removeTechnology(nome) {
  const chave = normalizar(nome)
  const index = tecnologias.findIndex(item => normalizar(item) === chave)
  if (index >= 0) {
    tecnologias.splice(index, 1)
    saveToStorage()
  }
}
