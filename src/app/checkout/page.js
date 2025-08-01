"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, MapPin, Clock, Check, Smartphone, DollarSign, Building2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Nav } from "@/components/Nav"

export default function CheckoutPage() {
  // Hardcoded order items
  const orderItems = [
    {
      id: 1,
      name: "Signature Latte",
      price: 4.75,
      quantity: 2,
      image: "/placeholder.svg?height=60&width=60&text=Latte",
      category: "Coffee",
    },
    {
      id: 2,
      name: "Butter Croissant",
      price: 3.25,
      quantity: 1,
      image: "/placeholder.svg?height=60&width=60&text=Croissant",
      category: "Pastries",
    },
    {
      id: 3,
      name: "Avocado Toast",
      price: 8.5,
      quantity: 1,
      image: "/placeholder.svg?height=60&width=60&text=Toast",
      category: "Sandwiches",
    },
  ]

  // State management
  const [step, setStep] = useState(1)
  const [orderType, setOrderType] = useState("pickup")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")

  const [customerInfo, setCustomerInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  })

  const [paymentInfo, setPaymentInfo] = useState({
    // Credit Card
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
    // Mobile Wallets
    mobileNumber: "",
    pin: "",
    // Bank Transfer
    accountNumber: "",
    bankName: "",
  })

  const [deliveryInfo, setDeliveryInfo] = useState({
    address: "",
    city: "",
    zipCode: "",
    instructions: "",
  })

  const [errors, setErrors] = useState({})

  // Calculations
  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  const deliveryFee = orderType === "delivery" ? 3.99 : 0
  const processingFee = paymentMethod === "card" ? subtotal * 0.025 : 0
  const finalTotal = subtotal + tax + deliveryFee + processingFee

  const paymentMethods = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: <CreditCard className="h-6 w-6" />,
      description: "Visa, Mastercard, American Express",
      fee: "2.5% processing fee",
    },
    {
      id: "easypaisa",
      name: "EasyPaisa",
      icon: <Smartphone className="h-6 w-6" />,
      description: "Pay with your EasyPaisa account",
      fee: "No additional fees",
    },
    {
      id: "jazzcash",
      name: "JazzCash",
      icon: <Smartphone className="h-6 w-6" />,
      description: "Pay with your JazzCash wallet",
      fee: "No additional fees",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: <Building2 className="h-6 w-6" />,
      description: "Direct bank account transfer",
      fee: "No additional fees",
    },
    {
      id: "cash",
      name: `Cash on ${orderType === "pickup" ? "Pickup" : "Delivery"}`,
      icon: <DollarSign className="h-6 w-6" />,
      description: "Pay when you receive your order",
      fee: "No additional fees",
    },
  ]

  // Validation
  const validateStep = (stepNumber) => {
    const newErrors = {}

    if (stepNumber === 1) {
      if (!customerInfo.firstName.trim()) newErrors.firstName = "First name is required"
      if (!customerInfo.lastName.trim()) newErrors.lastName = "Last name is required"
      if (!customerInfo.email.trim()) newErrors.email = "Email is required"
      if (!customerInfo.phone.trim()) newErrors.phone = "Phone number is required"

      if (orderType === "delivery") {
        if (!deliveryInfo.address.trim()) newErrors.address = "Address is required"
        if (!deliveryInfo.city.trim()) newErrors.city = "City is required"
        if (!deliveryInfo.zipCode.trim()) newErrors.zipCode = "ZIP code is required"
      }
    }

    if (stepNumber === 2) {
      if (paymentMethod === "card") {
        if (!paymentInfo.cardNumber.trim()) newErrors.cardNumber = "Card number is required"
        if (!paymentInfo.expiryDate.trim()) newErrors.expiryDate = "Expiry date is required"
        if (!paymentInfo.cvv.trim()) newErrors.cvv = "CVV is required"
        if (!paymentInfo.nameOnCard.trim()) newErrors.nameOnCard = "Name on card is required"
      } else if (paymentMethod === "easypaisa" || paymentMethod === "jazzcash") {
        if (!paymentInfo.mobileNumber.trim()) newErrors.mobileNumber = "Mobile number is required"
        if (!paymentInfo.pin.trim()) newErrors.pin = "PIN is required"
      } else if (paymentMethod === "bank") {
        if (!paymentInfo.accountNumber.trim()) newErrors.accountNumber = "Account number is required"
        if (!paymentInfo.bankName.trim()) newErrors.bankName = "Bank name is required"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handlers
  const handleNext = (nextStep) => {
    if (validateStep(step)) {
      setStep(nextStep)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateStep(3)) return

    setIsProcessing(true)

    try {
      // Simulate payment processing
      const processingTime = paymentMethod === "card" ? 3000 : 2000
      await new Promise((resolve) => setTimeout(resolve, processingTime))

      // Generate order number
      const orderNum = `BWB-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      setOrderNumber(orderNum)

      setIsProcessing(false)
      setOrderComplete(true)
    } catch (error) {
      setIsProcessing(false)
      setErrors({ submit: "Payment failed. Please try again." })
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name in customerInfo) {
      setCustomerInfo({ ...customerInfo, [name]: value })
    } else if (name in paymentInfo) {
      setPaymentInfo({ ...paymentInfo, [name]: value })
    } else if (name in deliveryInfo) {
      setDeliveryInfo({ ...deliveryInfo, [name]: value })
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  // Order Complete Screen
  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Nav />
        <div className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-2xl">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in-up">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-gentle">
                <Check className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Confirmed!</h1>
              <p className="text-lg text-gray-600 mb-6">
                Thank you for your order! We're preparing your delicious items with care.
              </p>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-6 border border-amber-200">
                <h3 className="font-bold text-gray-800 mb-4">Order Details</h3>
                <div className="space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Number:</span>
                    <span className="font-mono font-bold text-amber-600">{orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Type:</span>
                    <span className="font-medium capitalize">{orderType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="font-medium">{paymentMethods.find((p) => p.id === paymentMethod)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount:</span>
                    <span className="font-bold text-lg">${finalTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Time:</span>
                    <span className="font-medium text-green-600">
                      {orderType === "pickup" ? "15-20 minutes" : "30-45 minutes"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    // Reset form
                    setOrderComplete(false)
                    setStep(1)
                    setCustomerInfo({ firstName: "", lastName: "", email: "", phone: "" })
                    setPaymentInfo({
                      cardNumber: "",
                      expiryDate: "",
                      cvv: "",
                      nameOnCard: "",
                      mobileNumber: "",
                      pin: "",
                      accountNumber: "",
                      bankName: "",
                    })
                    setDeliveryInfo({ address: "", city: "", zipCode: "", instructions: "" })
                    setErrors({})
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
                >
                  Order Again
                </button>
                <div className="flex justify-center space-x-4">
                  <Link href="/" className="text-amber-600 hover:text-amber-700 font-medium">
                    Back to Home
                  </Link>
                  <span className="text-gray-300">•</span>
                  <Link href="/contact" className="text-amber-600 hover:text-amber-700 font-medium">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />

      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <Link
              href="/menu"
              className="inline-flex items-center space-x-2 text-amber-600 hover:text-amber-700 font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Menu</span>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Secure Checkout</h1>

                {/* Progress Steps */}
                <div className="flex items-center mb-8">
                  {[
                    { number: 1, title: "Details" },
                    { number: 2, title: "Payment" },
                    { number: 3, title: "Review" },
                  ].map((stepItem, index) => (
                    <div key={stepItem.number} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                            step >= stepItem.number ? "bg-amber-600 text-white shadow-lg" : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {stepItem.number}
                        </div>
                        <span className="text-xs mt-1 font-medium text-gray-600">{stepItem.title}</span>
                      </div>
                      {index < 2 && (
                        <div
                          className={`w-16 h-1 mx-4 transition-all ${
                            step > stepItem.number ? "bg-amber-600" : "bg-gray-200"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {errors.submit && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
                    {errors.submit}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Step 1: Order Type & Customer Info */}
                  {step === 1 && (
                    <div className="space-y-8 animate-fade-in-up">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Order Type</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <button
                            type="button"
                            onClick={() => setOrderType("pickup")}
                            className={`p-6 rounded-xl border-2 transition-all transform hover:scale-105 ${
                              orderType === "pickup"
                                ? "border-amber-600 bg-amber-50 shadow-lg"
                                : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                            }`}
                          >
                            <Clock className="h-8 w-8 mx-auto mb-3 text-amber-600" />
                            <p className="font-bold text-lg mb-1">Pickup</p>
                            <p className="text-sm text-gray-600">Ready in 15-20 min</p>
                            <p className="text-xs text-green-600 mt-1">No delivery fee</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => setOrderType("delivery")}
                            className={`p-6 rounded-xl border-2 transition-all transform hover:scale-105 ${
                              orderType === "delivery"
                                ? "border-amber-600 bg-amber-50 shadow-lg"
                                : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                            }`}
                          >
                            <MapPin className="h-8 w-8 mx-auto mb-3 text-amber-600" />
                            <p className="font-bold text-lg mb-1">Delivery</p>
                            <p className="text-sm text-gray-600">30-45 min</p>
                            <p className="text-xs text-amber-600 mt-1">+ $3.99 delivery fee</p>
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <input
                              type="text"
                              name="firstName"
                              placeholder="First Name *"
                              value={customerInfo.firstName}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                errors.firstName ? "border-red-500" : "border-gray-300"
                              }`}
                            />
                            {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                          </div>
                          <div>
                            <input
                              type="text"
                              name="lastName"
                              placeholder="Last Name *"
                              value={customerInfo.lastName}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                errors.lastName ? "border-red-500" : "border-gray-300"
                              }`}
                            />
                            {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                          </div>
                          <div>
                            <input
                              type="email"
                              name="email"
                              placeholder="Email Address *"
                              value={customerInfo.email}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                errors.email ? "border-red-500" : "border-gray-300"
                              }`}
                            />
                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                          </div>
                          <div>
                            <input
                              type="tel"
                              name="phone"
                              placeholder="Phone Number *"
                              value={customerInfo.phone}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                errors.phone ? "border-red-500" : "border-gray-300"
                              }`}
                            />
                            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                          </div>
                        </div>
                      </div>

                      {orderType === "delivery" && (
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-4">Delivery Address</h3>
                          <div className="space-y-4">
                            <div>
                              <input
                                type="text"
                                name="address"
                                placeholder="Street Address *"
                                value={deliveryInfo.address}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.address ? "border-red-500" : "border-gray-300"
                                }`}
                              />
                              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div>
                                <input
                                  type="text"
                                  name="city"
                                  placeholder="City *"
                                  value={deliveryInfo.city}
                                  onChange={handleChange}
                                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                    errors.city ? "border-red-500" : "border-gray-300"
                                  }`}
                                />
                                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                              </div>
                              <div>
                                <input
                                  type="text"
                                  name="zipCode"
                                  placeholder="ZIP Code *"
                                  value={deliveryInfo.zipCode}
                                  onChange={handleChange}
                                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                    errors.zipCode ? "border-red-500" : "border-gray-300"
                                  }`}
                                />
                                {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                              </div>
                            </div>
                            <textarea
                              name="instructions"
                              placeholder="Delivery Instructions (optional)"
                              value={deliveryInfo.instructions}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                              rows={3}
                            />
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => handleNext(2)}
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 px-6 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  )}

                  {/* Step 2: Payment */}
                  {step === 2 && (
                    <div className="space-y-8 animate-fade-in-up">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Choose Payment Method</h3>
                        <div className="grid gap-4">
                          {paymentMethods.map((method) => (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => setPaymentMethod(method.id)}
                              className={`p-4 rounded-xl border-2 transition-all text-left transform hover:scale-105 ${
                                paymentMethod === method.id
                                  ? "border-amber-600 bg-amber-50 shadow-lg"
                                  : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                              }`}
                            >
                              <div className="flex items-center space-x-4">
                                <div
                                  className={`p-2 rounded-lg ${
                                    paymentMethod === method.id
                                      ? "bg-amber-100 text-amber-600"
                                      : "bg-gray-100 text-gray-600"
                                  }`}
                                >
                                  {method.icon}
                                </div>
                                <div className="flex-1">
                                  <p className="font-bold text-gray-800">{method.name}</p>
                                  <p className="text-sm text-gray-600">{method.description}</p>
                                  <p className="text-xs text-green-600 mt-1">{method.fee}</p>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Payment Form Fields */}
                      {paymentMethod === "card" && (
                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-800 mb-4">Card Information</h4>
                          <div className="space-y-4">
                            <div>
                              <input
                                type="text"
                                name="cardNumber"
                                placeholder="Card Number *"
                                value={paymentInfo.cardNumber}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.cardNumber ? "border-red-500" : "border-gray-300"
                                }`}
                              />
                              {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                            </div>
                            <div>
                              <input
                                type="text"
                                name="nameOnCard"
                                placeholder="Name on Card *"
                                value={paymentInfo.nameOnCard}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.nameOnCard ? "border-red-500" : "border-gray-300"
                                }`}
                              />
                              {errors.nameOnCard && <p className="text-red-500 text-sm mt-1">{errors.nameOnCard}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <input
                                  type="text"
                                  name="expiryDate"
                                  placeholder="MM/YY *"
                                  value={paymentInfo.expiryDate}
                                  onChange={handleChange}
                                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                    errors.expiryDate ? "border-red-500" : "border-gray-300"
                                  }`}
                                />
                                {errors.expiryDate && <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>}
                              </div>
                              <div>
                                <input
                                  type="text"
                                  name="cvv"
                                  placeholder="CVV *"
                                  value={paymentInfo.cvv}
                                  onChange={handleChange}
                                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                    errors.cvv ? "border-red-500" : "border-gray-300"
                                  }`}
                                />
                                {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {(paymentMethod === "easypaisa" || paymentMethod === "jazzcash") && (
                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-800 mb-4">
                            {paymentMethod === "easypaisa" ? "EasyPaisa" : "JazzCash"} Information
                          </h4>
                          <div className="space-y-4">
                            <div>
                              <input
                                type="tel"
                                name="mobileNumber"
                                placeholder="Mobile Number *"
                                value={paymentInfo.mobileNumber}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.mobileNumber ? "border-red-500" : "border-gray-300"
                                }`}
                              />
                              {errors.mobileNumber && (
                                <p className="text-red-500 text-sm mt-1">{errors.mobileNumber}</p>
                              )}
                            </div>
                            <div>
                              <input
                                type="password"
                                name="pin"
                                placeholder="PIN *"
                                value={paymentInfo.pin}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.pin ? "border-red-500" : "border-gray-300"
                                }`}
                              />
                              {errors.pin && <p className="text-red-500 text-sm mt-1">{errors.pin}</p>}
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === "bank" && (
                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-800 mb-4">Bank Transfer Information</h4>
                          <div className="space-y-4">
                            <div>
                              <input
                                type="text"
                                name="accountNumber"
                                placeholder="Account Number *"
                                value={paymentInfo.accountNumber}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.accountNumber ? "border-red-500" : "border-gray-300"
                                }`}
                              />
                              {errors.accountNumber && (
                                <p className="text-red-500 text-sm mt-1">{errors.accountNumber}</p>
                              )}
                            </div>
                            <div>
                              <select
                                name="bankName"
                                value={paymentInfo.bankName}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all ${
                                  errors.bankName ? "border-red-500" : "border-gray-300"
                                }`}
                              >
                                <option value="">Select Bank *</option>
                                <option value="hbl">HBL - Habib Bank Limited</option>
                                <option value="ubl">UBL - United Bank Limited</option>
                                <option value="mcb">MCB - Muslim Commercial Bank</option>
                                <option value="abl">ABL - Allied Bank Limited</option>
                                <option value="nbl">NBL - National Bank of Pakistan</option>
                                <option value="js">JS Bank</option>
                                <option value="meezan">Meezan Bank</option>
                                <option value="other">Other</option>
                              </select>
                              {errors.bankName && <p className="text-red-500 text-sm mt-1">{errors.bankName}</p>}
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === "cash" && (
                        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                          <h4 className="font-bold text-gray-800 mb-2">Cash Payment</h4>
                          <p className="text-gray-600">
                            You will pay ${finalTotal.toFixed(2)} in cash when you{" "}
                            {orderType === "pickup" ? "pick up" : "receive"} your order.
                          </p>
                          <p className="text-sm text-green-700 mt-2">
                            Please have exact change ready to speed up the process.
                          </p>
                        </div>
                      )}

                      <div className="flex space-x-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNext(3)}
                          className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
                        >
                          Review Order
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Review & Submit */}
                  {step === 3 && (
                    <div className="space-y-8 animate-fade-in-up">
                      <h3 className="text-xl font-bold text-gray-800">Review Your Order</h3>

                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-800 mb-3">Order Details</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Order Type:</span>
                              <span className="font-medium capitalize">{orderType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Customer:</span>
                              <span className="font-medium">
                                {customerInfo.firstName} {customerInfo.lastName}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Email:</span>
                              <span className="font-medium">{customerInfo.email}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Phone:</span>
                              <span className="font-medium">{customerInfo.phone}</span>
                            </div>
                            {orderType === "delivery" && (
                              <div className="flex justify-between">
                                <span className="text-gray-600">Address:</span>
                                <span className="font-medium text-right">
                                  {deliveryInfo.address}, {deliveryInfo.city} {deliveryInfo.zipCode}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-800 mb-3">Payment Method</h4>
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-amber-100 rounded-lg">
                              {paymentMethods.find((p) => p.id === paymentMethod)?.icon}
                            </div>
                            <div>
                              <p className="font-medium">{paymentMethods.find((p) => p.id === paymentMethod)?.name}</p>
                              <p className="text-sm text-gray-600">
                                {paymentMethod === "card" &&
                                  paymentInfo.cardNumber &&
                                  `Card ending in ${paymentInfo.cardNumber.slice(-4)}`}
                                {(paymentMethod === "easypaisa" || paymentMethod === "jazzcash") &&
                                  paymentInfo.mobileNumber &&
                                  `Mobile: ${paymentInfo.mobileNumber}`}
                                {paymentMethod === "bank" &&
                                  paymentInfo.bankName &&
                                  `Bank: ${paymentInfo.bankName.toUpperCase()}`}
                                {paymentMethod === "cash" && `Pay on ${orderType}`}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-4">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isProcessing}
                          className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:from-amber-400 disabled:to-orange-400 text-white py-4 px-6 rounded-lg font-bold transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105 disabled:scale-100 shadow-lg"
                        >
                          {isProcessing ? (
                            <>
                              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                              <span>Processing Payment...</span>
                            </>
                          ) : (
                            <>
                              <span>Place Order - ${finalTotal.toFixed(2)}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {orderItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-800 truncate">{item.name}</h4>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-800">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (8%)</span>
                    <span className="text-gray-800">${tax.toFixed(2)}</span>
                  </div>
                  {orderType === "delivery" && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Delivery Fee</span>
                      <span className="text-gray-800">${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  {paymentMethod === "card" && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Processing Fee (2.5%)</span>
                      <span className="text-gray-800">${processingFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-3">
                    <span>Total</span>
                    <span className="text-amber-600">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800 font-medium">🔒 Secure Payment</p>
                  <p className="text-xs text-green-700 mt-1">Your payment information is encrypted and secure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
