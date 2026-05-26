import React, { useEffect, useMemo, useState } from 'react'
import styles from './CookieBanner.module.css'

/**
 * @module CookieBanner
 */

/** localStorage key used to persist consent. */
const COOKIE_KEY = 'wam_cookie_consent_v1'
/** Schema version — bump to re-prompt users after a policy change. */
const CONSENT_VERSION = 1

const cookieConfig = [
  {
    key: 'necessary',
    title: 'Necessary cookies',
    description: 'Required for basic site functionality and secure gameplay session.',
    provider: 'First-party',
    retention: 'Session'
  },
  {
    key: 'analytics',
    title: 'Analytics cookies',
    description: 'Help us understand usage and improve the game experience.',
    provider: 'First-party',
    retention: '6 months'
  }
]

const defaultPrefs = {
  necessary: true,
  analytics: false
}

/**
 * GDPR-compliant cookie consent banner.
 *
 * On mount it reads `localStorage` for a versioned consent record.
 * If no valid record is found the banner is shown. The user can accept all,
 * reject non-essential cookies, or configure categories individually.
 *
 * Consent is stored under {@link COOKIE_KEY} with the structure:
 * `{ version, necessary, analytics, timestamp }`.
 *
 * @returns {JSX.Element|null} The banner dialog, or `null` when consent is already saved.
 *
 * @example
 * // Place once at the top level so it overlays all screens.
 * <CookieBanner />
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [prefs, setPrefs] = useState(defaultPrefs)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COOKIE_KEY)
      if (!raw) {
        setOpen(true)
        return
      }
      const parsed = JSON.parse(raw)
      if (parsed?.version !== CONSENT_VERSION) {
        setOpen(true)
        return
      }
      setPrefs({
        necessary: true,
        analytics: Boolean(parsed.analytics)
      })
      setOpen(false)
    } catch {
      setOpen(true)
    }
  }, [])

  const consentSummary = useMemo(() => {
    return prefs.analytics ? 'Analytics enabled' : 'Analytics disabled'
  }, [prefs.analytics])

  const saveConsent = (next) => {
    const payload = {
      version: CONSENT_VERSION,
      necessary: true,
      analytics: Boolean(next.analytics),
      timestamp: new Date().toISOString()
    }
    localStorage.setItem(COOKIE_KEY, JSON.stringify(payload))
    setPrefs({
      necessary: true,
      analytics: Boolean(next.analytics)
    })
    setOpen(false)
  }

  const acceptAll = () => saveConsent({ ...prefs, analytics: true })
  const rejectAll = () => saveConsent({ ...prefs, analytics: false })
  const saveCustom = () => saveConsent(prefs)

  if (!open) return null

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <div className={styles.banner}>
        <div className={styles.header}>
          <h2 id="cookie-title">Cookie settings</h2>
          <p className={styles.subtitle}>
            We use cookies to keep the game running and (with your consent) to improve gameplay.
          </p>
        </div>

        <div className={styles.summary}>
          <span className={styles.badge}>GDPR</span>
          <span>{consentSummary}</span>
        </div>

        <button
          type="button"
          className={styles.toggle}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Hide details' : 'Show details'}
        </button>

        {expanded && (
          <div className={styles.details}>
            {cookieConfig.map((item) => (
              <div key={item.key} className={styles.row}>
                <div>
                  <div className={styles.rowTitle}>{item.title}</div>
                  <div className={styles.rowDesc}>{item.description}</div>
                  <div className={styles.meta}>
                    Provider: {item.provider} • Retention: {item.retention}
                  </div>
                </div>
                {item.key === 'analytics' ? (
                  <label className={styles.switch}>
                    <input
                      type="checkbox"
                      checked={prefs.analytics}
                      onChange={(event) =>
                        setPrefs((prev) => ({
                          ...prev,
                          analytics: event.target.checked
                        }))
                      }
                    />
                    <span>Allow</span>
                  </label>
                ) : (
                  <span className={styles.locked}>Always on</span>
                )}
              </div>
            ))}
            <a className={styles.link} href="/PRIVACY_POLICY.md" target="_blank" rel="noreferrer">
              Read the Privacy Policy
            </a>
          </div>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={rejectAll}>
            Reject non-essential
          </button>
          <button type="button" className={styles.secondary} onClick={saveCustom}>
            Save preferences
          </button>
          <button type="button" className={styles.primary} onClick={acceptAll}>
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
