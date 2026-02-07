'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/sidebar'
import DashboardModule from '@/components/modules/dashboard'
import POPModule from '@/components/modules/pop'
import POSModule from '@/components/modules/pos'

export default function DashboardPage() {
  const router = useRouter()
  const [activeModule, setActiveModule] = useState<'dashboard' | 'pop' | 'pos'>('dashboard')
  const [user, setUser] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (!loggedInUser) {
      router.push('/signin')
      return
    }
    setUser(loggedInUser)
    setIsLoading(false)
  }, [router])

  if (isLoading || !user) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} userName={user} />

      <main className="flex-1 overflow-auto">
        {activeModule === 'dashboard' && <DashboardModule />}
        {activeModule === 'pop' && <POPModule />}
        {activeModule === 'pos' && <POSModule />}
      </main>
    </div>
  )
}
