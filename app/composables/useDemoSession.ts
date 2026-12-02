const key = 'route-service:demo-session'
export function useDemoSession() {
  const active = useState('demo-session', () => false)
  onMounted(() => {
    try {
      active.value = sessionStorage.getItem(key) === 'on' || localStorage.getItem(key) === 'on'
    } catch {
      /* Storage may be unavailable in private mode. */
    }
  })
  function start(remember = false) {
    active.value = true
    try {
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
      ;(remember ? localStorage : sessionStorage).setItem(key, 'on')
    } catch {
      /* Keep the in-memory demo session. */
    }
  }
  function end() {
    active.value = false
    try {
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    } catch {
      /* Storage unavailable */
    }
  }
  return { active, start, end }
}
