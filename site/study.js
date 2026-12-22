const study = document.querySelector('.study')
const tabs = [...study.querySelectorAll('[role="tab"]')]
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')))
const options = panels.map(panel => [...panel.querySelectorAll('.study-options button')])
const selected = panels.map(() => 0)
let current = 0

function selectView(index) {
  const panel = panels[current]
  const art = panel.querySelector('.study-art')
  const views = art.querySelectorAll('.study-view')
  const image = views[index].querySelector('img')
  // Only load an alternate theme or board when it is requested.
  if (image.dataset.srcset) {
    image.srcset = image.dataset.srcset
    delete image.dataset.srcset
  } else if (image.dataset.src) {
    image.src = image.dataset.src
    delete image.dataset.src
  }
  selected[current] = index
  art.href = options[current][index].dataset.board
  options[current].forEach((button, i) => {
    button.setAttribute('aria-pressed', i === index)
    views[i].hidden = i !== index
  })
}

function selectTopic(index) {
  if (current === index) return
  // Keep the chosen day/night theme across topics. The component examples
  // have independent pairs (text/icon, single/multiple, full/split).
  if (study.hasAttribute('data-themes')) {
    selected[index] = selected[current]
  }
  current = index
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', i === index)
    tab.tabIndex = i === index ? 0 : -1
    panels[i].hidden = i !== index
  })
  selectView(selected[index])
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTopic(i))
  tab.addEventListener('keydown', event => {
    const next = { ArrowLeft: i-1, ArrowRight: i+1, Home: 0, End: tabs.length-1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    selectTopic((next + tabs.length) % tabs.length)
    tabs[current].focus()
  })
  options[i].forEach((button, j) => button.addEventListener('click', () => selectView(j)))
})
