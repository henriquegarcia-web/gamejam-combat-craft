import React, { createContext, useCallback, useContext, useState } from 'react'

import { GAME_RESOURCES, AnyItem, CraftingRecipe, Tier } from '@/utils'

interface ICraftingCatalogContextData {
  currentResourcesData: AnyItem[]
  recipes: CraftingRecipe[]

  addNewItem: (item: AnyItem, recipeInputs?: string[]) => AnyItem
  findRecipe: (inputs: string[]) => AnyItem | null
}

export const CraftingCatalogContext =
  createContext<ICraftingCatalogContextData>({} as ICraftingCatalogContextData)

// =======================================
// ==== Provider
// =======================================

export const CraftingCatalogProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [currentResourcesData, setCurrentResourcesData] =
    useState<AnyItem[]>(GAME_RESOURCES)

  const [recipes, setRecipes] = useState<CraftingRecipe[]>([])

  /**
   * Cria um novo item e registra a receita (se existir inputs)
   */
  const addNewItem = useCallback(
    (item: AnyItem, recipeInputs?: string[]): AnyItem => {
      setCurrentResourcesData((prev) => [...prev, item])

      if (recipeInputs && recipeInputs.length > 0) {
        const recipe: CraftingRecipe = {
          id: `${recipeInputs.sort().join('+')}=>${item.id}`,
          inputs: [...recipeInputs].sort(),
          outputId: item.id,
          createdAt: Date.now()
        }
        setRecipes((prev) => [...prev, recipe])
      }

      return item
    },
    []
  )

  /**
   * Busca se já existe um craft registrado com os mesmos inputs
   */
  const findRecipe = useCallback(
    (inputs: string[]): AnyItem | null => {
      const normalized = [...inputs].sort()
      const recipe = recipes.find(
        (r) =>
          r.inputs.length === normalized.length &&
          r.inputs.every((id, i) => id === normalized[i])
      )

      if (!recipe) return null
      return currentResourcesData.find((i) => i.id === recipe.outputId) || null
    },
    [recipes, currentResourcesData]
  )

  const value: ICraftingCatalogContextData = {
    currentResourcesData,
    recipes,
    addNewItem,
    findRecipe
  }

  return (
    <CraftingCatalogContext.Provider value={value}>
      {children}
    </CraftingCatalogContext.Provider>
  )
}

// =======================================
// ==== Hook de acesso
// =======================================

export function useCraftingCatalog() {
  const context = useContext(CraftingCatalogContext)
  if (!context) {
    throw new Error(
      'useCraftingCatalog deve ser usado dentro de CraftingCatalogProvider'
    )
  }
  return context
}
