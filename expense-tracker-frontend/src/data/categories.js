export const categories = [
  { category_id: 1, name: 'Food', color: '#FF9F43' },
  { category_id: 2, name: 'Travel', color: '#00BAD1' },
  { category_id: 3, name: 'Shopping', color: '#FF4C51' },
  { category_id: 4, name: 'Bills', color: '#7367F0' },
  { category_id: 5, name: 'Entertainment', color: '#28C76F' },
  { category_id: 6, name: 'Health', color: '#E83E8C' },
]

export function getCategoryById(id) {
  return categories.find((category) => category.category_id === id)
}