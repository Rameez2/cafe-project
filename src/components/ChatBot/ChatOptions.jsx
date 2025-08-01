"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, ExternalLink, Coffee, Clock, MapPin, Phone } from "lucide-react"

export function ChatOptions() {
  const [isOpen, setIsOpen] = useState(false)
  const [showOptions, setShowOptions] = useState(true)
  const [chatMode, setChatMode] = useState(null) // 'bot' or 'whatsapp'
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! Welcome to Brew & Bite! ☕ How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const faqData = [
    {
      keywords: ["hours", "open", "time", "when"],
      response: "We're open Monday-Sunday, 7:00 AM - 9:00 PM! ⏰",
    },
    {
      keywords: ["location", "address", "where"],
      response: "You can find us at 456 Main Street, Brew City, BC 12345! 📍",
    },
    {
      keywords: ["menu", "food", "drink", "coffee"],
      response:
        "Check out our amazing menu with fresh coffee, pastries, sandwiches, and desserts! You can view it on our website. ☕🥐",
    },
    {
      keywords: ["delivery", "order", "pickup"],
      response:
        "We offer both pickup and delivery! You can place orders through our website or call us at (555) 123-BREW. 🚚",
    },
    {
      keywords: ["price", "cost", "expensive"],
      response: "Our prices range from $3.50 for espresso to $10.25 for sandwiches. Great quality at fair prices! 💰",
    },
    {
      keywords: ["wifi", "internet"],
      response: "Yes! We have free WiFi for all customers. Perfect for work or study! 📶",
    },
    {
      keywords: ["parking"],
      response: "We have free parking available in front of the store and a small lot behind the building! 🚗",
    },
    {
      keywords: ["reservation", "book"],
      response: "No reservations needed! We operate on a first-come, first-served basis. 🪑",
    },
    {
      keywords: ["contact", "phone", "call"],
      response: "You can reach us at (555) 123-BREW or email hello@brewandbite.com! 📞",
    },
  ]

  const quickReplies = [
    { text: "Store Hours", icon: Clock },
    { text: "Location", icon: MapPin },
    { text: "Menu", icon: Coffee },
    { text: "Contact", icon: Phone },
  ]

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    // Check for greetings
    if (lowerMessage.includes("hi") || lowerMessage.includes("hello") || lowerMessage.includes("hey")) {
      return "Hello! Great to see you! How can I help you today? 😊"
    }

    // Check for thanks
    if (lowerMessage.includes("thank") || lowerMessage.includes("thanks")) {
      return "You're very welcome! Is there anything else I can help you with? 😊"
    }

    // Check FAQ keywords
    for (const faq of faqData) {
      if (faq.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return faq.response
      }
    }

    // Default response
    return "I'm not sure about that, but our team would love to help! You can contact us directly via WhatsApp or call us at (555) 123-BREW. Is there anything else I can help you with? 🤔"
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    }, 1000)

    setInputValue("")
  }

  const handleQuickReply = (replyText) => {
    setInputValue(replyText)
    handleSendMessage()
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'd like to know more about Brew & Bite!")
    window.open(`https://wa.me/15551234567?text=${message}`, "_blank")
  }

  const resetChat = () => {
    setShowOptions(true)
    setChatMode(null)
    setMessages([
      {
        id: 1,
        text: "Hi! Welcome to Brew & Bite! ☕ How can I help you today?",
        sender: "bot",
        timestamp: new Date(),
      },
    ])
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110 animate-bounce-gentle"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Brew & Bite</h3>
                  <p className="text-xs opacity-90">{chatMode === "bot" ? "Chat Bot • Online" : "Customer Support"}</p>
                </div>
              </div>
              <button
                onClick={resetChat}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Options Screen */}
          {showOptions && (
            <div className="p-6 space-y-4">
              <div className="text-center mb-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">How would you like to chat?</h4>
                <p className="text-sm text-gray-600">Choose your preferred way to get help</p>
              </div>

              <button
                onClick={() => {
                  setChatMode("bot")
                  setShowOptions(false)
                }}
                className="w-full bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl p-4 transition-all duration-200 transform hover:scale-105"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-amber-500 text-white rounded-full p-2">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <h5 className="font-semibold text-gray-800">Chat with Bot</h5>
                    <p className="text-sm text-gray-600">Quick answers to common questions</p>
                  </div>
                </div>
              </button>

              <button
                onClick={openWhatsApp}
                className="w-full bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl p-4 transition-all duration-200 transform hover:scale-105"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-green-500 text-white rounded-full p-2">
                    <ExternalLink className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <h5 className="font-semibold text-gray-800">WhatsApp Direct</h5>
                    <p className="text-sm text-gray-600">Chat with our team on WhatsApp</p>
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* Bot Chat Screen */}
          {chatMode === "bot" && (
            <>
              {/* Messages */}
              <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        message.sender === "user"
                          ? "bg-amber-500 text-white rounded-br-md"
                          : "bg-white text-gray-800 rounded-bl-md shadow-sm"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${message.sender === "user" ? "text-amber-100" : "text-gray-500"}`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies */}
              <div className="px-4 py-2 bg-white border-t">
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => {
                    const Icon = reply.icon
                    return (
                      <button
                        key={index}
                        onClick={() => handleQuickReply(reply.text)}
                        className="flex items-center space-x-1 bg-amber-100 hover:bg-amber-200 text-amber-700 px-3 py-1 rounded-full text-xs transition-colors"
                      >
                        <Icon className="h-3 w-3" />
                        <span>{reply.text}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Input */}
              <div className="p-4 bg-white border-t">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white rounded-full p-2 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
