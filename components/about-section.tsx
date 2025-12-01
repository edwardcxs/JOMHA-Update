export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-4 bg-white md:px-[30px] border-card border-2 border-dashed">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">About JOMHA</h2>
          <p className="text-gray-600 font-medium text-xl">
            A celebration of tribal heritage through authentic cuisine and cultural experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="p-8 bg-gray-50 rounded-lg py-8 px-0 mx-0">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-4">📖</div>
              <h3 className="text-3xl text-black font-semibold">Our Story</h3>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              {
                "The Tribal Cuisine Restaurant, a premium dining destination in Rourkela that celebrates the soulful essence of India\'s tribal heritage. Derived from the HO tribe\'s word for \"food,\" JOMHA blends authentic tribal recipes, earthy aesthetics, and a warm village-inspired ambience. Every dish tells a story of tradition, love, and culture—crafted to give you a meaningful, flavorful, and unforgettable dining experience rooted in authenticity."
              }
            </p>
          </div>

          <div className="p-8 bg-gray-50 rounded-lg px-0 mx-0">
            <div className="flex items-center mb-4">
              <div className="text-3xl mr-4">🎯</div>
              <h3 className="text-3xl text-black font-semibold">Our Mission</h3>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg mx-0 my-0">
              {
                "The aim of JOMHA is to preserve and promote the essence of India\'s tribal heritage through authentic cuisine, art, and ambience. We strive to create a meaningful bridge between tradition and modern dining, offering guests a soulful experience rooted in culture and community. Every dish, every detail at JOMHA reflects our purpose — to celebrate, empower, and honor the beauty of tribal life."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
