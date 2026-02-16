import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTransaction(tx: any) {
  return {
    id: tx._id,
    amount: tx.amount,
    status: tx.status,
    type: tx.type,
    description: tx.description,
    projectName: tx.projectId?.name || 'Direct',
    refId: tx.refId,
    timestamp: tx.timestamp
  }
}
