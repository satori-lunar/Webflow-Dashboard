// Memberstack Integration

export interface MemberstackUser {
  id: string
  email: string
  customFields?: {
    name?: string
    avatar?: string
    [key: string]: any
  }
}

export interface MemberstackConfig {
  publicKey: string
}

// Initialize Memberstack
export const initMemberstack = (config: MemberstackConfig) => {
  if (typeof window !== 'undefined') {
    // Memberstack will be loaded via script tag
    // This function can be used to configure Memberstack options
    console.log('Memberstack initialized with public key:', config.publicKey)
  }
}

// Get current member
export const getCurrentMember = async (): Promise<MemberstackUser | null> => {
  if (typeof window !== 'undefined' && (window as any).$memberstackDom) {
    try {
      const member = await (window as any).$memberstackDom.getCurrentMember()
      return member.data
    } catch (error) {
      console.error('Error getting current member:', error)
      return null
    }
  }
  return null
}

// Sign up
export const signUp = async (email: string, password: string) => {
  if (typeof window !== 'undefined' && (window as any).$memberstackDom) {
    try {
      const member = await (window as any).$memberstackDom.signupMemberEmailPassword({
        email,
        password
      })
      return member.data
    } catch (error) {
      console.error('Error signing up:', error)
      throw error
    }
  }
}

// Log in
export const login = async (email: string, password: string) => {
  if (typeof window !== 'undefined' && (window as any).$memberstackDom) {
    try {
      const member = await (window as any).$memberstackDom.loginMemberEmailPassword({
        email,
        password
      })
      return member.data
    } catch (error) {
      console.error('Error logging in:', error)
      throw error
    }
  }
}

// Log out
export const logout = async () => {
  if (typeof window !== 'undefined' && (window as any).$memberstackDom) {
    try {
      await (window as any).$memberstackDom.logout()
    } catch (error) {
      console.error('Error logging out:', error)
      throw error
    }
  }
}

// Update member profile
export const updateMemberProfile = async (customFields: any) => {
  if (typeof window !== 'undefined' && (window as any).$memberstackDom) {
    try {
      const member = await (window as any).$memberstackDom.updateMember({
        customFields
      })
      return member.data
    } catch (error) {
      console.error('Error updating member profile:', error)
      throw error
    }
  }
}
