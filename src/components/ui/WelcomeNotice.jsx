import { useEffect, useRef, useState } from 'react'
import { business } from '../../data/business'

const storageKey = 'baba-site-notice-accepted-v1'

function hasAcceptedNotice() {
  try {
    return window.localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

export function WelcomeNotice() {
  const [isAccepted, setIsAccepted] = useState(hasAcceptedNotice)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || isAccepted) return undefined

    if (!dialog.open) dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [isAccepted])

  const acceptNotice = () => {
    try {
      window.localStorage.setItem(storageKey, 'true')
    } catch {
      // Continue for this visit if browser storage is unavailable.
    }
    setIsAccepted(true)
  }

  if (isAccepted) return null

  return (
    <dialog
      ref={dialogRef}
      className="welcome-dialog m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-white/10 bg-[#0d1625] p-6 text-center text-white shadow-2xl sm:p-10"
      onCancel={(event) => event.preventDefault()}
      aria-labelledby="welcome-notice-title"
      aria-describedby="welcome-notice-description"
    >
      <img
        src={business.logo}
        alt=""
        width="80"
        height="80"
        className="mx-auto mb-4 h-20 w-20 rounded-full bg-white p-2 object-contain shadow-[0_0_32px_rgba(231,188,105,0.2)]"
      />
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-on-primary)]">
        BABA CONSTRUCTION
      </p>
      <h1
        id="welcome-notice-title"
        className="text-2xl font-bold tracking-tight sm:text-3xl"
      >
        Welcome to Baba Construction
      </h1>
      <p
        id="welcome-notice-description"
        className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base"
      >
        This website shares general information about our work. Project details,
        prices and availability may change. Please contact us to confirm the
        latest information before making a decision. This website does not
        confirm a booking or sale.
      </p>
      <div className="mt-5 space-y-1 text-sm text-slate-300">
        <p>
          <span className="font-semibold text-white">Call us:</span>{' '}
          <a className="underline decoration-white/40 underline-offset-4 hover:text-[var(--color-accent-on-primary)]" href={`tel:${business.phone}`}>
            {business.phone}
          </a>
        </p>
        <p>
          <span className="font-semibold text-white">Email:</span>{' '}
          <a className="underline decoration-white/40 underline-offset-4 hover:text-[var(--color-accent-on-primary)]" href={`mailto:${business.email}`}>
            {business.email}
          </a>
        </p>
      </div>
      <button
        type="button"
        autoFocus
        onClick={acceptNotice}
        className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-accent-on-primary)] px-8 py-3 text-sm font-bold text-[#142f45] shadow-lg transition-colors hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        I Agree &amp; Continue
      </button>
    </dialog>
  )
}
