import { TrendingUp, ShoppingCart, Package, Users } from "lucide-react"
import { useState } from "react"

export default function AdminDashboard() {
      const [categories, setCategories] = useState([
        { id: "coffee", name: "Coffee", itemCount: 4, color: "#8B4513" },
        { id: "pastries", name: "Pastries", itemCount: 4, color: "#D2691E" },
        { id: "sandwiches", name: "Sandwiches", itemCount: 4, color: "#228B22" },
        { id: "desserts", name: "Desserts", itemCount: 4, color: "#DC143C" },
      ])

        const [orders, setOrders] = useState([
    {
      id: "ORD-2024-001",
      customerName: "Alex Johnson",
      customerPhone: "+1 (555) 123-4567",
      customerEmail: "alex@example.com",
      items: [
        { name: "Signature Latte", quantity: 2, price: 4.75, customizations: ["Extra shot", "Oat milk"] },
        { name: "Butter Croissant", quantity: 1, price: 3.25, customizations: [] },
        { name: "Avocado Toast", quantity: 1, price: 8.5, customizations: ["Extra hemp seeds"] },
      ],
      total: 21.25,
      status: "preparing",
      orderTime: "2024-01-15T10:30:00",
      estimatedTime: "2024-01-15T11:00:00",
      type: "delivery",
      address: "123 Coffee Street, Brew City, BC 12345",
    },
    {
      id: "ORD-2024-002",
      customerName: "Sarah Chen",
      customerPhone: "+1 (555) 987-6543",
      customerEmail: "sarah@example.com",
      items: [
        { name: "Cappuccino", quantity: 1, price: 4.25, customizations: [] },
        { name: "Blueberry Muffin", quantity: 2, price: 3.75, customizations: [] },
      ],
      total: 11.75,
      status: "ready",
      orderTime: "2024-01-15T09:45:00",
      estimatedTime: "2024-01-15T10:15:00",
      type: "pickup",
    },
    {
      id: "ORD-2024-003",
      customerName: "Mike Wilson",
      customerPhone: "+1 (555) 456-7890",
      customerEmail: "mike@example.com",
      items: [
        { name: "Espresso", quantity: 1, price: 3.5, customizations: [] },
        { name: "Chocolate Cake", quantity: 1, price: 5.5, customizations: [] },
      ],
      total: 9.0,
      status: "delivered",
      orderTime: "2024-01-15T08:30:00",
      estimatedTime: "2024-01-15T09:00:00",
      type: "delivery",
      address: "789 Bean Avenue, Brew City, BC 12345",
    },
    {
      id: "ORD-2024-004",
      customerName: "Emma Davis",
      customerPhone: "+1 (555) 321-0987",
      customerEmail: "emma@example.com",
      items: [
        { name: "Cold Brew", quantity: 1, price: 4.0, customizations: [] },
        { name: "Cinnamon Roll", quantity: 1, price: 4.5, customizations: [] },
      ],
      total: 8.5,
      status: "confirmed",
      orderTime: "2024-01-15T11:15:00",
      estimatedTime: "2024-01-15T11:45:00",
      type: "pickup",
    },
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

  // Analytics data
  const analytics = {
    totalRevenue: 2847.5,
    totalOrders: 156,
    avgOrderValue: 18.25,
    popularItems: [
      { name: "Signature Latte", orders: 45 },
      { name: "Cappuccino", orders: 38 },
      { name: "Avocado Toast", orders: 32 },
      { name: "Butter Croissant", orders: 28 },
    ],
    revenueByCategory: [
      { category: "Coffee", revenue: 1423.75, percentage: 50 },
      { category: "Sandwiches", revenue: 682.0, percentage: 24 },
      { category: "Pastries", revenue: 455.5, percentage: 16 },
      { category: "Desserts", revenue: 286.25, percentage: 10 },
    ],
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${analytics.totalRevenue}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.totalOrders}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Package className="h-6 w-6 text-amber-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Products</p>
              <p className="text-2xl font-bold text-gray-900">{products.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">${analytics.avgOrderValue}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Popular Items */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Popular Items</h3>
          <div className="space-y-4">
            {analytics.popularItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-gray-600">{item.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-amber-600 h-2 rounded-full"
                      style={{ width: `${(item.orders / 45) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{item.orders}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Category */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue by Category</h3>
          <div className="space-y-4">
            {analytics.revenueByCategory.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-gray-600">{item.category}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">${item.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
