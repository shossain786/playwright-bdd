// Fix Windows path case sensitivity issue in Node.js module cache
// Node.js module cache is case-sensitive but Windows paths are not
// This causes duplicate module instances when paths differ only in drive letter case
const Module = require('module')
const originalLoad = Module._load
Module._load = function(request, parent, isMain) {
  const result = originalLoad.apply(this, arguments)
  // Normalize cache keys to uppercase drive letter
  const cacheKeys = Object.keys(require.cache)
  cacheKeys.forEach(key => {
    if (/^[a-z]:/.test(key)) {
      const normalized = key[0].toUpperCase() + key.slice(1)
      if (!require.cache[normalized]) {
        require.cache[normalized] = require.cache[key]
      }
    }
  })
  return result
}

// Register ts-node
require('ts-node').register({ transpileOnly: true })
