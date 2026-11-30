import { useEffect, useState } from 'react'

interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>
}

export default function InstallButton() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)

  useEffect(() => {
    function handleInstallPrompt(event: Event) {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }

    function handleInstalled() {
      setInstallPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  if (!installPrompt) return null

  return (
    <button
      type="button"
      className="inline-flex min-h-12 cursor-pointer items-center rounded-full border border-line px-4 text-sm font-semibold text-accent motion-safe:transition-colors hover:border-accent hover:bg-tint"
      onClick={() => {
        void installPrompt.prompt().catch(() => {})
        setInstallPrompt(null)
      }}
    >
      Install app
    </button>
  )
}
