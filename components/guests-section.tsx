export default function GuestsSection() {
  const guests = [
    {
      name: "Jual Oram",
      role: "Minister of Tribal Affairs",
      desc: "Acclaimed food critic featured in international publications praising tribal culinary heritage.",
      image: "/images/jual-20oram.webp",
    },
    {
      name: "Dashrath Gagrai",
      role: "Travel Writer",
      desc: "Award-winning travel journalist documenting authentic culinary experiences worldwide.",
      image: "/images/dashrath.webp",
    },
    {
      name: "Dr. Paul Streamer",
      role: "Culinary Historian",
      desc: "Renowned culinary historian specializing in indigenous food traditions and ancestral cooking methods.",
      image: "/images/dr-paul.webp",
    },
  ]

  return (
    <section className="py-32 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 md:text-5xl text-foreground">Our Special Honored Guests</h2>
          <p className="font-medium text-xl text-gray-300">
            Distinguished visitors who appreciate authentic tribal cuisine
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {guests.map((guest, idx) => (
            <div
              key={idx}
              className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:border-[#8B2E2E]/50 hover:bg-white/10 hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group"
            >
              <div className="w-48 h-48 rounded-full mx-auto mb-6 overflow-hidden ring-4 ring-white/10 group-hover:ring-[#8B2E2E]/50 transition-all duration-500">
                <img
                  src={guest.image || "/placeholder.svg"}
                  alt={`${guest.name} - ${guest.role}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="mb-1 text-2xl font-medium text-foreground transition-colors duration-300">{guest.name}</h3>
              <p className="text-lg text-[#8B2E2E] mb-4 font-normal text-slate-300 transition-colors duration-300">
                {guest.role}
              </p>
              <p className="leading-relaxed text-lg text-foreground">{guest.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
