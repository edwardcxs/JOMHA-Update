"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import GalleryCarousel from "@/components/gallery-carousel"

export default function FullMenu() {
  const menuCategories = {
    "Jomha Special": [
      { name: "ALOO PARATHA", desc: "Potato-filled flatbread with butter" },
      { name: "SUCHA BIRYANI GRAVY", desc: "Fragrant rice with tribal masala" },
      { name: "DOSA MARAG VEG", desc: "Traditional vegetable curry" },
      { name: "DOSA MARAG NON VEG", desc: "Tender meat in traditional sauce" },
      { name: "LIVER MASALA", desc: "Spiced liver preparation" },
      { name: "JOR PATHA SPECIAL", desc: "Layered bread with tribal flavors" },
      { name: "BAMBOO BIRYANI", desc: "Authentic tribal biryani with aromatic rice" },
      { name: "BAMBOO MUTTON BIRYANI", desc: "Slow-cooked mutton biryani" },
      { name: "BAMBOO FISH BIRYANI", desc: "Fresh fish biryani with spices" },
      { name: "DESI CHICKEN (PC)", desc: "Free-range chicken tribal style" },
      { name: "DESI MUTTON (PC)", desc: "Traditional mutton preparation" },
      { name: "VEG JAR RA", desc: "Mixed vegetable tribal dish" },
      { name: "PANTHER PATA (HM PC)", desc: "Leaf-wrapped specialty" },
      { name: "PATRA PODA", desc: "Fish wrapped in banana leaves and herbs" },
      { name: "JOMHA PUNDA", desc: "House special ground meat dish" },
    ],
    "Jomha Handi Special": [
      { name: "HANDI CHICKEN", desc: "Clay pot cooked chicken" },
      { name: "HANDI MUTTON", desc: "Clay pot cooked mutton" },
      { name: "HANDI FISH", desc: "Clay pot cooked fish" },
      { name: "HANDI MUTTON BIRYANI", desc: "Fragrant mutton in clay pot" },
      { name: "DESI CHICKEN HANDI", desc: "Free-range chicken clay pot" },
    ],
    "Jomha Patra Poda": [
      { name: "CHICKEN PATRA PODA", desc: "Chicken wrapped in banana leaves" },
      { name: "FISH PATRA PODA", desc: "Fish wrapped in banana leaves" },
      { name: "MUSHROOM PATRA PODA", desc: "Mushroom wrapped specialty" },
      { name: "PRAWN PATRA PODA", desc: "Prawn wrapped in banana leaves" },
    ],
    "Starter Veg": [
      { name: "DOSA FALOODA", desc: "Crispy dosa with creamy layers" },
      { name: "MAIDA VEG MUNCHURAM", desc: "Fried vegetable preparation" },
      { name: "MUSHROOM FALOODA", desc: "Mushroom with sweet topping" },
      { name: "MUSHROOM CHILLY", desc: "Spiced mushroom stir-fry" },
      { name: "PANEER CHILLY", desc: "Cottage cheese with chilies" },
      { name: "CORN CHAT", desc: "Corn salad with spices" },
    ],
    "Starter Non Veg": [
      { name: "CHICKEN FALOODA", desc: "Crispy chicken special" },
      { name: "CHICKEN CHILLY", desc: "Spiced chicken preparation" },
      { name: "GARLIC CHICKEN", desc: "Aromatic garlic chicken" },
      { name: "CHICKEN DIRTY FRY", desc: "Crispy fried chicken" },
    ],
    "Indian Bread": [
      { name: "TARA ROTI", desc: "Traditional flatbread" },
      { name: "BUTTER NAAN", desc: "Soft naan with butter" },
      { name: "MASALA PAPAD", desc: "Spiced thin crisp bread" },
      { name: "RAGI ROTI", desc: "Millet flour flatbread" },
      { name: "BAIDA ROTI", desc: "Egg-filled flatbread" },
      { name: "DESI GHEE KA PARATHA", desc: "Ghee-cooked flatbread" },
    ],
    Greens: [
      { name: "HARA BHARA SALAD", desc: "Fresh green salad" },
      { name: "ONION SALAD", desc: "Simple onion salad" },
    ],
    "Veg Main Course": [
      { name: "ALOO BHOPAL", desc: "Potato curry" },
      { name: "MASALA PANEER SPECIAL", desc: "Paneer in tribal masala" },
      { name: "PANEER MASALA", desc: "Cottage cheese curry" },
      { name: "AALOO PATAL CURRY", desc: "Potato leaf curry" },
      { name: "AALOO DAM DI MARG", desc: "Slow-cooked potatoes" },
      { name: "MUSHROOM CURRY", desc: "Mushroom in spiced gravy" },
      { name: "PANEER BHARTA", desc: "Crumbled paneer curry" },
      { name: "PANEER DI PULAO", desc: "Paneer rice preparation" },
      { name: "CHANNA MASALA", desc: "Chickpea curry" },
      { name: "VEG JIM FRY", desc: "Mixed vegetable stir-fry" },
      { name: "ALOO JIM FRY", desc: "Potato stir-fry" },
    ],
    "Non-Veg Main Course": [
      { name: "CHICKEN BIRYANI", desc: "Fragrant chicken rice" },
      { name: "MUTTON BIRYANI", desc: "Slow-cooked mutton rice" },
    ],
    Rice: [
      { name: "PLAIN RICE", desc: "Steamed white rice" },
      { name: "JEERA RICE", desc: "Cumin-flavored rice" },
      { name: "GREEN PEAS RICE", desc: "Rice with peas" },
      { name: "RED RICE", desc: "Red rice preparation" },
    ],
    Curry: [
      { name: "ALOO CURRY", desc: "Potato curry" },
      { name: "EGG CURRY", desc: "Spiced egg preparation" },
      { name: "CHICKEN CURRY (VEG/SPC)", desc: "Chicken in gravy" },
      { name: "CHICKEN CURRY (VEG/SPC)", desc: "Chicken curry special" },
      { name: "SALT FRY", desc: "Salt and spice preparation" },
      { name: "TAIGA", desc: "Traditional taiga dish" },
    ],
    Thali: [
      { name: "VEG THALI", desc: "Vegetarian platter" },
      { name: "NON VEG THALI", desc: "Non-vegetarian platter" },
      { name: "FISH THALI", desc: "Fish specialty platter" },
      { name: "CHICKEN THALI", desc: "Chicken specialty platter" },
      { name: "MUTTON THALI", desc: "Mutton specialty platter" },
    ],
    Beverages: [
      { name: "RICE TEA", desc: "Traditional rice tea" },
      { name: "REGULAR TEA", desc: "Standard tea" },
      { name: "COFFEE", desc: "Brewed coffee" },
      { name: "ICED COFFEE", desc: "Chilled coffee" },
      { name: "MASALA COLDS DRINK", desc: "Spiced cold drink" },
      { name: "PLAIN LASSI", desc: "Yogurt drink" },
      { name: "UCHI LASSI", desc: "Thick yogurt drink" },
      { name: "BLUE LAGOON", desc: "Blue colored drink" },
      { name: "COLD COFFEE", desc: "Cold coffee special" },
      { name: "MADRAS SHAKE", desc: "Milkshake special" },
    ],
    Dessert: [
      { name: "RED RICE KHEER", desc: "Red rice pudding" },
      { name: "GULAB JAMOON", desc: "Sweet dumplings" },
      { name: "MABHA LASOD (DUMBS)", desc: "Sweet preparation" },
    ],
  }

  const [activeCategory, setActiveCategory] = useState("Jomha Special")

  return (
    <section className="py-20 px-4 md:px-8 bg-white pt-24">
      <div className="max-w-6xl mx-auto my-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-[#800000] mb-4">{"JOMHA Full Menu"}</h1>
          <p className="text-gray-600 text-lg font-medium">
            Explore our complete collection of authentic tribal cuisine
          </p>
        </div>

        <Tabs defaultValue="Jomha Special" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 mb-12 bg-transparent h-auto p-0">
            {Object.keys(menuCategories).map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="data-[state=active]:bg-[#800000] data-[state=active]:text-white rounded-lg px-3 py-2 text-sm md:text-base font-semibold border-2 border-[#800000] text-[#800000] hover:bg-[#800000]/10 transition-colors"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(menuCategories).map(([category, items]) => (
            <TabsContent key={category} value={category} className="space-y-3">
              <ul className="space-y-2">
                {items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 py-2 border-b border-gray-200 hover:bg-gray-50 px-2 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-bold text-[#800000] text-base">{item.name}</p>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
