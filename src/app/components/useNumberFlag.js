'use client'

import { useEffect, useState } from 'react'

const POLL_MS = 200
const TIMEOUT_MS = 10000

export function useNumberFlag(key, fallback) {
  const [value, setValue] = useState(fallback)

  useEffect(() => {
    let timer
    let unsubscribe
    let active = true
    let changed = false
    const startedAt = Date.now()

    const toValue = (result) => (Number.isFinite(result) && result >= 1 ? Math.floor(result) : fallback)

    const connect = () => {
      const sdk = window.intempt

      // The placeholder in layout.js has no flag methods.
      if (!sdk || sdk._isStub || !sdk.numberVariation) {
        if (Date.now() - startedAt < TIMEOUT_MS) timer = setTimeout(connect, POLL_MS)
        return
      }

      unsubscribe = sdk.onFlagsChange?.((flags) => {
        if (!active) return
        changed = true
        setValue(toValue(flags[key]))
      })

      // A newer value from the listener wins over a slow first read.
      const apply = (result) => {
        if (active && !changed) setValue(toValue(result))
      }

      new Promise((resolve) => resolve(sdk.numberVariation(key, fallback))).then(apply, () => apply(fallback))
    }

    timer = setTimeout(connect, 0)

    return () => {
      active = false
      clearTimeout(timer)
      unsubscribe?.()
    }
  }, [key, fallback])

  return value
}
