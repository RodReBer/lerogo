"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import BudgetRequestModal from "@/components/budget-request-modal"

interface BudgetModalContextType {
  openBudgetModal: () => void
  closeBudgetModal: () => void
}

const BudgetModalContext = createContext<BudgetModalContextType | undefined>(undefined)

export function BudgetModalProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openBudgetModal = () => setIsModalOpen(true)
  const closeBudgetModal = () => setIsModalOpen(false)

  return (
    <BudgetModalContext.Provider value={{ openBudgetModal, closeBudgetModal }}>
      {children}
      <BudgetRequestModal isOpen={isModalOpen} onClose={closeBudgetModal} />
    </BudgetModalContext.Provider>
  )
}

export function useBudgetModal() {
  const context = useContext(BudgetModalContext)
  if (context === undefined) {
    throw new Error("useBudgetModal must be used within a BudgetModalProvider")
  }
  return context
}
