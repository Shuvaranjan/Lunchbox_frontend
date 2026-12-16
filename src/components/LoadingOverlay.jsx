import { useEffect, useState } from 'react'
import lunchboxLogo from '../public/images/Lunchbox.png'

const PROGRESS_INTERVAL_MS = 35
const PROGRESS_STEP = 1
const MIN_DISPLAY_DURATION_MS = 3150
const FADE_START_DELAY_MS = 250
const FADE_DURATION_MS = 700

export default function LoadingOverlay() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startedAt = performance.now()
    let fadeTimer
    let removeTimer
    let completionTimer
    const progressTimer = window.setInterval(() => {
      setProgress((current) => Math.min(current + PROGRESS_STEP, 90))
    }, PROGRESS_INTERVAL_MS)

    const finishLoading = () => {
      const remainingDisplayTime = Math.max(
        0,
        MIN_DISPLAY_DURATION_MS - (performance.now() - startedAt)
      )
      completionTimer = window.setTimeout(() => {
        window.clearInterval(progressTimer)
        setProgress(100)
        fadeTimer = window.setTimeout(() => setFading(true), FADE_START_DELAY_MS)
        removeTimer = window.setTimeout(
          () => setVisible(false),
          FADE_START_DELAY_MS + FADE_DURATION_MS
        )
      }, remainingDisplayTime)
    }

    if (document.readyState === 'complete') {
      finishLoading()
    } else {
      window.addEventListener('load', finishLoading, { once: true })
    }

    return () => {
      window.removeEventListener('load', finishLoading)
      window.clearInterval(progressTimer)
      window.clearTimeout(completionTimer)
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-label="Loading LUNCHBOX"
      className={`loading-overlay fixed inset-0 z-[10000] flex items-center justify-center px-4 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        role="progressbar"
        aria-label="Page loading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="loading-progress"
        style={{ '--loading-progress': `${progress}%` }}
      >
        <div className="loading-progress__inner flex flex-col items-center justify-center gap-2 rounded-full text-center sm:gap-3">
          <img
            src={lunchboxLogo}
            alt=""
            className="loading-logo-pulse h-28 w-24 object-contain sm:h-36 sm:w-32"
          />
          <p className="font-display text-xl tracking-wide text-charcoal sm:text-2xl">
            LUNCHBOX
          </p>
          <p className="text-sm font-semibold tabular-nums text-brand" aria-hidden="true">
            {progress}%
          </p>
        </div>
      </div>
    </div>
  )
}
