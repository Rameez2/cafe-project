import { Leaf, Heart, Users, Award, Star } from "lucide-react"
import Image from "next/image"
import { Nav } from "@/components/Nav"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & Head Roaster",
      image: "/placeholder.svg?height=300&width=400&text=Sarah+Johnson",
      bio: "With 15 years in the coffee industry, Sarah brings passion and expertise to every cup.",
    },
    {
      name: "Mike Chen",
      role: "Head Barista",
      image: "/placeholder.svg?height=300&width=400&text=Mike+Chen",
      bio: "Mike's latte art has won multiple competitions and delights customers daily.",
    },
    {
      name: "Emma Rodriguez",
      role: "Pastry Chef",
      image: "/placeholder.svg?height=300&width=400&text=Emma+Rodriguez",
      bio: "Emma creates fresh pastries daily using locally sourced, organic ingredients.",
    },
  ]

  const values = [
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: "Sustainability",
      description: "We source our beans from farms that practice sustainable agriculture and fair trade.",
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: "Community",
      description: "Building connections and supporting our local community is at the heart of what we do.",
    },
    {
      icon: <Award className="h-8 w-8 text-amber-600" />,
      title: "Quality",
      description: "Every cup is crafted with precision and care, using only the finest ingredients.",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Inclusivity",
      description: "Everyone is welcome at Brew & Bliss - we celebrate diversity and create a space for all.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Our Story</span>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mt-4 mb-6">
              Crafted with
              <span className="text-amber-600 block">Passion & Care</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Since 2018, Brew & Bliss has been more than just a coffee shop. We're a community hub where exceptional
              coffee meets genuine hospitality, creating moments that matter in every cup.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative animate-fade-in-left">
              <Image
                src="/placeholder.svg?height=500&width=600&text=Coffee+Roasting+Process"
                alt="Coffee roasting process"
                width={600}
                height={500}
                className="rounded-3xl shadow-xl object-cover w-full"
              />
              <div className="absolute top-6 right-6 bg-amber-600 text-white rounded-full p-4 animate-float">
                <Leaf className="h-6 w-6" />
              </div>
            </div>

            <div className="space-y-8 animate-fade-in-right">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">Our Journey</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Founded by Sarah Johnson, a former corporate executive turned coffee enthusiast, Brew & Bliss began as
                  a dream to create the perfect neighborhood gathering place. After traveling the world and learning
                  from master roasters, Sarah returned home with a mission: to serve exceptional coffee while building
                  genuine community connections.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  What started as a small 20-seat cafe has grown into a beloved local institution, but our core values
                  remain unchanged: quality, community, and sustainability in every cup we serve.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-amber-50 rounded-2xl hover:bg-amber-100 transition-colors">
                  <div className="text-3xl font-bold text-amber-600">50+</div>
                  <div className="text-gray-700">Coffee Varieties</div>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-2xl hover:bg-green-100 transition-colors">
                  <div className="text-3xl font-bold text-green-600">100%</div>
                  <div className="text-gray-700">Organic & Fair Trade</div>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors">
                  <div className="text-3xl font-bold text-blue-600">5</div>
                  <div className="text-gray-700">Years Serving</div>
                </div>
                <div className="text-center p-6 bg-red-50 rounded-2xl hover:bg-red-100 transition-colors">
                  <div className="text-3xl font-bold text-red-600">10K+</div>
                  <div className="text-gray-700">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, from sourcing our beans to serving our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group transform hover:scale-105 transition-all duration-300 p-6 rounded-2xl hover:shadow-lg"
              >
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-100 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
              Meet the Team
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mt-4 mb-4">The People Behind the Magic</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our passionate team brings expertise, creativity, and genuine care to every interaction.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-amber-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Recognition & Awards</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're honored to be recognized by our community and industry peers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-b from-amber-50 to-white rounded-2xl border border-amber-100">
              <Star className="h-12 w-12 text-amber-500 mx-auto mb-4 fill-current" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Best Local Coffee Shop</h3>
              <p className="text-gray-600">City Magazine 2023</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-b from-green-50 to-white rounded-2xl border border-green-100">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Sustainability Excellence</h3>
              <p className="text-gray-600">Green Business Council 2023</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-b from-blue-50 to-white rounded-2xl border border-blue-100">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Community Champion</h3>
              <p className="text-gray-600">Downtown Business Association 2022</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
