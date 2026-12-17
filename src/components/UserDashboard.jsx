import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  Bike,
  Camera,
  CheckCircle2,
  CreditCard,
  ChevronDown,
  Clock3,
  Grid2X2,
  HelpCircle,
  Home,
  MapPin,
  MapPinned,
  Navigation,
  PackageCheck,
  Plus,
  LogOut,
  RotateCcw,
  Repeat2,
  Search,
  ShoppingBag,
  Star,
  TrendingUp,
  UtensilsCrossed,
} from 'lucide-react'
import ProfileAvatar from './ProfileAvatar.jsx'
import formatINR from '../lib/formatINR.js'

const categories = ['All', 'Pizza', 'Desserts', 'Beverages']

const foods = [
  { name: 'Truffle Mushroom Pizza', category: 'Pizza', description: 'Creamy truffle sauce and roasted mushrooms.', price: 449, rating: 4.8, image: 'photo-1579751626657-72bc17010498', emoji: '🍕' },
  { name: 'Crispy Chicken Bowl', category: 'Bowls', description: 'Crispy chicken, greens and sesame rice.', price: 349, rating: 4.9, image: 'photo-1547592180-85f173990554', emoji: '🥗' },
  { name: 'Salmon Sushi Set', category: 'Beverages', description: 'Fresh salmon rolls with ginger and wasabi.', price: 699, rating: 4.8, image: 'photo-1579871494447-9811cf80d66c', emoji: '🍣' },
  { name: 'Chocolate Lava Cake', category: 'Desserts', description: 'Warm chocolate cake with a gooey center.', price: 199, rating: 4.7, image: 'photo-1624353365286-3f8d62daad51', emoji: '🍰' },
  { name: 'Margherita Pizza', category: 'Pizza', description: 'Basil, mozzarella and ripe tomatoes.', price: 299, rating: 4.8, image: 'photo-1574071318508-1cdbab80d002', emoji: '🍕' },
  { name: 'Green Power Bowl', category: 'Bowls', description: 'Avocado, chickpeas and fresh seasonal greens.', price: 249, rating: 4.6, image: 'photo-1512621776951-a57141f2eefd', emoji: '🥬' },
  { name: 'Berry Cheesecake', category: 'Desserts', description: 'Silky cheesecake topped with fresh berries.', price: 249, rating: 4.8, image: 'photo-1565958011703-44f9829ba187', emoji: '🍰' },
  { name: 'Tuna Poke Bowl', category: 'Bowls', description: 'Ahi tuna, edamame and sushi rice.', price: 499, rating: 4.9, image: 'photo-1547592180-85f173990554', emoji: '🍚' },
]

const statusCards = [
  { label: 'Preparing', count: '02', detail: 'Orders in the kitchen', icon: Clock3, accent: 'orange', illustration: '♨️' },
  { label: 'Out for Delivery', count: '01', detail: 'Rider is on the way', icon: Bike, accent: 'blue', illustration: '🛵' },
  { label: 'Delivered Today', count: '14', detail: 'Meals enjoyed today', icon: PackageCheck, accent: 'green', illustration: '🛍️' },
]

