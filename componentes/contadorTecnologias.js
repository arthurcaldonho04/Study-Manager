export function renderCounter({ countText, countValue, countLabel, getTotal }) {
  const total = getTotal()
  const hasItems = total > 0

  if (!hasItems) {
    countValue.textContent = '0'
    countLabel.textContent = 'Nenhuma tecnologia adicionada'
    countText.classList.add('count-text--empty')
    return
  }

  countText.classList.remove('count-text--empty')
  countValue.classList.remove('count-value--animate')
  void countValue.offsetWidth
  countValue.textContent = total
  countLabel.textContent = total === 1 ? ' tecnologia registrada' : ' tecnologias registradas'
  countValue.classList.add('count-value--animate')
}
