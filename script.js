// Os links da navegação e das figuras continuam disponíveis sem JavaScript.
const menu = document.querySelector('.toggle')
const nav = document.getElementById('nav')
const narrow = matchMedia('(max-width: 760px)')

function setMenu(open) {
  nav.hidden = narrow.matches && !open
  menu.hidden = !narrow.matches
  menu.setAttribute('aria-expanded', String(open))
}
setMenu(false)
narrow.addEventListener('change', () => setMenu(false))
menu.addEventListener('click', () => setMenu(nav.hidden))
nav.addEventListener('click', e => {
  if (e.target.closest('a')) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && narrow.matches && !nav.hidden) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', e => {
  if (!e.target.closest('header')) setMenu(false)
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) setMenu(false)
})

const dialog = document.querySelector('dialog')
if (dialog?.showModal) {
  const full = dialog.querySelector('img')
  const description = dialog.querySelector('p')
  for (const link of document.querySelectorAll('.enlarge')) {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      e.preventDefault()
      full.src = link.href
      full.alt = link.querySelector('img').alt
      description.textContent = link.nextElementSibling.textContent
      dialog.querySelector('a').href = link.href
      dialog.showModal()
      document.documentElement.classList.add('viewing')
    })
  }
  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
    }
  })
  dialog.addEventListener('close', () => document.documentElement.classList.remove('viewing'))
}