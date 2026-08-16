import { searchTechnology } from '../services/githubApi.js'
import { translateToPtBr } from '../services/translateApi.js'
import { openModal, setModalContent, closeModal } from './modalTecnologia.js'

let requestToken = 0

export async function handleSaibaMais(nome, triggerButton, showError) {
  const token = ++requestToken
  openModal({ nome, triggerButton })

  const result = await searchTechnology(nome)
  if (token !== requestToken) return

  if (!result.success) {
    closeModal()
    showError('Não foi possível buscar informações sobre esta tecnologia agora.')
    return
  }

  const translatedDescription = await translateToPtBr(result.data.description)
  if (token !== requestToken) return

  setModalContent({
    ...result.data,
    description: translatedDescription || result.data.description
  })
}
