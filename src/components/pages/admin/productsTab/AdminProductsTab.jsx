"use client"

import { useState } from "react"
import { Plus, Search, Filter, Package, Edit, Trash2, X, Save } from "lucide-react"
import Image from "next/image"

export default function AdminProductsTab() {
  const [categories, setCategories] = useState([
    { id: "coffee", name: "Coffee", itemCount: 4, color: "#8B4513" },
    { id: "pastries", name: "Pastries", itemCount: 4, color: "#D2691E" },
    { id: "sandwiches", name: "Sandwiches", itemCount: 4, color: "#228B22" },
    { id: "desserts", name: "Desserts", itemCount: 4, color: "#DC143C" },
  ])

  const [products, setProducts] = useState([
    {
      id: "latte",
      name: "Signature Latte",
      price: 4.75,
      category: "Coffee",
      image: "/images/latte.png",
      description: "Smooth espresso with steamed milk and our secret touch",
      inStock: true,
      popular: true,
    },
    {
      id: "cappuccino",
      name: "Cappuccino",
      price: 4.25,
      category: "Coffee",
      image: "/images/cappuccino.png",
      description: "Perfect balance of espresso, steamed milk, and foam",
      inStock: true,
      popular: true,
    },
    {
      id: "espresso",
      name: "Espresso",
      price: 3.5,
      category: "Coffee",
      image: "/images/espresso.png",
      description: "Rich and bold single shot of our signature blend",
      inStock: true,
      popular: false,
    },
    {
      id: "cold-brew",
      name: "Cold Brew",
      price: 4.0,
      category: "Coffee",
      image: "/images/cold-brew.png",
      description: "Slow-steeped for 12 hours, smooth and refreshing",
      inStock: true,
      popular: false,
    },
    {
      id: "croissant",
      name: "Butter Croissant",
      price: 3.25,
      category: "Pastries",
      image: "/images/croissant.png",
      description: "Buttery, flaky French pastry baked fresh daily",
      inStock: true,
      popular: true,
    },
    {
      id: "blueberry-muffin",
      name: "Blueberry Muffin",
      price: 3.75,
      category: "Pastries",
      image: "/images/blueberry-muffin.png",
      description: "Fresh baked with wild blueberries and lemon zest",
      inStock: true,
      popular: false,
    },
    {
      id: "danish",
      name: "Seasonal Danish",
      price: 4.25,
      category: "Pastries",
      image: "/images/danish.png",
      description: "Sweet pastry with seasonal fruit and cream cheese",
      inStock: false,
      popular: false,
    },
    {
      id: "cinnamon-roll",
      name: "Cinnamon Roll",
      price: 4.5,
      category: "Pastries",
      image: "/images/cinnamon-roll.png",
      description: "Warm, gooey cinnamon goodness with cream cheese glaze",
      inStock: true,
      popular: true,
    },
    {
      id: "avocado-toast",
      name: "Avocado Toast",
      price: 8.5,
      category: "Sandwiches",
      image: "/images/avocado-toast.png",
      description: "Sourdough with fresh avocado, cherry tomatoes, and hemp seeds",
      inStock: true,
      popular: true,
    },
    {
      id: "grilled-panini",
      name: "Grilled Panini",
      price: 9.75,
      category: "Sandwiches",
      image: "/images/grilled-panini.png",
      description: "Ham, swiss cheese, tomato, and pesto on ciabatta",
      inStock: true,
      popular: false,
    },
    {
      id: "chocolate-cake",
      name: "Chocolate Cake",
      price: 5.5,
      category: "Desserts",
      image: "/images/chocolate-cake.png",
      description: "Rich chocolate cake with dark chocolate ganache",
      inStock: true,
      popular: true,
    },
    {
      id: "cheesecake",
      name: "New York Cheesecake",
      price: 6.25,
      category: "Desserts",
      image: "/images/cheesecake.png",
      description: "Creamy cheesecake with graham cracker crust",
      inStock: true,
      popular: false,
    },
  ])

  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [productSearch, setProductSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      product.description.toLowerCase().includes(productSearch.toLowerCase())
    const matchesCategory =
      selectedCategory === "all" || product.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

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
      // Edit existing product
      setProducts(
        products.map((p) =>
          p.id === editingItem.id ? { ...p, ...formData, price: Number.parseFloat(formData.price) } : p,
        ),
      )
    } else {
      // Add new product
      const newProduct = {
        id: Date.now().toString(),
        ...formData,
        price: Number.parseFloat(formData.price),
        inStock: true,
        popular: false,
      }
      setProducts([...products, newProduct])
    }
    closeModal()
  }

  const deleteProduct = (productId) => {
    setProducts(products.filter((p) => p.id !== productId))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Products Management</h2>
        <button
          onClick={() => openModal()}
          className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-3 text-sm text-gray-600">
          Showing {filteredProducts.length} of {products.length} products
          {productSearch && ` for "${productSearch}"`}
          {selectedCategory !== "all" && ` in ${selectedCategory}`}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No products found</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setProductSearch("")
              setSelectedCategory("all")
            }}
            className="mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                {product.popular && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    Popular
                  </span>
                )}
                {!product.inStock && (
                  <span className="absolute top-2 right-2 bg-gray-500 text-white text-xs px-2 py-1 rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  <span className="text-lg font-bold text-amber-600">${product.price}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">{product.category}</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openModal(product)}
                      className="text-blue-600 hover:text-blue-900"
                      title="Edit Product"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="text-red-600 hover:text-red-900"
                      title="Delete Product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{editingItem ? "Edit" : "Add"} Product</h3>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      name="price"
                      defaultValue={editingItem?.price || ""}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      name="category"
                      defaultValue={editingItem?.category || ""}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      name="description"
                      defaultValue={editingItem?.description || ""}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input
                      type="text"
                      name="image"
                      defaultValue={editingItem?.image || ""}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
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
