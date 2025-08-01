"use client"

import { useState } from "react"
import { Plus, Edit, Trash2, X, Save } from "lucide-react"

export default function AdminCategoriesTab() {

  const [categories, setCategories] = useState([
    { id: "coffee", name: "Coffee", itemCount: 4, color: "#8B4513" },
    { id: "pastries", name: "Pastries", itemCount: 4, color: "#D2691E" },
    { id: "sandwiches", name: "Sandwiches", itemCount: 4, color: "#228B22" },
    { id: "desserts", name: "Desserts", itemCount: 4, color: "#DC143C" },
  ])

  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  const openModal = (item = null) => {
    setEditingItem(item)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingItem(null)
  }

  const handleSave = (formData) => {
    if (editingItem) {
      // Edit existing category
      setCategories(categories.map((c) => (c.id === editingItem.id ? { ...c, ...formData } : c)))
    } else {
      // Add new category
      const newCategory = {
        id: Date.now().toString(),
        ...formData,
        itemCount: 0,
      }
      setCategories([...categories, newCategory])
    }
    closeModal()
  }

  const deleteCategory = (categoryId) => {
    setCategories(categories.filter((c) => c.id !== categoryId))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Categories Management</h2>
        <button
          onClick={() => openModal()}
          className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: category.color }}
              >
                {category.name.charAt(0)}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => openModal(category)}
                  className="text-blue-600 hover:text-blue-900"
                  title="Edit Category"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteCategory(category.id)}
                  className="text-red-600 hover:text-red-900"
                  title="Delete Category"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{category.name}</h3>
            <p className="text-sm text-gray-600">{category.itemCount} items</p>
          </div>
        ))}
      </div>

      {/* Add/Edit Category Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{editingItem ? "Edit" : "Add"} Category</h3>
                <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const formData = new FormData(e.target)
                  const data = Object.fromEntries(formData)
                  handleSave(data)
                }}
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={editingItem?.name || ""}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                    <input
                      type="color"
                      name="color"
                      defaultValue={editingItem?.color || "#8B4513"}
                      className="w-full h-10 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 flex items-center space-x-2"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
