'use client'

import { useEffect } from 'react'
import { useInteractionSound } from '@/lib/use-interaction-sound'

export function ClickSound() {
  const play = useInteractionSound()
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest('button, a[href], summary, [role="tab"]')) play('click')
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [play])
  return null
}
