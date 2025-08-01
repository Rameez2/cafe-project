"use client"

import { useState } from "react"
import { Nav } from "@/components/Nav"
import { BarChart3, Package, ShoppingCart, Users } from "lucide-react"
import AdminDashboard from "@/components/pages/admin/AdminDashboard"
import AdminOrdersTab from "@/components/pages/admin/ordersTab/AdminOrdersTab"
import AdminProductsTab from "@/components/pages/admin/productsTab/AdminProductsTab"
import AdminCategoriesTab from "@/components/pages/admin/categoriesTab/AdminCategoriesTab"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard")





  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: Users },
  ]

  const renderActiveTab = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard  />
      case "orders":
        return <AdminOrdersTab  />
      case "products":
        return <AdminProductsTab/>
      case "categories":
        return <AdminCategoriesTab />
      default:
        return <AdminDashboard  />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />

      {/* Admin Header */}
      <div className="pt-16 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your coffee shop operations</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? "border-amber-500 text-amber-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">{renderActiveTab()}</div>
    </div>
  )
}
