'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  activeModule: 'dashboard' | 'pop' | 'pos'
  onModuleChange: (module: 'dashboard' | 'pop' | 'pos') => void
  userName: string
}

export default function Sidebar({ activeModule, onModuleChange, userName }: SidebarProps) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    router.push('/')
  }

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '📊',
      description: 'Analytics & Profits',
    },
    {
      id: 'pop',
      label: 'Product Management',
      icon: '📦',
      description: 'Add Products',
    },
    {
      id: 'pos',
      label: 'Point of Sale',
      icon: '🛒',
      description: 'Checkout & Sales',
    },
  ]

  return (
    <aside className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">ScanPoint</h2>
            <p className="text-xs text-muted-foreground">POS System</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModuleChange(item.id as 'dashboard' | 'pop' | 'pos')}
            className={`w-full p-4 rounded-lg transition-all text-left ${
              activeModule === item.id
                ? 'bg-primary text-primary-foreground shadow-lg'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-semibold">{item.label}</div>
                <div className={`text-xs ${activeModule === item.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {item.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border space-y-3">
        <div className="px-2 py-2 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground">Logged in as</p>
          <p className="font-semibold text-foreground truncate">{userName}</p>
        </div>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full border-border text-foreground hover:bg-destructive hover:text-destructive-foreground bg-transparent"
        >
          Logout
        </Button>
      </div>
    </aside>
  )
}
