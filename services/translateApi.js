const TRANSLATE_URL = 'https://api.mymemory.translated.net/get'

export async function translateToPtBr(text) {
  if (!text) return null

  try {
    const url = `${TRANSLATE_URL}?q=${encodeURIComponent(text)}&langpair=en|pt-BR`
    const response = await fetch(url)
    if (!response.ok) return null

    const data = await response.json()
    if (data.responseStatus !== 200) return null

    return data.responseData && data.responseData.translatedText
      ? data.responseData.translatedText
      : null
  } catch (e) {
    return null
  }
}
