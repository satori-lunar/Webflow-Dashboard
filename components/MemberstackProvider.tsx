'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import Script from 'next/script'
import { MemberstackUser } from '@/lib/memberstack'

interface MemberstackContextType {
  user: MemberstackUser | null
  loading: boolean
  isAuthenticated: boolean
}

const MemberstackContext = createContext<MemberstackContextType>({
  user: null,
  loading: true,
  isAuthenticated: false
})

export const useMemberstack = () => useContext(MemberstackContext)

export default function MemberstackProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MemberstackUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for authenticated user on mount
    const checkAuth = async () => {
      if (typeof window !== 'undefined' && (window as any).$memberstackDom) {
        try {
          const member = await (window as any).$memberstackDom.getCurrentMember()
          if (member.data) {
            setUser(member.data)
          }
        } catch (error) {
          console.error('Error checking auth:', error)
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }

    // Wait for Memberstack to load
    const interval = setInterval(() => {
      if ((window as any).$memberstackDom) {
        clearInterval(interval)
        checkAuth()
      }
    }, 100)

    return () => clearInterval(interval)
  }, [])

  const publicKey = process.env.NEXT_PUBLIC_MEMBERSTACK_PUBLIC_KEY

  return (
    <>
      {publicKey && (
        <Script
          src="https://api.memberstack.com/static/memberstack.js?custom"
          data-memberstack-id={publicKey}
          strategy="afterInteractive"
        />
      )}
      <MemberstackContext.Provider value={{ user, loading, isAuthenticated: !!user }}>
        {children}
      </MemberstackContext.Provider>
    </>
  )
}
