import Image from "next/image"

export default function ContributionSection() {
  const contributions = [
    {
      title: "We Support Local Vendors",
      description:
        "We prioritize sourcing ingredients from local tribal vendors and farmers, supporting the community's economy. Every dish you enjoy helps sustain local livelihoods and preserves traditional farming practices.",
      image: "/images/local-vendor.webp",
      imageQuery: "tribal community gathering food donation cultural event",
    },
    {
      title: "We Feed Street Animals",
      description:
        "We believe in compassion for all beings. As part of our commitment to the community, we regularly feed street animals in our neighborhood. Every day, we provide nutritious food to stray dogs, cats, and other animals who need care. ",
      image: "/images/street-animal.jpg",
      imageQuery: "sustainable farming organic tribal ingredients eco friendly practices",
    },
  ]

  return (
    <section className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">Our Contributions</h2>
          <p className="text-gray-600 text-xl font-medium">
            Making a positive impact through culture and sustainability
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {contributions.map((contribution, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer border-2 border-transparent hover:border-[#8B2E2E]/30"
            >
              <div className="h-64 relative overflow-hidden bg-gray-300">
                <Image
                  src={contribution.image || "/placeholder.svg"}
                  alt={contribution.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-105"
                />
              </div>
              <div className="p-8 transition-colors duration-300 group-hover:bg-white">
                <h3 className="text-2xl text-black mb-4 font-semibold transition-colors duration-300 group-hover:text-[#8B2E2E]">
                  {contribution.title}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">{contribution.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
