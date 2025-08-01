import { MapPin, Phone, Clock, Mail, Send, MessageCircle } from "lucide-react"
import Image from "next/image"
import { Nav } from "@/components/Nav"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto text-center">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium animate-bounce-gentle">
            Get in Touch
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mt-4 mb-6 animate-fade-in-up">
            Come & Experience
            <span className="text-amber-600 block">The Difference</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Located in the heart of downtown, we're easy to find and even easier to love. Come for the coffee, stay for
            the atmosphere.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8 animate-fade-in-left">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Visit Our Cafe</h2>

                <div className="flex items-start space-x-4 p-6 bg-amber-50 rounded-2xl hover:bg-amber-100 transition-colors">
                  <MapPin className="h-6 w-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Address</h4>
                    <p className="text-gray-600">
                      123 Coffee Street, Downtown District
                      <br />
                      New York, NY 10001
                    </p>
                    <button className="text-amber-600 hover:text-amber-700 font-medium mt-2 text-sm">
                      Get Directions →
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-green-50 rounded-2xl hover:bg-green-100 transition-colors">
                  <Clock className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Hours</h4>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
                      <p>Saturday - Sunday: 7:00 AM - 9:00 PM</p>
                      <p className="text-green-600 font-medium">Currently Open</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors">
                  <Phone className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Phone</h4>
                    <p className="text-gray-600">(555) 123-BREW</p>
                    <button className="text-blue-600 hover:text-blue-700 font-medium mt-1 text-sm">Call Now →</button>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-purple-50 rounded-2xl hover:bg-purple-100 transition-colors">
                  <Mail className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                    <p className="text-gray-600">hello@brewandbliss.com</p>
                    <button className="text-purple-600 hover:text-purple-700 font-medium mt-1 text-sm">
                      Send Email →
                    </button>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="pt-8 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <button className="bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-lg transition-colors transform hover:scale-105">
                    Instagram
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors transform hover:scale-105">
                    Facebook
                  </button>
                  <button className="bg-blue-400 hover:bg-blue-500 text-white p-3 rounded-lg transition-colors transform hover:scale-105">
                    Twitter
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in-right">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <MessageCircle className="h-6 w-6 text-amber-600" />
                  <h3 className="text-2xl font-bold text-gray-800">Send us a Message</h3>
                </div>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="catering">Catering Services</option>
                      <option value="events">Private Events</option>
                      <option value="feedback">Feedback</option>
                      <option value="careers">Careers</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105 hover:shadow-lg"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Us</h2>
            <p className="text-lg text-gray-600">
              We're located in the heart of downtown, easy to reach by car or public transport.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/placeholder.svg?height=400&width=1200&text=Cafe+Storefront+and+Location"
              alt="Cafe storefront and location"
              width={1200}
              height={400}
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="font-semibold text-gray-800">Currently Open</p>
                  <p className="text-sm text-gray-600">Come visit us today!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
