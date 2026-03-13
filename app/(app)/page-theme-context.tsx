'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

const PageThemeContext = createContext({
  bg: 'white',
  setBg: (_: string) => {}
})

export function PageThemeProvider({ children }: { children: ReactNode }) {
  const [bg, setBg] = useState('white')
  return (
    <PageThemeContext.Provider value={{ bg, setBg }}>
      {children}
    </PageThemeContext.Provider>
  )
}

export const usePageTheme = () => useContext(PageThemeContext)