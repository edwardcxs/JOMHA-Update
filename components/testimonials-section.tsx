"use client"

import { Star } from "lucide-react"

export default function TestimonialsSection() {
  const reviews = [
    {
      name: "Rajnikant",
      rating: 5,
      date: "4 months ago",
      text: "Jomha is a unique gem that offers an authentic taste of tribal cuisine in a warm and rustic setting. The earthy decor and traditional artifacts immediately transport you to the heart of tribal culture. The food is the real highlight—flavors are bold, smoky, and rooted in age-old cooking techniques. Dishes like smoked bamboo chicken and millet rotis are both delicious and memorable. The staff is friendly and eager to explain the origins of each dish, adding a personal touch to the meal. Jomha is a must-visit for anyone curious to explore the rich and lesser-known flavors of tribal India.",
    },
    {
      name: "Rakesh Kumar Mahanta",
      rating: 5,
      date: "5 months ago",
      text: "Absolutely loved the food! The flavors were rich, earthy, and reminded me so much of traditional Mayurbhanj cuisine. A true taste of tribal heritage — simple, soulful, and unforgettable. Highly recommend!",
    },
    {
      name: "Atish Niketan",
      rating: 5,
      date: "2 months ago",
      text: "We recently visited Jomha Restaurant and ordered their Bamboo Biryani and Chicken Biryani, and both were absolutely delicious — full of authentic flavor and rich aroma. The staff behavior was very polite and welcoming, which made the experience even better. But what truly makes Jomha stand out is its tribal atmosphere. The decor, music, and overall vibe beautifully reflect tribal culture, giving a warm and earthy feel that’s rare to find in modern restaurants. It felt like a perfect blend of tradition and taste. Highly recommended for anyone who wants great food with a cultural touch!",
    },
    {
      name: "Anannya Ganguly",
      rating: 5,
      date: "10 days ago",
      text: "The food was extremely tasty and as they presented their tradition it was fabulous! Karan, Mahadev and Sikandar thank you for your service 😊",
    },
    {
      name: "KALPANA SAHU",
      rating: 5,
      date: "1 month ago",
      text: "Recently I visited to jomha restaurant with my family..! They really loved it, the staff members are very humble and polite as well as very respectful towards their customers ---- the taste of their foods are really very delicious, we ordered bamboo chicken, patra poda Chicken,tawa roti, and mutton. All the foods were delicious but bamboo chicken was the most favouble and authentic delicious! We really love it and also their behaviour towards us make environment more beautiful..! Must visit this place with friends and family",
    },
    {
      name: "Manna Holy Wheat",
      rating: 4,
      date: "1 month ago",
      text: "The food was great, the ambience was lovely, and the person who served us was very friendly. The only thing was the service was a bit delayed — if they could just give a heads-up that the food might take a little time to prepare, it would solve everything else. Overall, a really nice experience!",
    },
  ]

  return (
    <section className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 md:text-5xl text-black">What Our Customers Say</h2>
          <p className="text-xl font-medium text-slate-500">Real experiences from our valued customers</p>

          <div className="flex flex-col items-center gap-4 mt-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <span className="text-4xl font-bold text-black">4.7</span>
                <div className="flex gap-0.5 ml-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${
                        i < 4 || (i === 4 && 0.7 > 0.5)
                          ? "fill-yellow-400 text-yellow-400"
                          : i === 4
                            ? "fill-yellow-400/50 text-yellow-400"
                            : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-slate-600 text-lg">Based on Google Reviews</span>
            </div>

            <a
              href="https://www.google.com/search?client=ubuntu&channel=fs&q=jomha+restaurant+review#lrd=0x3a2019a5a732f8d5:0x10a0e566c4dc6eb9,1,,,,"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-[#8B2E2E] hover:bg-[#6B2323] text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Write a Review
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="border border-border rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 bg-black"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{review.name}</h3>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
