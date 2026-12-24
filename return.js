(() => {
  if (window.top !== window.self) return
  const q = new URLSearchParams(location.search)
  if (!location.search && !location.hash) return
  history.replaceState(null, '', location.pathname)
  const title = document.querySelector('h1')
  title.textContent = 'Начните вход заново'
  const one = k => q.getAll(k).length === 1 && q.get(k) && q.get(k).length < 4096
  if (!one('state') || !/^[A-Za-z0-9_-]{54}$/.test(q.get('state'))) return
  const out = new URL('http://127.0.0.1:39221/callback')
  out.searchParams.set('state', q.get('state'))
  if (q.has('error')) out.searchParams.set('error', 'access_denied')
  else {
    if (!one('code') || !one('device_id')) return
    for (const k of ['code','device_id']) out.searchParams.set(k,q.get(k))
  }
  title.textContent = 'Возвращаемся в «Постовую»'
  location.replace(out.href)
})()
