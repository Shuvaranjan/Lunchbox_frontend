import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import MenuShowcase from './components/MenuShowcase.jsx'
import Testimonials from './components/Testimonials.jsx'
import AppPromo from './components/AppPromo.jsx'
import Footer from './components/Footer.jsx'
import LoadingOverlay from './components/LoadingOverlay.jsx'
import UserDashboard from './components/UserDashboard.jsx'
import { lenisRef, scrollToHash } from './lib/lenisStore.js'
import { auth, signInWithFacebook, signInWithGoogle } from './firebaseConfig.js'
import { onAuthStateChanged, signOut } from 'firebase/auth'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [dashboardOpen, setDashboardOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [loadingOverlayKey, setLoadingOverlayKey] = useState(0)
  const [exitError, setExitError] = useState('')
  const [signingOut, setSigningOut] = useState(false)

  const handleExit = async () => {
    setExitError('')
    setSigningOut(true)
    try {
      await signOut(auth)
    } catch (error) {
      setExitError(error?.message || 'Could not sign out. Please try again.')
    } finally {
      setSigningOut(false)
    }
  }

  useEffect(() => {
    const handlePageShow = (event) => {
      if (event.persisted) {
        setLoadingOverlayKey((key) => key + 1)
      }
    }

    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  useEffect(() => {
    // Lenis fluid scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    // Smooth-scroll every in-page anchor (nav, buttons, footer) through Lenis
    const onAnchorClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      e.preventDefault()
      scrollToHash(a.getAttribute('href'))
    }
    document.addEventListener('click', onAnchorClick)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Section entrance animations
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return

      // Hero: staged intro on load
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero="item"]', { y: 40, opacity: 0, duration: 0.8, stagger: 0.12 })
        .from('[data-hero="image"]', { x: 60, opacity: 0, scale: 0.94, duration: 1 }, 0.2)
        .from('[data-hero="float"]', { y: 24, opacity: 0, duration: 0.7, stagger: 0.15 }, 0.8)

      // Every other section: fade/slide children in as they scroll into view
      gsap.utils.toArray('[data-reveal]').forEach((section) => {
        const items = section.querySelectorAll('[data-item]')
        gsap.from(items.length ? items : section, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.14,
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        })
      })

      // Scroll-linked moving objects: drift, sway and spin while their section is on screen
      gsap.utils.toArray('[data-move]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.3')
        const x = parseFloat(el.dataset.x || '0')
        const rotation = parseFloat(el.dataset.rotate || '0')
        const isMenuFloater = el.dataset.menuFloater === 'true'
        const trigger = isMenuFloater
          ? document.querySelector('#menu') || el.closest('section') || el.parentElement
          : el.closest('section') || el.parentElement
        gsap.fromTo(
          el,
          { y: speed * (isMenuFloater ? 300 : 220), x: -x / 2, rotation: -rotation / 2 },
          {
            y: -speed * (isMenuFloater ? 300 : 220),
            x: x / 2,
            rotation: rotation / 2,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: isMenuFloater ? 0.6 : 1,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      // Menu cards rise at slightly different rates for depth
      gsap.utils.toArray('[data-card-wrap]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30 },
          {
            y: -30,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          }
        )
      })

      // Phone mockup tilts upright as it enters
      gsap.fromTo(
        '[data-phone]',
        { rotation: 8, y: 60 },
        {
          rotation: -3,
          y: -20,
          ease: 'none',
          scrollTrigger: { trigger: '#app', start: 'top bottom', end: 'bottom 40%', scrub: 1 },
        }
      )

      // Gentle parallax on decorative blobs
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })

    return () => {
      document.removeEventListener('click', onAnchorClick)
      lenisRef.current = null
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (signedInUser) => {
      if (!signedInUser) {
        setUser(null)
        setDashboardOpen(false)
        return
      }

      setUser({
        name: signedInUser.displayName || signedInUser.email?.split('@')[0] || 'Food explorer',
        email: signedInUser.email,
        photoURL: signedInUser.photoURL || signedInUser.providerData.find((profile) => profile.photoURL)?.photoURL,
      })
      setDashboardOpen(true)
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    const handleAuthRequest = async (event) => {
      const { provider } = event.detail || {}
      const signIn = provider === 'google'
        ? signInWithGoogle
        : provider === 'facebook'
          ? signInWithFacebook
          : null

      if (!signIn) return

      try {
        const { user: signedInUser } = await signIn()
        setUser({
          name: signedInUser.displayName || signedInUser.email?.split('@')[0] || 'Food explorer',
          email: signedInUser.email,
          photoURL: signedInUser.photoURL || signedInUser.providerData.find((profile) => profile.photoURL)?.photoURL,
        })
        setDashboardOpen(true)
      } catch (error) {
        const message = error?.code === 'auth/popup-closed-by-user'
          ? 'Sign-in was cancelled.'
          : error?.message || 'Sign-in could not be completed.'
        window.dispatchEvent(new CustomEvent('lunchbox:auth-error', { detail: { message } }))
      }
    }

    window.addEventListener('lunchbox:auth-request', handleAuthRequest)
    return () => window.removeEventListener('lunchbox:auth-request', handleAuthRequest)
  }, [])

  return (
    <>
      <LoadingOverlay key={loadingOverlayKey} />
      {dashboardOpen ? (
        <UserDashboard
          user={user}
          onExit={handleExit}
          exitError={exitError}
          signingOut={signingOut}
        />
      ) : (
        <div className="overflow-x-hidden pt-[76px]">
          <Navbar />
          <main>
            <Hero />
            <Features />
            <MenuShowcase />
            <Testimonials />
            <AppPromo />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