const recentOrders = [
  { date: 'Today, 12:42 PM', restaurant: 'LUNCHBOX Kitchen', item: 'Crispy Chicken Bowl', price: 349, status: 'On the way' },
  { date: 'Yesterday, 7:18 PM', restaurant: 'LUNCHBOX Kitchen', item: 'Truffle Mushroom Pizza', price: 449, status: 'Delivered' },
  { date: 'Oct 22, 1:05 PM', restaurant: 'Sushi House', item: 'Salmon Sushi Set', price: 699, status: 'Delivered' },
]

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`
const deliveryFee = 49

function LogoMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white shadow-soft">
        <UtensilsCrossed className="h-5 w-5" />
      </span>
      <span className="font-display text-xl tracking-wide text-charcoal">LUNCHBOX</span>
    </div>
  )
}

function MiniMap({ large = false }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-[#e6edf0] ${large ? 'h-64' : 'h-48'}`}>
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(28deg, transparent 47%, #c5d2d3 48%, #c5d2d3 50%, transparent 51%), linear-gradient(112deg, transparent 44%, #d2dddd 45%, #d2dddd 47%, transparent 48%), linear-gradient(#d7e1df 1px, transparent 1px), linear-gradient(90deg, #d7e1df 1px, transparent 1px)', backgroundSize: '100% 100%, 100% 100%, 45px 45px, 45px 45px' }} />
      <svg viewBox="0 0 480 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M25 214 C100 210, 115 148, 185 157 S260 209, 305 147 S372 54, 460 72" fill="none" stroke="#f97316" strokeWidth="7" strokeLinecap="round" strokeDasharray="9 10" />
        <path d="M25 214 C100 210, 115 148, 185 157 S260 209, 305 147 S372 54, 460 72" fill="none" stroke="#fff7ed" strokeWidth="2" strokeLinecap="round" strokeDasharray="9 10" />
      </svg>
      <span className="absolute bottom-8 left-5 grid h-9 w-9 place-items-center rounded-full bg-white text-brand shadow-lg"><MapPin className="h-5 w-5 fill-brand" /></span>
      <span className="absolute right-8 top-10 grid h-10 w-10 place-items-center rounded-full bg-blue-500 text-white shadow-lg ring-4 ring-blue-500/20"><Bike className="h-5 w-5" /></span>
      <span className="absolute left-[46%] top-[48%] h-3 w-3 rounded-full bg-brand ring-4 ring-white/80" />
      {large && <span className="absolute bottom-4 right-4 rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold text-ink shadow backdrop-blur">Live route</span>}
    </div>
  )
}

