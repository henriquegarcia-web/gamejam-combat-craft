'use client'

import React, { createContext, useContext, useState } from 'react'

import { GAME_V1_MENUS_DATA, IMenu } from '@/utils/constants/game'

interface INavigationContextData {
  activeMenu: IMenu
  handleActiveMenu: (menu: IMenu) => void
}

export const NavigationContext = createContext<INavigationContextData>(
  {} as INavigationContextData
)

export const NavigationProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [activeMenu, setActiveMenu] = useState<IMenu>(GAME_V1_MENUS_DATA[0])

  const handleActiveMenu = (menu: IMenu) => setActiveMenu(menu)

  const value: INavigationContextData = {
    activeMenu,
    handleActiveMenu
  }

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) {
    throw new Error('useNavigation deve ser usado dentro de NavigationProvider')
  }
  return context
}
