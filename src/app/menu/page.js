import { Plus, Search } from "lucide-react"
import Image from "next/image"
import { Nav } from "@/components/Nav"

export default function MenuPage() {
  const menuItems = [
    {
      category: "Coffee",
      items: [
        {
          id: "espresso",
          name: "Espresso",
          price: 3.5,
          description: "Rich and bold single shot of our signature blend",
          image: "/images/cofee1.jpeg",
          popular: true,
          dietary: ["Vegan", "Gluten-Free"],
        },
        {
          id: "cappuccino",
          name: "Cappuccino",
          price: 4.25,
          description: "Perfect balance of espresso, steamed milk, and foam",
          image: "/images/cofee1.jpeg",
          popular: true,
          dietary: ["Vegetarian"],
        },
        {
          id: "latte",
          name: "Signature Latte",
          price: 4.75,
          description: "Smooth espresso with steamed milk and our secret touch",
          image: "/images/cofee1.jpeg",
          popular: true,
          dietary: ["Vegetarian"],
        },
        {
          id: "cold-brew",
          name: "Cold Brew",
          price: 4.0,
          description: "Slow-steeped for 12 hours, smooth and refreshing",
          image: "/images/cofee1.jpeg",
          dietary: ["Vegan", "Gluten-Free"],
        },
      ],
    },
    {
      category: "Pastries",
      items: [
        {
          id: "croissant",
          name: "Butter Croissant",
          price: 3.25,
          description: "Buttery, flaky French pastry baked fresh daily",
          image: "/placeholder.svg?height=250&width=400&text=Butter+Croissant",
          popular: true,
          dietary: ["Vegetarian"],
        },
        {
          id: "blueberry-muffin",
          name: "Blueberry Muffin",
          price: 3.75,
          description: "Fresh baked with wild blueberries and lemon zest",
          image: "/placeholder.svg?height=250&width=400&text=Blueberry+Muffin",
          dietary: ["Vegetarian"],
        },
        {
          id: "danish",
          name: "Seasonal Danish",
          price: 4.25,
          description: "Sweet pastry with seasonal fruit and cream cheese",
          image: "/placeholder.svg?height=250&width=400&text=Seasonal+Danish",
          dietary: ["Vegetarian"],
        },
        {
          id: "cinnamon-roll",
          name: "Cinnamon Roll",
          price: 4.5,
          description: "Warm, gooey cinnamon goodness with cream cheese glaze",
          image: "/placeholder.svg?height=250&width=400&text=Cinnamon+Roll",
          popular: true,
          dietary: ["Vegetarian"],
        },
      ],
    },
    {
      category: "Sandwiches",
      items: [
        {
          id: "avocado-toast",
          name: "Avocado Toast",
          price: 8.5,
          description: "Sourdough with fresh avocado, cherry tomatoes, and hemp seeds",
          image: "/placeholder.svg?height=250&width=400&text=Avocado+Toast",
          popular: true,
          dietary: ["Vegan", "Vegetarian"],
        },
        {
          id: "grilled-panini",
          name: "Grilled Panini",
          price: 9.75,
          description: "Ham, swiss cheese, tomato, and pesto on ciabatta",
          image: "/placeholder.svg?height=250&width=400&text=Grilled+Panini",
          dietary: [],
        },
        {
          id: "turkey-club",
          name: "Turkey Club",
          price: 10.25,
          description: "Turkey, bacon, lettuce, tomato, and mayo on sourdough",
          image: "/placeholder.svg?height=250&width=400&text=Turkey+Club",
          dietary: [],
        },
        {
          id: "veggie-wrap",
          name: "Mediterranean Wrap",
          price: 8.75,
          description: "Hummus, vegetables, feta, and olives in spinach tortilla",
          image: "/placeholder.svg?height=250&width=400&text=Mediterranean+Wrap",
          dietary: ["Vegetarian"],
        },
      ],
    },
    {
      category: "Desserts",
      items: [
        {
          id: "chocolate-cake",
          name: "Chocolate Cake",
          price: 5.5,
          description: "Rich chocolate cake with dark chocolate ganache",
          image: "/placeholder.svg?height=250&width=400&text=Chocolate+Cake",
          popular: true,
          dietary: ["Vegetarian"],
        },
        {
          id: "cheesecake",
          name: "New York Cheesecake",
          price: 6.25,
          description: "Creamy cheesecake with graham cracker crust",
          image: "/placeholder.svg?height=250&width=400&text=New+York+Cheesecake",
          dietary: ["Vegetarian"],
        },
        {
          id: "tiramisu",
          name: "Classic Tiramisu",
          price: 6.75,
          description: "Italian coffee-flavored dessert with mascarpone",
          image: "/placeholder.svg?height=250&width=400&text=Classic+Tiramisu",
          dietary: ["Vegetarian"],
        },
        {
          id: "fruit-tart",
          name: "Seasonal Fruit Tart",
          price: 5.75,
          description: "Pastry shell with vanilla custard and fresh fruit",
          image: "/placeholder.svg?height=250&width=400&text=Seasonal+Fruit+Tart",
          dietary: ["Vegetarian"],
        },
      ],
    },
  ]

  const categories = ["All", ...menuItems.map((category) => category.category)]

  const allItems = menuItems.flatMap((category) =>
    category.items.map((item) => ({ ...item, category: category.category })),
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <Nav />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="container mx-auto text-center">
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium animate-bounce-gentle">
            Our Menu
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mt-4 mb-6 animate-fade-in-up">
            Delicious
            <span className="text-amber-600 block">Selections</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From expertly crafted coffee to fresh pastries and hearty meals, every item is made with love and the finest
            ingredients.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search menu items..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 lg:gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 bg-amber-600 text-white shadow-lg"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {allItems.map((item, index) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="bg-amber-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                    {item.popular && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium animate-pulse">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white bg-opacity-90 backdrop-blur-sm text-gray-800 px-2 py-1 rounded-full text-sm font-bold">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>

                  {item.dietary && item.dietary.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.dietary.map((diet) => (
                        <span
                          key={diet}
                          className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium"
                        >
                          {diet}
                        </span>
                      ))}
                    </div>
                  )}

                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105 hover:shadow-lg">
                    <Plus className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
