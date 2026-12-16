import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import '@n8n/chat/style.css'
import Img from './Img.jsx'
import Floaters from './Floaters.jsx'
import lunchboxLogo from '../public/images/Lunchbox.png'
import lunchbotAvatar from '../public/images/lunchbot.png'
import { lenisRef } from '../lib/lenisStore.js'
import { ArrowRight, Play, X } from 'lucide-react'

const avatars = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=70',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=70',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=70',
]

const Star = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4 fill-amber-400" aria-hidden="true">
    <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15l-5.3 3 1.1-6L1.4 7.8l6-.8L10 1.5Z" />
  </svg>
)

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false)
  const [dragProgress, setDragProgress] = useState(0)
  const [sliderWidth, setSliderWidth] = useState(0)
  const dragProgressRef = useRef(0)
  const isDragging = useRef(false)
  const sliderRef = useRef(null)
  const closeVideoButtonRef = useRef(null)
  const sliderHandleLeft = 24 + Math.max(0, sliderWidth - 48) * (dragProgress / 100)

  const updateDragProgress = (value) => {
    const progress = Math.max(0, Math.min(100, value))
    dragProgressRef.current = progress
    setDragProgress(progress)
    if (progress === 100) {
      isDragging.current = false
      setVideoOpen(true)
    }
  }

  const updateFromPointer = (clientX) => {
    const bounds = sliderRef.current?.getBoundingClientRect()
    if (!bounds) return

    setSliderWidth(bounds.width)
    const dragRange = Math.max(1, bounds.width - 48)
    updateDragProgress(((clientX - bounds.left - 24) / dragRange) * 100)
  }

  const startSliderDrag = (event) => {
    if (!sliderRef.current) return

    event.preventDefault()
    sliderRef.current.setPointerCapture(event.pointerId)
    sliderRef.current.focus()
    isDragging.current = true
    setSliderWidth(sliderRef.current.getBoundingClientRect().width)
  }

  const finishSliderDrag = () => {
    if (!isDragging.current) return

    isDragging.current = false
    if (dragProgressRef.current < 100) updateDragProgress(0)
  }

  const handleSliderKeyDown = (event) => {
    const steps = {
      ArrowRight: 10,
      ArrowUp: 10,
      ArrowLeft: -10,
      ArrowDown: -10,
    }
    if (event.key === 'Home') updateDragProgress(0)
    else if (event.key === 'End') updateDragProgress(100)
    else if (steps[event.key]) updateDragProgress(dragProgressRef.current + steps[event.key])
    else return

    event.preventDefault()
    if (sliderRef.current) setSliderWidth(sliderRef.current.getBoundingClientRect().width)
  }

  useEffect(() => {
    let active = true
    let chat
    let launcherTooltip
    let chatObserver
    let chatBackdrop
    let unlockScroll
    let chatIsOpen = false

    import('@n8n/chat')
      .then(({ createChat }) => {
        if (!active) return
        chat = createChat({
          webhookUrl:
            import.meta.env.VITE_N8N_WEBHOOK_URL ||
            'https://lunchboxproject.app.n8n.cloud/webhook/a240e65f-f1b9-41a6-9438-0d65101e0e39/chat',
          initialMessages: [
            'Hi there! 👋 Welcome to LunchBox!',
            "I'm Lunch-Bot, your virtual assistant. How can I help you with our homestyle meals today?",
          ],
          i18n: {
            en: {
              title: 'LUNCHBOT AI',
              subtitle: "Start a chat. We're here to help you 24/7.",
              footer: '',
              getStarted: 'New Conversation',
              inputPlaceholder: 'Type your question..',
              closeButtonTooltip: 'Close chat',
              repostButton: 'Repost message',
              reuseButton: 'Reuse message',
            },
          },
        })

        const chatWrapper = document.querySelector('.chat-window-wrapper')
        if (!chatWrapper) {
          throw new Error('n8n chat launcher was not found')
        }

        const chatWindow = chatWrapper.querySelector('.chat-window')
        if (!chatWindow) {
          throw new Error('n8n chat window was not found')
        }

        const html = document.documentElement
        const body = document.body
        const backdrop = document.createElement('div')
        backdrop.className = 'lunchbot-chat-backdrop'
        backdrop.setAttribute('aria-hidden', 'true')
        document.body.append(backdrop)
        chatBackdrop = backdrop

        let previousHtmlOverflow = ''
        let previousBodyOverflow = ''
        let previousBodyPaddingRight = ''

        const lockPageScroll = () => {
          previousHtmlOverflow = html.style.overflow
          previousBodyOverflow = body.style.overflow
          previousBodyPaddingRight = body.style.paddingRight
          const scrollbarWidth = window.innerWidth - html.clientWidth

          lenisRef.current?.stop()
          html.style.overflow = 'hidden'
          body.style.overflow = 'hidden'
          if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`
        }

        const unlockPageScroll = () => {
          lenisRef.current?.start()
          html.style.overflow = previousHtmlOverflow
          body.style.overflow = previousBodyOverflow
          body.style.paddingRight = previousBodyPaddingRight
        }
        unlockScroll = unlockPageScroll

        const configureMessageField = () => {
          const messageField = chatWindow.querySelector('textarea')
          if (!messageField) return
          if (!messageField.id) messageField.id = 'lunchbot-chat-message'
          if (!messageField.name) messageField.name = 'message'
        }

        const syncChatState = () => {
          configureMessageField()
          const isOpen = getComputedStyle(chatWindow).display !== 'none'
          if (isOpen === chatIsOpen) return

          chatIsOpen = isOpen
          backdrop.classList.toggle('is-visible', isOpen)
          const chatTitle = chatWindow.querySelector('.chat-header h1')
          if (isOpen) {
            chatTitle?.style.setProperty('--lunchbot-chat-avatar', `url("${lunchbotAvatar}")`)
            lockPageScroll()
          } else {
            chatTitle?.style.removeProperty('--lunchbot-chat-avatar')
            unlockPageScroll()
          }
        }

        backdrop.addEventListener('click', () => {
          chatWrapper.querySelector('.chat-window-toggle')?.click()
        })
        chatObserver = new MutationObserver(syncChatState)
        chatObserver.observe(chatWindow, {
          attributes: true,
          attributeFilter: ['style'],
          childList: true,
          subtree: true,
        })
        syncChatState()

        launcherTooltip = document.createElement('div')
        launcherTooltip.className = 'lunchbot-chat-tooltip'
        launcherTooltip.setAttribute('role', 'tooltip')
        const greeting = document.createElement('span')
        greeting.textContent = "Hello, I'm "
        const name = document.createElement('span')
        name.className = 'lunchbot-chat-tooltip-name'
        name.textContent = 'LunchBot!'
        launcherTooltip.append(greeting, name)
        chatWrapper.append(launcherTooltip)
      })
      .catch((error) => {
        console.error('Failed to load n8n chat', error)
      })

    return () => {
      active = false
      chatObserver?.disconnect()
      if (chatIsOpen) unlockScroll?.()
      chatBackdrop?.remove()
      launcherTooltip?.remove()
      chat?.unmount()
    }
  }, [])

  useEffect(() => {
    if (!videoOpen) return undefined

    const html = document.documentElement
    const body = document.body
    const previousHtmlOverflow = html.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previousBodyPaddingRight = body.style.paddingRight
    const previousFocus = document.activeElement
    const scrollbarWidth = window.innerWidth - html.clientWidth

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setVideoOpen(false)
    }

    lenisRef.current?.stop()
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`
    document.addEventListener('keydown', closeOnEscape)
    closeVideoButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      lenisRef.current?.start()
      html.style.overflow = previousHtmlOverflow
      body.style.overflow = previousBodyOverflow
      body.style.paddingRight = previousBodyPaddingRight
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [videoOpen])

  const closeVideoPreview = () => {
    setVideoOpen(false)
    updateDragProgress(0)
    sliderRef.current?.focus()
  }

  return (
    <section id="home" className="relative bg-white">
      <div
        data-parallax
        className="pointer-events-none absolute right-[-8%] top-10 h-[34rem] w-[34rem] rounded-full bg-brand-light/70 blur-3xl"
      />
      <Floaters
        items={[
          { emoji: '🍱', pos: 'left-[4%] top-[12%]', size: 'text-4xl', speed: 0.5, rotate: 120, x: 40 },
          { emoji: '🍛', pos: 'right-[6%] top-[8%]', size: 'text-4xl', speed: 0.7, rotate: -90, x: -40 },
          { emoji: '🥘', pos: 'left-[46%] bottom-[6%]', size: 'text-3xl', speed: 0.4, rotate: 80, x: 30, hide: 'hidden lg:block' },
          { emoji: '🫓', pos: 'right-[2%] bottom-[30%]', size: 'text-3xl', speed: -0.4, rotate: 140, x: -30, hide: 'hidden sm:block' },
        ]}
      />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-12 sm:px-5 sm:py-14 md:px-8 lg:grid-cols-2 lg:py-20">
        <div>
          <span
            data-hero="item"
            className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1.5 text-[11px] font-semibold text-brand-hover sm:px-4 sm:text-xs"
          >
            ⚡ Fast · Fresh · Reliable
          </span>
          <h1 data-hero="item" className="mt-5 text-[2rem] leading-[1.15] sm:mt-6 sm:text-5xl lg:text-6xl">
            Delicious Food,
            <span className="block text-brand">Delivered Fast</span>
            To Your Door
          </h1>
          <p data-hero="item" className="mt-4 max-w-md text-sm leading-relaxed text-ink sm:mt-6 sm:text-base">
            Craving something tasty? LUNCHBOX brings your favorite meals hot, fresh and right on time.
          </p>
          <div data-hero="item" className="mt-6 flex flex-col items-stretch gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center sm:mt-8">
            <a href="#menu" className="btn-primary justify-center px-6 py-3.5">
              Order Now
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <div
              ref={sliderRef}
              role="slider"
              tabIndex={0}
              aria-label="Drag the play button to open the video preview"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(dragProgress)}
              aria-valuetext={dragProgress === 100 ? 'Video preview opened' : `${Math.round(dragProgress)}% complete`}
              onKeyDown={handleSliderKeyDown}
              onPointerMove={(event) => {
                if (isDragging.current) updateFromPointer(event.clientX)
              }}
              onPointerUp={finishSliderDrag}
              onPointerCancel={finishSliderDrag}
              className="relative flex h-12 w-full max-w-[16rem] items-center touch-none select-none overflow-hidden rounded-full border border-brand/40 bg-white/70 text-sm font-medium text-charcoal shadow-[0_6px_18px_rgba(249,115,22,0.12)] backdrop-blur outline-none transition focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 h-full w-full origin-left rounded-full bg-brand will-change-transform"
                style={{ transform: `scaleX(${dragProgress / 100})` }}
              />
              <span className={`pointer-events-none absolute inset-y-0 left-12 right-3 z-10 flex items-center justify-start pl-2 transition-colors duration-150 ${dragProgress >= 25 ? 'text-white' : 'text-charcoal'}`}>
                {dragProgress > 0 ? 'Keep sliding...' : 'Drag to watch video'}
                <ArrowRight className="ml-1 h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
              <span
                aria-hidden="true"
                onPointerDown={startSliderDrag}
                className="absolute top-0.5 z-20 grid h-10 w-10 touch-none place-items-center rounded-full bg-brand text-white shadow-soft"
                style={{ left: `${sliderHandleLeft}px`, transform: 'translateX(-50%)' }}
              >
                <Play className="h-4 w-4 fill-current" />
              </span>
            </div>
          </div>
          <div data-hero="item" className="mt-8 flex items-center gap-3 sm:mt-10 sm:gap-4">
            <div className="flex shrink-0 -space-x-2.5 sm:-space-x-3">
              {avatars.map((src, i) => (
                <Img
                  key={i}
                  src={src}
                  alt="Happy customer"
                  fallback="🙂"
                  className="h-9 w-9 rounded-full border-2 border-white !text-lg sm:h-11 sm:w-11 sm:!text-xl"
                />
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-charcoal sm:text-sm">10K+ Happy Customers</p>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} />
                  ))}
                </div>
                <span className="text-xs font-medium text-ink">(4.8)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg px-1 sm:px-0">
          <div
            data-hero="image"
            className="relative aspect-[4/5] rounded-[2rem] bg-brand-light shadow-[inset_0_0_32px_rgba(249,115,22,0.28)] sm:rounded-[3rem]"
          >
            <Img
              src={lunchboxLogo}
              alt="Lunchbox logo"
              fallback="🥗"
              className="h-full w-full !object-contain p-6 sm:p-12"
            />
          </div>
          <div data-move data-speed="0.35" data-x="-30" className="absolute -left-1 bottom-12 sm:-left-10 sm:bottom-16">
            <div data-hero="float" className="flex items-center gap-2 rounded-2xl border border-brand/20 bg-white px-3 py-2.5 shadow-[0_10px_24px_rgba(31,41,55,0.18)] sm:gap-3 sm:px-4 sm:py-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-light text-base sm:h-10 sm:w-10 sm:text-lg">🛵</span>
              <div>
                <p className="text-[10px] text-ink sm:text-[11px]">Delivery Time</p>
                <p className="text-xs font-semibold text-charcoal sm:text-sm">20–30 mins</p>
              </div>
            </div>
          </div>
          <div data-move data-speed="-0.25" data-x="30" className="absolute -right-1 bottom-1 sm:-right-6 sm:bottom-2">
            <div data-hero="float" className="flex items-center gap-2 rounded-2xl border border-brand/20 bg-white px-3 py-2.5 shadow-[0_10px_24px_rgba(31,41,55,0.18)] sm:gap-3 sm:px-4 sm:py-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-light text-xl sm:h-12 sm:w-12 sm:text-2xl">🍝</span>
              <div>
                <p className="text-xs font-bold text-brand sm:text-sm">50% OFF</p>
                <p className="text-[10px] text-ink sm:text-[11px]">On Your First Order</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {videoOpen && createPortal(
        <div
          className="fixed inset-0 z-[10001] flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeVideoPreview()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lunchbox-video-title"
            className="w-full max-w-3xl overflow-hidden rounded-3xl border border-brand/20 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="eyebrow">LUNCHBOX</p>
                <h2 id="lunchbox-video-title" className="mt-1 font-body text-lg font-bold text-charcoal sm:text-xl">
                  A taste of home, delivered
                </h2>
              </div>
              <button
                ref={closeVideoButtonRef}
                type="button"
                onClick={closeVideoPreview}
                aria-label="Close video preview"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-light text-charcoal transition hover:bg-brand hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mx-5 mb-5 grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-brand-light to-[#f6c68f] p-6 text-center sm:mx-6 sm:mb-6">
              <div>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-soft">
                  <Play className="h-7 w-7 fill-current" aria-hidden="true" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-hover">Video preview</p>
                <p className="mt-2 text-sm font-semibold text-charcoal sm:text-base">
                  Your LunchBox video will appear here.
                </p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
