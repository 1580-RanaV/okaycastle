'use client'

import { useEffect } from 'react'
import { useLoadingOverlay } from './LoadingOverlay'

const LoadingWatcher = ({ sources = [] }) => {
  const { preloadImages } = useLoadingOverlay()

  useEffect(() => {
    if (!sources?.length) return
    preloadImages(sources)
  }, [sources, preloadImages])

  return null
}

export default LoadingWatcher
