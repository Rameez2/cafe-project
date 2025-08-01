"use client"

import { Heart, Star, Coffee, ArrowRight, Users, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Nav } from "@/components/Nav"
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Nav />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen lg:min-h-[80vh]">
            <div className="space-y-6 lg:space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium animate-bounce-gentle">
                  ☕ Freshly Roasted Daily
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-800 leading-tight">
                  Where Every
                  <span className="text-amber-600 block animate-text-shimmer bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent bg-[length:200%_100%]">
                    Sip Matters
                  </span>
                </h1>
                <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-lg">
                  Experience the perfect blend of artisanal coffee, cozy atmosphere, and exceptional service in the
                  heart of the city.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/menu"
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 lg:px-8 py-3 rounded-lg font-medium transition-all duration-300 text-center group transform hover:scale-105 hover:shadow-lg"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>Explore Menu</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="border border-amber-600 text-amber-600 hover:bg-amber-50 px-6 lg:px-8 py-3 rounded-lg font-medium transition-all duration-300 text-center transform hover:scale-105"
                >
                  Find Us
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8 pt-4">
                <div className="flex items-center space-x-2 animate-fade-in-left">
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <span className="text-gray-700 font-medium">4.9/5 Rating</span>
                </div>
                <div className="flex items-center space-x-2 animate-fade-in-right">
                  <Heart className="h-5 w-5 text-red-500 fill-current animate-pulse" />
                  <span className="text-gray-700 font-medium">1000+ Happy Customers</span>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in-right">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <Image
                  src="/placeholder.svg?height=600&width=500&text=Cozy+Cafe+Interior"
                  alt="Cozy cafe interior"
                  width={500}
                  height={600}
                  className="object-cover w-full h-[400px] sm:h-[500px] lg:h-[600px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 bg-white rounded-2xl p-4 lg:p-6 shadow-xl animate-float">
                <div className="flex items-center space-x-3">
                  <Coffee className="h-6 lg:h-8 w-6 lg:w-8 text-amber-600" />
                  <div>
                    <p className="font-bold text-gray-800 text-sm lg:text-base">Premium Coffee</p>
                    <p className="text-xs lg:text-sm text-gray-600">Ethically Sourced</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Why Choose Brew & Bliss?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're more than just a coffee shop - we're your neighborhood's heart and soul.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group transform hover:scale-105 transition-transform duration-300">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-200 transition-colors">
                <Coffee className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                Hand-selected beans from sustainable farms, roasted to perfection in small batches.
              </p>
            </div>

            <div className="text-center group transform hover:scale-105 transition-transform duration-300">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Community Focus</h3>
              <p className="text-gray-600">
                A welcoming space where neighbors become friends and every visit feels like coming home.
              </p>
            </div>

            <div className="text-center group transform hover:scale-105 transition-transform duration-300">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Award Winning</h3>
              <p className="text-gray-600">
                Recognized for excellence in coffee quality and customer service by local food critics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Menu Preview */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 lg:mb-16">
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
              Popular Items
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mt-4 mb-4">Customer Favorites</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover what keeps our customers coming back for more.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                name: "Signature Latte",
                price: "$4.75",
                image: "/placeholder.svg?height=200&width=300&text=Signature+Latte",
              },
              {
                name: "Fresh Croissant",
                price: "$3.25",
                image: "/placeholder.svg?height=200&width=300&text=Fresh+Croissant",
              },
              {
                name: "Avocado Toast",
                price: "$8.50",
                image: "/placeholder.svg?height=200&width=300&text=Avocado+Toast",
              },
              {
                name: "Chocolate Cake",
                price: "$5.50",
                image: "/placeholder.svg?height=200&width=300&text=Chocolate+Cake",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-amber-600 font-bold">{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 inline-flex items-center space-x-2 transform hover:scale-105 hover:shadow-lg"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready for the Perfect Cup?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of coffee lovers who start their day with Brew & Bliss.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
              >
                Order Online
              </Link>
              <Link
                href="/contact"
                className="border border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
              >
                Visit Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
