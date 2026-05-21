import { useEffect, useMemo, useState } from 'react'
import './MoneyRain.css'

const VARIANTS = ['💵', '💸', '💰']
const MOBILE_BILL_COUNT = 14
const DESKTOP_BILL_COUNT = 28

function getBillCount() {
  if (typeof window === 'undefined') return DESKTOP_BILL_COUNT
  return window.matchMedia('(max-width: 767px)').matches
    ? MOBILE_BILL_COUNT
    : DESKTOP_BILL_COUNT
}

function createBills(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${Math.random() * 100}%`,
    delay: `${-(Math.random() * 24).toFixed(2)}s`,
    duration: `${(14 + Math.random() * 10).toFixed(2)}s`,
    size: `${(1.75 + Math.random() * 1.5).toFixed(2)}rem`,
    rotation: `${Math.floor(Math.random() * 360)}deg`,
    drift: `${(-24 + Math.random() * 48).toFixed(0)}px`,
    variant: VARIANTS[index % VARIANTS.length],
    opacity: (0.22 + Math.random() * 0.28).toFixed(2),
  }))
}

export function MoneyRain() {
  const [billCount, setBillCount] = useState(getBillCount)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const syncCount = () => {
      setBillCount(media.matches ? MOBILE_BILL_COUNT : DESKTOP_BILL_COUNT)
    }

    syncCount()
    media.addEventListener('change', syncCount)
    return () => media.removeEventListener('change', syncCount)
  }, [])

  const bills = useMemo(() => createBills(billCount), [billCount])

  return (
    <div className="money-rain" aria-hidden="true">
      {bills.map((bill) => (
        <span
          key={bill.id}
          className="money-bill"
          style={{
            '--left': bill.left,
            '--delay': bill.delay,
            '--duration': bill.duration,
            '--size': bill.size,
            '--rotation': bill.rotation,
            '--drift': bill.drift,
            '--opacity': bill.opacity,
          }}
        >
          {bill.variant}
        </span>
      ))}
    </div>
  )
}
