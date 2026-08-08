const STORAGE_KEY = 'study-manager:tecnologias'

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (e) {
    console.error('Erro ao carregar tecnologias do localStorage:', e)
    return []
  }
}

export const tecnologias = loadFromStorage()

export function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tecnologias))
  } catch (e) {
    console.error('Erro ao salvar tecnologias no localStorage:', e)
  }
}

export const normalizar = valor => valor.trim().toLowerCase()
