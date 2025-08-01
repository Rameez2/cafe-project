"use client"

import { useState } from "react"
import { Eye, Trash2, X } from "lucide-react"

export default function AdminOrdersTab() {
  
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
  
    const [showModal, setShowModal] = useState(false)
  const [viewingOrder, setViewingOrder] = useState(null)



  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "preparing":
        return "bg-amber-100 text-amber-800"
      case "ready":
        return "bg-green-100 text-green-800"
      case "out-for-delivery":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))
  }

  const deleteOrder = (orderId) => {
    setOrders(orders.filter((order) => order.id !== orderId))
  }

  const viewOrder = (order) => {
    setViewingOrder(order)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setViewingOrder(null)
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString([], {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Orders Management</h2>
        <div className="text-sm text-gray-600">Total Orders: {orders.length}</div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.customerName}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <div className="max-w-xs truncate">
                      {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order.total.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className={`text-xs px-2 py-1 rounded-full border-0 ${getStatusColor(order.status)}`}
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="ready">Ready</option>
                      <option value="out-for-delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">{order.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => viewOrder(order)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Order Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteOrder(order.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Order"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Order Modal */}
      {showModal && viewingOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Order Details - {viewingOrder.id}</h3>
                <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Customer Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Customer Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-medium">{viewingOrder.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{viewingOrder.customerPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{viewingOrder.customerEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Order Type</p>
                      <p className="font-medium capitalize">{viewingOrder.type}</p>
                    </div>
                  </div>
                  {viewingOrder.address && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-600">Delivery Address</p>
                      <p className="font-medium">{viewingOrder.address}</p>
                    </div>
                  )}
                </div>

                {/* Order Details */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Order Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Order Time</p>
                      <p className="font-medium">
                        {formatDate(viewingOrder.orderTime)} at {formatTime(viewingOrder.orderTime)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Estimated Time</p>
                      <p className="font-medium">{formatTime(viewingOrder.estimatedTime)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(viewingOrder.status)}`}
                      >
                        {viewingOrder.status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Items Ordered</h4>
                  <div className="space-y-3">
                    {viewingOrder.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          {item.customizations && item.customizations.length > 0 && (
                            <p className="text-sm text-gray-600">Customizations: {item.customizations.join(", ")}</p>
                          )}
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">Total</span>
                      <span className="text-xl font-bold text-amber-600">${viewingOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
