(() => {
  'use strict'
  const read = window.fetch.bind(window)
  window.fetch = (input, options) => {
    const url = new URL(input instanceof Request ? input.url : input, document.baseURI)
    const method = String(options?.method || input?.method || 'GET').toUpperCase()
    if (url.pathname === '/api/grown') return Promise.resolve(Response.json([]))
    if (url.pathname.startsWith('/api/') || !['GET','HEAD'].includes(method) || !['blob:','data:'].includes(url.protocol) && (url.origin !== location.origin || !url.pathname.startsWith('/game-library/'))) {
      return Promise.resolve(Response.json({ok:false,available:false,online:false,error:'Offline mode'}, {status:503}))
    }
    return read(input,options)
  }
})()
