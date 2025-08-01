"use client"

import { useState, useEffect } from "react"
import { Nav } from "@/components/Nav"
import { Clock, CheckCircle, Package, Truck, MapPin, Phone, Star, Search, AlertCircle } from "lucide-react"
import Image from "next/image"

export default function OrderTracker() {
  const [orderIdInput, setOrderIdInput] = useState("")
  const [currentOrder, setCurrentOrder] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [currentTime, setCurrentTime] = useState(new Date())

  // Mock order data
  const orders = [
    {
      id: "ORD-2024-001",
      status: "preparing",
      items: [
        {
          id: "latte",
          name: "Signature Latte",
          quantity: 2,
          price: 4.75,
          image: "/images/latte.png",
          customizations: ["Extra shot", "Oat milk"],
        },
        {
          id: "croissant",
          name: "Butter Croissant",
          quantity: 1,
          price: 3.25,
          image: "/images/croissant.png",
        },
        {
          id: "avocado-toast",
          name: "Avocado Toast",
          quantity: 1,
          price: 8.5,
          image: "/images/avocado-toast.png",
          customizations: ["Extra hemp seeds"],
        },
      ],
      total: 21.25,
      orderTime: "2024-01-15T10:30:00",
      estimatedTime: "2024-01-15T11:00:00",
      deliveryAddress: "123 Coffee Street, Brew City, BC 12345",
      isPickup: false,
      customerName: "Alex Johnson",
      customerPhone: "+1 (555) 123-4567",
    },
    {
      id: "ORD-2024-002",
      status: "ready",
      items: [
        {
          id: "cappuccino",
          name: "Cappuccino",
          quantity: 1,
          price: 4.25,
          image: "/images/cappuccino.png",
        },
        {
          id: "blueberry-muffin",
          name: "Blueberry Muffin",
          quantity: 2,
          price: 3.75,
          image: "/images/blueberry-muffin.png",
        },
      ],
      total: 11.75,
      orderTime: "2024-01-15T09:45:00",
      estimatedTime: "2024-01-15T10:15:00",
      isPickup: true,
      customerName: "Sarah Chen",
      customerPhone: "+1 (555) 987-6543",
    },
    {
      id: "ORD-2024-003",
      status: "delivered",
      items: [
        {
          id: "espresso",
          name: "Espresso",
          quantity: 1,
          price: 3.5,
          image: "/images/espresso.png",
        },
        {
          id: "chocolate-cake",
          name: "Chocolate Cake",
          quantity: 1,
          price: 5.5,
          image: "/images/chocolate-cake.png",
        },
      ],
      total: 9.0,
      orderTime: "2024-01-15T08:30:00",
      estimatedTime: "2024-01-15T09:00:00",
      deliveryAddress: "789 Bean Avenue, Brew City, BC 12345",
      isPickup: false,
      customerName: "Mike Wilson",
      customerPhone: "+1 (555) 456-7890",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const validateOrderId = (orderId) => {
    // Simple validation for order ID format (ORD-YYYY-XXX)
    const orderIdPattern = /^ORD-\d{4}-\d{3}$/
    return orderIdPattern.test(orderId.toUpperCase())
  }

  const searchOrder = async () => {
    if (!orderIdInput.trim()) {
      setError("Please enter an order ID")
      return
    }

    if (!validateOrderId(orderIdInput)) {
      setError("Invalid order ID format. Please use format: ORD-YYYY-XXX")
      return
    }

    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const foundOrder = orders.find((order) => order.id.toUpperCase() === orderIdInput.toUpperCase())

    if (foundOrder) {
      setCurrentOrder(foundOrder)
      setError("")
    } else {
      setCurrentOrder(null)
      setError("Order not found. Please check your order ID and try again.")
    }

    setIsLoading(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchOrder()
    }
  }

  const getStatusSteps = (isPickup) => {
    if (isPickup) {
      return [
        { key: "confirmed", label: "Order Confirmed", icon: CheckCircle },
        { key: "preparing", label: "Preparing", icon: Package },
        { key: "ready", label: "Ready for Pickup", icon: Clock },
      ]
    } else {
      return [
        { key: "confirmed", label: "Order Confirmed", icon: CheckCircle },
        { key: "preparing", label: "Preparing", icon: Package },
        { key: "out-for-delivery", label: "Out for Delivery", icon: Truck },
        { key: "delivered", label: "Delivered", icon: MapPin },
      ]
    }
  }

  const getStatusIndex = (status, isPickup) => {
    const steps = getStatusSteps(isPickup)
    return steps.findIndex((step) => step.key === status)
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getTimeRemaining = (estimatedTime) => {
    const estimated = new Date(estimatedTime)
    const now = currentTime
    const diff = estimated.getTime() - now.getTime()

    if (diff <= 0) return "Ready now!"

    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(minutes / 60)

    if (hours > 0) {
      return `${hours}h ${minutes % 60}m remaining`
    }
    return `${minutes}m remaining`
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "text-blue-600 bg-blue-100"
      case "preparing":
        return "text-amber-600 bg-amber-100"
      case "ready":
        return "text-green-600 bg-green-100"
      case "out-for-delivery":
        return "text-purple-600 bg-purple-100"
      case "delivered":
        return "text-green-600 bg-green-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Nav />

      {/* Header */}
      <section className="pt-24 pb-8 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">Track Your Order</h1>
            <p className="text-gray-600">Enter your order ID to get real-time updates</p>
          </div>

          {/* Order ID Input */}
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up">
              <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-2">
                Order ID
              </label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    id="orderId"
                    type="text"
                    value={orderIdInput}
                    onChange={(e) => setOrderIdInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="ORD-2024-001"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all uppercase"
                    disabled={isLoading}
                  />
                  {isLoading && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-amber-600"></div>
                    </div>
                  )}
                </div>
                <button
                  onClick={searchOrder}
                  disabled={isLoading}
                  className="px-6 py-3 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 transform hover:scale-105 disabled:transform-none"
                >
                  <Search className="h-4 w-4" />
                  <span>{isLoading ? "Searching..." : "Track"}</span>
                </button>
              </div>

              {error && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 animate-fade-in-up">
                  <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <div className="mt-4 p-3 bg-amber-50 rounded-lg">
                <p className="text-amber-800 text-sm">
                  <strong>Sample Order IDs to try:</strong>
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {orders.map((order) => (
                    <button
                      key={order.id}
                      onClick={() => setOrderIdInput(order.id)}
                      className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-700 px-2 py-1 rounded transition-colors"
                    >
                      {order.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Details */}
      {currentOrder && (
        <section className="pb-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Order Status */}
              <div className="lg:col-span-2 space-y-6">
                {/* Status Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Order #{currentOrder.id}</h2>
                      <p className="text-gray-600">Placed at {formatTime(currentOrder.orderTime)}</p>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentOrder.status)}`}
                    >
                      {currentOrder.status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                    </div>
                  </div>

                  {/* Progress Steps */}
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      {getStatusSteps(currentOrder.isPickup).map((step, index) => {
                        const Icon = step.icon
                        const isCompleted = getStatusIndex(currentOrder.status, currentOrder.isPickup) >= index
                        const isCurrent = getStatusIndex(currentOrder.status, currentOrder.isPickup) === index

                        return (
                          <div key={step.key} className="flex flex-col items-center relative z-10">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                                isCompleted
                                  ? "text-white shadow-lg scale-110"
                                  : isCurrent
                                    ? "bg-amber-100 text-amber-600 animate-pulse"
                                    : "bg-gray-200 text-gray-400"
                              }`}
                              style={
                                isCompleted
                                  ? {
                                      background: "linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #d97706 100%)",
                                      boxShadow: "0 4px 12px rgba(217, 119, 6, 0.4)",
                                    }
                                  : {}
                              }
                            >
                              <Icon className="h-6 w-6" />
                            </div>
                            <p
                              className={`text-xs mt-2 text-center font-medium transition-colors duration-300 ${
                                isCompleted ? "text-amber-600" : "text-gray-500"
                              }`}
                            >
                              {step.label}
                            </p>
                          </div>
                        )
                      })}
                    </div>

                    {/* Progress Line */}
                    <div className="absolute top-6 left-6 right-6 h-0.5 bg-gray-200 -z-10">
                      <div
                        className="h-full bg-amber-600 transition-all duration-1000 ease-out"
                        style={{
                          width: `${(getStatusIndex(currentOrder.status, currentOrder.isPickup) / (getStatusSteps(currentOrder.isPickup).length - 1)) * 100}%`,
                          background: "linear-gradient(90deg, #d97706 0%, #f59e0b 50%, #d97706 100%)",
                          boxShadow: "0 0 8px rgba(217, 119, 6, 0.3)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Time Estimate */}
                  <div className="mt-8 p-4 bg-amber-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-5 w-5 text-amber-600" />
                        <span className="font-medium text-gray-800">
                          {currentOrder.isPickup ? "Ready for pickup" : "Estimated delivery"}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-amber-600">{formatTime(currentOrder.estimatedTime)}</p>
                        <p className="text-sm text-gray-600">{getTimeRemaining(currentOrder.estimatedTime)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div
                  className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up"
                  style={{ animationDelay: "0.1s" }}
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Order Items</h3>
                  <div className="space-y-4">
                    {currentOrder.items.map((item, index) => (
                      <div
                        key={`${item.id}-${index}`}
                        className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg"
                      >
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={60}
                          height={60}
                          className="rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800">{item.name}</h4>
                          {item.customizations && (
                            <p className="text-sm text-gray-600">{item.customizations.join(", ")}</p>
                          )}
                          <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">Total</span>
                      <span className="text-xl font-bold text-amber-600">${currentOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Customer Info */}
                <div
                  className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Customer Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                        <span className="text-amber-600 font-bold text-sm">
                          {currentOrder.customerName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <span className="text-gray-800">{currentOrder.customerName}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{currentOrder.customerPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery/Pickup Info */}
                <div
                  className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up"
                  style={{ animationDelay: "0.3s" }}
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                    {currentOrder.isPickup ? "Pickup Location" : "Delivery Address"}
                  </h3>
                  {currentOrder.isPickup ? (
                    <div className="space-y-2">
                      <p className="font-medium text-gray-800">Brew & Bite Café</p>
                      <p className="text-gray-600">456 Main Street</p>
                      <p className="text-gray-600">Brew City, BC 12345</p>
                      <p className="text-sm text-amber-600 font-medium">Store Hours: 7AM - 9PM</p>
                    </div>
                  ) : (
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-amber-600 mt-1" />
                      <p className="text-gray-600">{currentOrder.deliveryAddress}</p>
                    </div>
                  )}
                </div>

                {/* Support */}
                <div
                  className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up"
                  style={{ animationDelay: "0.4s" }}
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Need Help?</h3>
                  <div className="space-y-3">
                    <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                      Contact Support
                    </button>
                    <button className="w-full border border-amber-600 text-amber-600 hover:bg-amber-50 py-2 px-4 rounded-lg font-medium transition-colors">
                      Modify Order
                    </button>
                  </div>
                </div>

                {/* Rate Experience */}
                {currentOrder.status === "delivered" && (
                  <div
                    className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up"
                    style={{ animationDelay: "0.5s" }}
                  >
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Rate Your Experience</h3>
                    <div className="flex justify-center space-x-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-6 w-6 text-amber-400 fill-current cursor-pointer hover:scale-110 transition-transform"
                        />
                      ))}
                    </div>
                    <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                      Submit Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
