import { categories } from '../data/categories'

// '2026-12' → only expenses from December 2026
export function filterByMonth(expenses, month) {
  return expenses.filter((expense) => expense.expense_date.startsWith(month))
}

export function getTotal(expenses) {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

// Total per category, highest first, empty categories removed
export function getTotalsByCategory(expenses) {
  return categories
    .map((category) => ({
      ...category,
      total: getTotal(expenses.filter((e) => e.category_id === category.category_id)),
    }))
    .filter((category) => category.total > 0)
    .sort((a, b) => b.total - a.total)
}