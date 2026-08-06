import { tecnologias, normalizar } from './tecnologias.js'

export function addTechnology(nome) {
  const tech = nome.trim()
  if (!tech) return { success: false }
  const chave = normalizar(tech)
  if (tecnologias.some(item => normalizar(item) === chave)) {
    return { success: false, message: 'Tecnologia já existe' }
  }
  tecnologias.push(tech)
  return { success: true, message: 'Tecnologia adicionada com sucesso' }
}

export function getTechnologies() {
  return [...tecnologias]
}