export default function UserDashboard({ user, onExit, exitError, signingOut }) {
  const [activeNav, setActiveNav] = useState('Home')
  const [activeCategory, setActiveCategory] = useState('All')
  const [foodSearch, setFoodSearch] = useState('')
  const [cart, setCart] = useState([])
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [address, setAddress] = useState('')
  const [addresses, setAddresses] = useState([])
  const [addressForm, setAddressForm] = useState({ street: '', city: '', pincode: '', tag: 'Home' })
  const [paymentMethods, setPaymentMethods] = useState([])
  const [newPayment, setNewPayment] = useState('')
  const [returnRequested, setReturnRequested] = useState([])
  const [formMessage, setFormMessage] = useState('')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('lunchbox-theme') === 'dark')
  const [profileOpen, setProfileOpen] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [profileName, setProfileName] = useState(user?.name || '')
  const [profileImage, setProfileImage] = useState('')
  const fileInputRef = useRef(null)
  const displayName = profileName || user?.name || 'Food explorer'
  const avatarPhotoURL = profileImage || user?.photoURL

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', darkMode)
    localStorage.setItem('lunchbox-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const visibleFoods = useMemo(() => foods.filter((food) => {
    const matchesCategory = activeCategory === 'All' || food.category === activeCategory
    const matchesSearch = !foodSearch || `${food.name} ${food.category}`.toLowerCase().includes(foodSearch.toLowerCase())
    return matchesCategory && matchesSearch
  }), [activeCategory, foodSearch])

  const addToCart = (food) => setCart((items) => [...items, food])
  const cartTotal = cart.reduce((total, food) => total + food.price, 0)

  const saveProfileName = () => {
    const nextName = profileName.trim()
    if (!nextName) return
    setProfileName(nextName)
    setEditingName(false)
  }

  const saveAddress = (event) => {
    event.preventDefault()
    if (!addressForm.street.trim() || !addressForm.city.trim() || !/^\d{6}$/.test(addressForm.pincode)) {
      setFormMessage('Enter a street, city, and valid 6-digit pincode.')
      return
    }
    const saved = { ...addressForm, id: Date.now(), isDefault: addresses.length === 0 }
    setAddresses((items) => [...items, saved])
    setAddressForm({ street: '', city: '', pincode: '', tag: 'Home' })
    setFormMessage('Address saved successfully.')
  }

  const setDefaultAddress = (id) => {
    setAddresses((items) => items.map((item) => ({ ...item, isDefault: item.id === id })))
    setFormMessage('Default address updated.')
  }

  const addPaymentMethod = (event) => {
    event.preventDefault()
    const value = newPayment.trim()
    if (!value) {
      setFormMessage('Enter a card reference or UPI ID.')
      return
    }
    setPaymentMethods((items) => [...items, { id: Date.now(), label: value, type: value.includes('@') ? 'UPI' : 'Card' }])
    setNewPayment('')
    setFormMessage('Payment method added successfully.')
  }

  const handleProfileImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      const image = typeof reader.result === 'string' ? reader.result : ''
      if (!image) return
      setProfileImage(image)
    }

    reader.readAsDataURL(file)
  }

  const foodCards = visibleFoods.map((food) => (
    <article key={food.name} className="group overflow-hidden rounded-3xl bg-white/80 p-3 shadow-[0_10px_25px_rgba(31,41,55,0.05)] transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(31,41,55,0.1)]">
      <div className="relative overflow-hidden rounded-2xl">
        <img src={imageUrl(food.image)} alt={food.name} className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-bold text-charcoal"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{food.rating}</span>
      </div>
      <div className="p-2">
        <h3 className="mt-1 text-sm font-bold">{food.name}</h3>
        <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-ink/55">{food.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-bold">{formatINR(food.price)}</span>
          <button type="button" onClick={() => addToCart(food)} className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand to-brand-hover px-3 py-2 text-[10px] font-bold text-white transition hover:shadow-soft"><Plus className="h-3 w-3" /> Add to Cart</button>
        </div>
      </div>
    </article>
  ))

  const sectionHeading = {
    Menu: ['Order food', 'Search the menu and add your favorites to your order.'],
    Orders: ['Orders & payment', 'Review your order, choose your address, and pay securely.'],
    Track: ['Track your order', 'Follow your delivery in real time on the map.'],
    Analytics: ['Spending overview', 'Keep track of your orders and monthly food budget.'],
    Returns: ['Returns & cancellations', 'Request a refund for eligible deliveries within 24 hours.'],
    Addresses: ['Saved addresses', 'Add, edit, and select your default delivery location.'],
    Payments: ['Payment & checkout', 'Manage payment methods and review your transactions.'],
  }[activeNav]

  return (
    <div className="dashboard-shell min-h-screen bg-[#F7F6F3] text-charcoal">
      <header className="sticky top-0 z-30 border-b border-white/80 bg-[#F7F6F3]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center gap-5 px-5 py-4 lg:px-8">
          <LogoMark />
          <div className="ml-auto flex items-center gap-3">
            <label className="hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-ink/50 shadow-[inset_0_1px_5px_rgba(31,41,55,0.05)] sm:flex">
              <Search className="h-4 w-4" />
              <input value={foodSearch} onChange={(event) => setFoodSearch(event.target.value)} placeholder="Search food" className="w-28 bg-transparent text-xs text-charcoal outline-none placeholder:text-ink/50" />
            </label>
            <button type="button" aria-label="Notifications" className="relative rounded-full bg-white p-3 text-ink/70 shadow-sm transition hover:text-brand">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand" />
            </button>
            <div className="relative">
            <button type="button" onClick={() => setProfileOpen((value) => !value)} aria-expanded={profileOpen} className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-sm">
              <ProfileAvatar name={displayName} photoURL={avatarPhotoURL} className="h-8 w-8 text-sm" />
              <span className="hidden text-left sm:block"><span className="block text-xs font-bold">{displayName}</span><span className="block text-[10px] text-ink/55">{user?.email || 'Food explorer'}</span></span>
              <ChevronDown className="hidden h-4 w-4 text-ink/50 sm:block" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-72 rounded-3xl border border-beige/70 bg-white p-4 text-charcoal shadow-2xl">
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="group relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-brand-light text-lg font-bold text-brand-hover" aria-label="Change profile picture">
                    <ProfileAvatar name={displayName} photoURL={avatarPhotoURL} className="h-full w-full text-lg" />
                    <span className="absolute inset-0 hidden place-items-center bg-charcoal/60 text-white group-hover:grid"><Camera className="h-4 w-4" /></span>
                  </button>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleProfileImage} className="hidden" />
                  <div className="min-w-0"><p className="truncate text-sm font-bold">{displayName}</p><p className="truncate text-xs text-ink/55">{user?.email || 'No email provided'}</p></div>
                </div>
                <div className="mt-4 border-t border-beige/70 pt-4">
                  {editingName ? (
                    <div className="flex gap-2">
                      <input autoFocus value={profileName} onChange={(event) => setProfileName(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') saveProfileName() }} className="min-w-0 flex-1 rounded-xl border border-beige px-3 py-2 text-sm outline-none focus:border-brand" aria-label="Edit profile name" />
                      <button type="button" onClick={saveProfileName} className="rounded-xl bg-brand px-3 text-white" aria-label="Save name"><CheckCircle2 className="h-4 w-4" /></button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setEditingName(true)} className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition hover:bg-brand-light">Edit profile name</button>
                  )}
                  {exitError && <p className="mt-2 text-xs text-red-600" role="alert">{exitError}</p>}
                  <button type="button" onClick={onExit} disabled={signingOut} className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60"><LogOut className="h-4 w-4" /> {signingOut ? 'Signing out...' : 'Sign out'}</button>
                </div>
              </div>
            )}
            </div>
            <button
              type="button"
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={darkMode}
              onClick={() => setDarkMode((value) => !value)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${
                darkMode
                  ? 'border-charcoal bg-charcoal text-white hover:border-brand hover:text-brand-light'
                  : 'border-beige bg-white text-charcoal hover:border-brand hover:text-brand'
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {darkMode ? (
                  <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />
                ) : (
                  <>
                    <circle cx="12" cy="12" r="3.5" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
                  </>
                )}
              </svg>
              <span className="hidden xl:inline">Theme</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[5.5rem_minmax(0,1fr)_20rem]">
        <aside className="hidden border-r border-white/80 px-3 py-8 lg:block">
          <div className="sticky top-28 flex flex-col items-center gap-3">
            {[{ label: 'Home', icon: Home }, { label: 'Menu', icon: Grid2X2 }, { label: 'Track', icon: Navigation }, { label: 'Returns', icon: RotateCcw }, { label: 'Addresses', icon: MapPinned }, { label: 'Payments', icon: CreditCard }].map(({ label, icon: Icon }) => (
              <button key={label} type="button" onClick={() => setActiveNav(label)} aria-label={label} className={`grid h-12 w-12 place-items-center rounded-2xl transition ${activeNav === label ? 'bg-brand text-white shadow-soft' : 'bg-white/70 text-ink/55 hover:bg-brand-light hover:text-brand-hover'}`}>
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </aside>

        <main className="min-w-0 px-5 py-8 lg:px-8">
          {activeNav !== 'Home' && (
            <div className="mb-8">
              <p className="text-sm font-semibold text-brand-hover">LUNCHBOX dashboard</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{sectionHeading[0]}</h1>
              <p className="mt-2 text-sm text-ink/60">{sectionHeading[1]}</p>
            </div>
          )}
          {activeNav === 'Menu' && (
            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <label className="flex min-w-[16rem] flex-1 items-center gap-2 rounded-full bg-white/80 px-4 py-3 text-ink/50">
                  <Search className="h-4 w-4" />
                  <input value={foodSearch} onChange={(event) => setFoodSearch(event.target.value)} placeholder="Search meals, cuisines, or categories" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-ink/50" />
                </label>
                <div className="flex items-center gap-2 overflow-x-auto rounded-full bg-white/70 p-1">{categories.map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold transition ${activeCategory === category ? 'bg-charcoal text-white' : 'text-ink/60 hover:text-brand-hover'}`}>{category}</button>)}</div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{foodCards}</div>
            </section>
          )}
          {activeNav === 'Orders' && (
            <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
              <article className="rounded-3xl bg-white/80 p-6 shadow-card">
                <div className="flex items-center justify-between"><h2 className="text-xl font-bold">Your order</h2><span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-hover">{cart.length} items</span></div>
                {cart.length ? <div className="mt-5 space-y-3">{cart.map((food, index) => <div key={`${food.name}-${index}`} className="flex items-center justify-between rounded-2xl bg-white/70 p-3"><div><p className="text-sm font-bold">{food.name}</p><p className="text-xs text-ink/55">{food.category}</p></div><span className="text-sm font-bold">{formatINR(food.price)}</span></div>)}</div> : <p className="mt-6 rounded-2xl bg-brand-light/50 p-5 text-sm text-ink/70">Your cart is empty. Open Menu to add something delicious.</p>}
                <button type="button" onClick={() => setActiveNav('Menu')} className="mt-5 rounded-full border border-beige px-4 py-2 text-xs font-bold text-brand-hover hover:border-brand">Add more items</button>
              </article>
              <article className="rounded-3xl bg-white/80 p-6 shadow-card">
                <h2 className="text-xl font-bold">Bill & payment</h2>
                <label className="mt-5 block text-xs font-semibold text-ink/60">Delivery address<input value={address} onChange={(event) => setAddress(event.target.value)} className="mt-2 w-full rounded-2xl border border-beige bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-brand" /></label>
                <div className="mt-5 space-y-2 border-t border-beige/70 pt-4 text-sm"><div className="flex justify-between"><span className="text-ink/60">Subtotal</span><span>{formatINR(cartTotal)}</span></div><div className="flex justify-between"><span className="text-ink/60">Delivery fee</span><span>{formatINR(deliveryFee)}</span></div><div className="flex justify-between text-base font-bold"><span>Total</span><span>{formatINR(cartTotal + deliveryFee)}</span></div></div>
                <button type="button" disabled={!cart.length} onClick={() => setPaymentComplete(true)} className="mt-5 w-full rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50">{paymentComplete ? 'Payment confirmed' : 'Pay securely'}</button>
                {paymentComplete && <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-green-600"><CheckCircle2 className="h-4 w-4" /> Your order has been placed.</p>}
              </article>
            </section>
          )}
          {activeNav === 'Track' && (
            <section className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
              <article className="rounded-3xl bg-charcoal p-5 text-white shadow-card sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-brand-light">Order #LB2048</p><h2 className="mt-1 text-xl font-bold !text-white">Crispy Chicken Bowl is on the way</h2></div><span className="rounded-full bg-green-400/15 px-3 py-1.5 text-[10px] font-bold text-green-300">Live</span></div><div className="mt-5"><MiniMap large /></div></article>
              <article className="rounded-3xl bg-white/80 p-6 shadow-card"><h2 className="text-xl font-bold">Delivery updates</h2><div className="mt-6 space-y-5">{[['Order confirmed', '12:42 PM', true], ['Being prepared', '12:49 PM', true], ['Out for delivery', '1:05 PM', true], ['Delivered', 'Estimated 1:23 PM', false]].map(([label, time, complete]) => <div key={label} className="flex gap-3"><span className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full ${complete ? 'bg-brand text-white' : 'border-2 border-beige text-transparent'}`}><CheckCircle2 className="h-4 w-4" /></span><div><p className="text-sm font-bold">{label}</p><p className="text-xs text-ink/55">{time}</p></div></div>)}</div></article>
            </section>
          )}
          {activeNav === 'Returns' && (
            <section className="space-y-4">
              {[{ id: 'order-1', item: 'Crispy Chicken Bowl', date: 'Delivered today, 1:05 PM', eligible: true }, { id: 'order-2', item: 'Truffle Mushroom Pizza', date: 'Delivered 2 days ago', eligible: false }].map((order) => (
                <article key={order.id} className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white/80 p-5 shadow-card">
                  <div><p className="text-sm font-bold">{order.item}</p><p className="mt-1 text-xs text-ink/55">{order.date}</p></div>
                  {returnRequested.includes(order.id) ? <span className="rounded-full bg-green-100 px-3 py-2 text-xs font-bold text-green-700">Request submitted</span> : <button type="button" disabled={!order.eligible} onClick={() => setReturnRequested((items) => [...items, order.id])} className="rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-ink/20">Request Return/Refund</button>}
                </article>
              ))}
            </section>
          )}
          {activeNav === 'Addresses' && (
            <section className="grid gap-5 md:grid-cols-2">
              <form onSubmit={saveAddress} className="rounded-3xl bg-white/80 p-6 shadow-card"><h2 className="text-xl font-bold">Add delivery address</h2><div className="mt-5 space-y-3">{[['street', 'Street address'], ['city', 'City'], ['pincode', 'Pincode']].map(([field, label]) => <input key={field} required value={addressForm[field]} onChange={(event) => { setAddressForm((current) => ({ ...current, [field]: event.target.value })); setFormMessage('') }} placeholder={label} inputMode={field === 'pincode' ? 'numeric' : undefined} className="w-full rounded-2xl border border-beige bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-brand" />)}<select value={addressForm.tag} onChange={(event) => setAddressForm((current) => ({ ...current, tag: event.target.value }))} className="w-full rounded-2xl border border-beige bg-white px-4 py-3 text-sm text-charcoal"><option>Home</option><option>Work</option></select></div><button type="submit" className="mt-4 rounded-full bg-brand px-5 py-3 text-xs font-bold text-white hover:bg-brand-hover">Save address</button>{formMessage && <p className="mt-3 text-xs font-semibold text-brand-hover" role="status">{formMessage}</p>}</form>
              <article className="rounded-3xl bg-white/80 p-6 shadow-card"><h2 className="text-xl font-bold">Your addresses</h2><div className="mt-4 space-y-3">{addresses.map((item) => <div key={item.id} className="rounded-2xl border border-beige/70 p-4"><div className="flex items-center justify-between"><span className="text-xs font-bold text-brand-hover">{item.tag}</span>{item.isDefault ? <span className="text-[10px] font-bold text-green-600">Default</span> : <button type="button" onClick={() => setDefaultAddress(item.id)} className="text-[10px] font-bold text-brand-hover">Set default</button>}</div><p className="mt-2 text-sm font-semibold">{item.street}</p><p className="text-xs text-ink/55">{item.city} - {item.pincode}</p></div>)}</div></article>
            </section>
          )}
          {activeNav === 'Payments' && (
            <section className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
              <form onSubmit={addPaymentMethod} className="rounded-3xl bg-white/80 p-6 shadow-card"><h2 className="text-xl font-bold">Add payment method</h2><input value={newPayment} onChange={(event) => { setNewPayment(event.target.value); setFormMessage('') }} placeholder="Card ending or UPI ID" className="mt-5 w-full rounded-2xl border border-beige bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-brand" /><button type="submit" className="mt-4 rounded-full bg-brand px-5 py-3 text-xs font-bold text-white hover:bg-brand-hover">Add method</button>{formMessage && <p className="mt-3 text-xs font-semibold text-brand-hover" role="status">{formMessage}</p>}</form>
              <article className="rounded-3xl bg-white/80 p-6 shadow-card"><h2 className="text-xl font-bold">Saved payment methods</h2><div className="mt-4 space-y-3">{paymentMethods.map((method) => <div key={method.id} className="flex items-center justify-between rounded-2xl border border-beige/70 p-4"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-light text-brand"><CreditCard className="h-4 w-4" /></span><div><p className="text-sm font-bold">{method.label}</p><p className="text-xs text-ink/55">{method.type} payment</p></div></div><span className="text-xs font-bold text-green-600">Ready</span></div>)}</div><div className="mt-6 border-t border-beige/70 pt-4"><p className="text-xs font-semibold text-ink/55">Recent transaction</p><p className="mt-2 flex justify-between text-sm font-bold"><span>LUNCHBOX Kitchen</span><span>{formatINR(recentOrders[0].price)}</span></p></div></article>
            </section>
          )}
          {activeNav !== 'Home' && <div className="mt-8 rounded-3xl border border-brand/20 bg-brand-light/30 p-5"><p className="text-sm font-semibold text-brand-hover">Quick tip</p><p className="mt-1 text-sm text-ink/70">Use the sidebar to switch between menu, tracking, returns, addresses, and payment settings.</p></div>}
          {activeNav === 'Home' && (
            <>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-brand-hover">Monday, October 26, 2026</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Good afternoon, {displayName.split(' ')[0]} <span aria-hidden="true">👋</span></h1>
              <p className="mt-2 text-sm text-ink/60">Here’s what’s happening with your orders today.</p>
            </div>
            <button type="button" onClick={() => setActiveNav('Menu')} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-xs font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-hover"><Plus className="h-4 w-4" /> New Order</button>
          </div>

          <section className="grid gap-4 sm:grid-cols-3">
            {statusCards.map(({ label, count, detail, icon: Icon, accent, illustration }) => (
              <article key={label} className={`relative overflow-hidden rounded-3xl border border-white/90 bg-white/70 p-5 shadow-[inset_0_1px_10px_rgba(255,255,255,0.8),0_10px_30px_rgba(31,41,55,0.05)]`}>
                <div className={`absolute -right-6 -top-8 h-28 w-28 rounded-full ${accent === 'orange' ? 'bg-orange-100' : accent === 'blue' ? 'bg-blue-100' : 'bg-green-100'} blur-2xl`} />
                <div className="relative flex items-start justify-between">
                  <div><p className="text-xs font-semibold text-ink/60">{label}</p><p className="mt-2 text-3xl font-bold">{count}</p><p className="mt-1 text-[11px] text-ink/50">{detail}</p></div>
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${accent === 'orange' ? 'bg-orange-100 text-brand' : accent === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}><Icon className="h-5 w-5" /></span>
                </div>
                <span className="absolute bottom-3 right-5 text-4xl opacity-80 grayscale-[.15]">{illustration}</span>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-5 xl:grid-cols-[1.3fr_1fr]">
            <article className="rounded-3xl bg-charcoal p-5 text-white shadow-[0_16px_40px_rgba(31,41,55,0.16)] sm:p-6">
              <div className="flex items-start justify-between"><div><p className="text-xs font-semibold text-brand-light">Live delivery tracking</p><h2 className="mt-1 text-xl font-bold !text-white">Your order is on the way</h2></div><span className="rounded-full bg-green-400/15 px-3 py-1.5 text-[10px] font-bold text-green-300"><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-green-300" />Live</span></div>
              <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_8rem]"><MiniMap large /><div className="flex flex-row items-center justify-between rounded-2xl bg-white/10 p-4 sm:flex-col sm:items-start"><div><p className="text-xs text-white/55">Estimated arrival</p><p className="mt-1 text-3xl font-bold text-brand-light">18<span className="ml-1 text-sm font-medium">mins</span></p></div><div><p className="text-xs text-white/55">Order #LB2048</p><p className="mt-1 text-xs font-semibold">Crispy Chicken Bowl</p></div><button type="button" className="rounded-full bg-white/10 p-2 text-white transition hover:bg-brand"><ArrowUpRight className="h-4 w-4" /></button></div></div>
            </article>
            <article className="rounded-3xl bg-white/75 p-5 shadow-[inset_0_1px_10px_rgba(255,255,255,0.8),0_10px_30px_rgba(31,41,55,0.05)] sm:p-6">
              <div className="flex items-start justify-between"><div><p className="text-xs font-semibold text-ink/55">Order analytics</p><h2 className="mt-1 text-xl font-bold">Monthly spending</h2></div><span className="rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-bold text-green-600">+12.8%</span></div>
              <div className="mt-7 flex h-36 items-end gap-3 border-b border-dashed border-ink/10 px-2">{[3800, 5700, 4800, 7600, 6200, 8800, 7200].map((amount, index) => <div key={index} className="group flex flex-1 flex-col items-center gap-2"><span className="text-[9px] text-ink/50 opacity-0 transition group-hover:opacity-100">{formatINR(amount)}</span><div className={`w-full rounded-t-lg transition-all group-hover:bg-brand ${index === 5 ? 'bg-brand' : 'bg-orange-100'}`} style={{ height: `${amount / 100}%` }} /></div>)}</div>
              <div className="mt-3 flex justify-between px-1 text-[10px] text-ink/45">{['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((month) => <span key={month}>{month}</span>)}</div>
            </article>
          </section>

          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-brand-hover">For your next craving</p><h2 className="mt-1 text-2xl font-bold">Popular food items</h2></div><div className="flex items-center gap-2 overflow-x-auto rounded-full bg-white/70 p-1">{categories.map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold transition ${activeCategory === category ? 'bg-charcoal text-white' : 'text-ink/60 hover:text-brand-hover'}`}>{category}</button>)}</div></div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {visibleFoods.map((food) => <article key={food.name} className="group overflow-hidden rounded-3xl bg-white/80 p-3 shadow-[0_10px_25px_rgba(31,41,55,0.05)] transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(31,41,55,0.1)]"><div className="relative overflow-hidden rounded-2xl"><img src={imageUrl(food.image)} alt={food.name} className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-bold text-charcoal"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{food.rating}</span></div><div className="p-2"><h3 className="mt-1 text-sm font-bold">{food.name}</h3><p className="mt-1 line-clamp-2 text-[11px] leading-5 text-ink/55">{food.description}</p><div className="mt-4 flex items-center justify-between"><span className="text-base font-bold">{formatINR(food.price)}</span><button type="button" onClick={() => addToCart(food)} className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand to-brand-hover px-3 py-2 text-[10px] font-bold text-white transition hover:shadow-soft"><Plus className="h-3 w-3" /> Add to Cart</button></div></div></article>)}
            </div>
          </section>
            </>
          )}
        </main>

        <aside className="border-l border-white/80 px-5 py-8 lg:px-6">
          <div className="space-y-6 lg:sticky lg:top-28">
            <section><div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold">Recent locations</h2><button type="button" className="text-[10px] font-bold text-brand-hover">View map</button></div><MiniMap /></section>
            <section><div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold">Recent orders</h2><button type="button" className="text-[10px] font-bold text-brand-hover">See all</button></div><div className="space-y-3">{recentOrders.map((order) => <article key={`${order.date}-${order.item}`} className="rounded-2xl bg-white/75 p-3 shadow-sm"><p className="text-[10px] text-ink/45">{order.date}</p><div className="mt-2 flex items-start gap-2"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-light text-brand"><ShoppingBag className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="truncate text-xs font-bold">{order.restaurant}</p><p className="mt-0.5 truncate text-[11px] text-ink/55">{order.item}</p></div><span className="text-xs font-bold">{formatINR(order.price)}</span></div><div className="mt-3 flex items-center justify-between"><span className={`text-[10px] font-semibold ${order.status === 'On the way' ? 'text-blue-600' : 'text-green-600'}`}>{order.status}</span><button type="button" onClick={() => setActiveNav('Menu')} className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-1.5 text-[10px] font-bold text-brand-hover transition hover:bg-brand hover:text-white"><Repeat2 className="h-3 w-3" /> Reorder</button></div></article>)}</div></section>
            <section className="rounded-3xl bg-gradient-to-br from-brand to-[#fb8c47] p-5 text-white shadow-soft"><TrendingUp className="h-6 w-6" /><h2 className="mt-4 text-lg font-bold !text-white">Lunchbox rewards</h2><p className="mt-1 text-xs leading-5 text-white/80">You’re 80 points away from a free meal.</p><div className="mt-4 h-2 overflow-hidden rounded-full bg-white/30"><div className="h-full w-4/5 rounded-full bg-white" /></div><p className="mt-2 text-[10px] font-semibold text-white/80">320 / 400 points</p></section>
            <p className="text-center text-[10px] text-ink/40">{cart.length ? `${cart.length} item${cart.length > 1 ? 's' : ''} ready in your cart` : 'Fresh food, happy moments.'}</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
