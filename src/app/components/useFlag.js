'use client'

import { useEffect, useState } from 'react'

const POLL_MS = 200
const TIMEOUT_MS = 10000

export function useFlag(key) {
  const [value, setValue] = useState(false)

  useEffect(() => {
    let timer
    let unsubscribe
    const startedAt = Date.now()

    const connect = () => {
      const sdk = window.intempt

      // The placeholder in layout.js has no flag methods.
      if (!sdk || sdk._isStub || !sdk.boolVariation) {
        if (Date.now() - startedAt < TIMEOUT_MS) timer = setTimeout(connect, POLL_MS)
        return
      }

      setValue(sdk.boolVariation(key, false))
      unsubscribe = sdk.onFlagsChange?.((flags) => setValue(flags[key] ?? false))
    }

    timer = setTimeout(connect, 0)

    return () => {
      clearTimeout(timer)
      unsubscribe?.()
    }
  }, [key])

  return value
}
