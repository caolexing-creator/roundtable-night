export const $ = (id) => document.getElementById(id)
export const all = (s) => Array.from(document.querySelectorAll(s))
export const visible = (id, show) => {
  const x = $(id)
  if (x.hidden === !!show) x.hidden = !show
}
export const text = (id, str) => {
  const x = $(id)
  if (x.textContent !== String(str)) x.textContent = str
}
export const write = (key, value, local = false) => {
  try {
    const store = local ? localStorage : sessionStorage
    if (value == null) store.removeItem(key)
    else store.setItem(key, value)
  } catch {}
}
export const read = (key, local = false) => {
  try {
    return (local ? localStorage : sessionStorage).getItem(key)
  } catch {
    return null
  }
}
export const mobile = () => document.body.classList.contains('mobile')
export const file = location.protocol === 'file:' || document.documentElement.hasAttribute('data-local')
export const modal = $('modal')
let backHandler = null,
  timer
export function announce(m, ms = 1900) {
  if (modal.open && $('dialog-msg')) {
    visible('dialog-msg', true)
    text('dialog-msg', m)
    return
  }
  text('notice', m)
  visible('notice', true)
  clearTimeout(timer)
  timer = setTimeout(() => visible('notice', false), ms)
}
export function dismiss() {
  if (modal.open) modal.close()
  backHandler = null
  // Remove the previous table (portraits, nickname fields, invite URL).
  // A match should leave no hidden roster to confuse a returning player.
  $('dialog-content').replaceChildren()
  $('modal-extras').replaceChildren()
  text('dialog-title', '')
  modal.dataset.kind = ''
  modal.dataset.view = ''
}
export function back() {
  if ($('cross').hidden) return
  if (backHandler) backHandler()
  else dismiss()
}
export function open(kind, title, body, onBack = dismiss, extras = '') {
  if (document.pointerLockElement) document.exitPointerLock()
  backHandler = onBack
  modal.dataset.kind = kind
  modal.dataset.view = ''
  text('dialog-title', title)
  $('dialog-content').innerHTML = body + '<small id="dialog-msg" class="msg" role="status" hidden></small>'
  $('modal-extras').innerHTML = extras
  $('cross').hidden = !onBack
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
modal.oncancel = (e) => {
  e.preventDefault()
  back()
}
$('cross').onclick = back
export async function copyValue(value, button) {
  try {
    await navigator.clipboard.writeText(value)
    if (button) text(button, '已复制')
    else announce('房号已复制')
  } catch {
    const inp = $('url')
    if (inp) {
      inp.select()
      try {
        if (document.execCommand('copy')) {
          text(button, '已复制')
          return
        }
      } catch {}
    }
    announce('请手动复制 ' + value)
  }
}
export const storage = (code) => 'clockwork-seat-' + code
export function setURL(value = '') {
  if (file) return
  try {
    history.replaceState(null, '', location.pathname + value)
  } catch {}
}
