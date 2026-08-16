const SEARCH_URL = 'https://api.github.com/search/repositories'

export async function searchTechnology(nome) {
  try {
    const url = `${SEARCH_URL}?q=${encodeURIComponent(nome)}&sort=stars&order=desc`
    const response = await fetch(url)
    if (!response.ok) return { success: false }

    const data = await response.json()
    const repo = data.items && data.items[0]
    if (!repo) return { success: false }

    return {
      success: true,
      data: {
        description: repo.description,
        stars: repo.stargazers_count
      }
    }
  } catch (e) {
    return { success: false }
  }
}
