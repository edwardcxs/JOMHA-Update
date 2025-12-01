export default function AchievementsSection() {
  const achievements = [
    {
      title: "Tribal Food Festival",
      desc: "We proudly took part in the Culinary Event at IHM Ranchi, showcasing our authentic flavours and celebrating regional food culture with aspiring chefs and food lovers.",
      image: "/images/img-0707.jpeg",
    },
    {
      title: "Running Notations",
      desc: "We recently hosted a soulful acoustic evening at Jomha with the band Running Notations, bringing live music, warm vibes, and an unforgettable atmosphere for our guests.",
      image: "/images/img-0458.webp",
    },
    {
      title: "Spreading Little Joy",
      desc: "Our team visited a local orphanage to spend time with the children, share meals, and bring a little joy to their day. It was a heartfelt experience that reminded us of the importance of community and compassion.",
      image: "/images/img-0905.webp",
    },
  ]

  return (
    <section id="achievements" className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">Our Achievements & Participations</h2>
          <p className="text-gray-600 font-medium text-xl py-[15px] mb-0">We Have Participated Social Events at</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-3 group cursor-pointer border-2 border-transparent hover:border-[#8B2E2E]/40"
            >
              <div className="h-48 bg-gray-300 flex items-center justify-center overflow-hidden">
                {achievement.image ? (
                  <img
                    src={achievement.image || "/placeholder.svg"}
                    alt={achievement.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:rotate-2 group-hover:brightness-110"
                  />
                ) : (
                  <span className="text-gray-400">[Achievement Image]</span>
                )}
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-white">
                <h3 className="text-xl text-black mb-2 font-medium transition-colors duration-300 group-hover:text-[#8B2E2E]">
                  {achievement.title}
                </h3>
                <p className="text-gray-600 text-lg font-normal">{achievement.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
