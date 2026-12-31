'use client'

import { useEffect, useState } from 'react'

const POLL_MS = 200
const TIMEOUT_MS = 10000

export function useFlag(key) {
  const [value, setValue] = useState(false)

  useEffect(() => {
    let timer
    let unsubscribe
    let active = true
    let changed = false
    const startedAt = Date.now()

    const connect = () => {
      const sdk = window.intempt

      // The placeholder in layout.js has no flag methods.
      if (!sdk || sdk._isStub || !sdk.boolVariation) {
        if (Date.now() - startedAt < TIMEOUT_MS) timer = setTimeout(connect, POLL_MS)
        return
      }

      unsubscribe = sdk.onFlagsChange?.((flags) => {
        if (!active) return
        changed = true
        setValue(flags[key] === true)
      })

      // A newer value from the listener wins over a slow first read.
      const apply = (result) => {
        if (active && !changed) setValue(result === true)
      }

      new Promise((resolve) => resolve(sdk.boolVariation(key, false))).then(apply, () => apply(false))
    }

    timer = setTimeout(connect, 0)

    return () => {
      active = false
      clearTimeout(timer)
      unsubscribe?.()
    }
  }, [key])

  return value
}
