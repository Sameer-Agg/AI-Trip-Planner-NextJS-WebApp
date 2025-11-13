import React from 'react'
export const SelectTripInterestsList = [
  {
    id: 1,
    title: "Adventure",
    desc: "Thrilling activities like hiking, trekking, and water sports.",
    icon: "🏔️",
  },
  {
    id: 2,
    title: "Sightseeing",
    desc: "Explore iconic landmarks, nature spots, and hidden gems.",
    icon: "🗺️",
  },
  {
    id: 3,
    title: "Cultural",
    desc: "Dive into local traditions, festivals, and heritage sites.",
    icon: "🏛️",
  },
  {
    id: 4,
    title: "Food",
    desc: "Savor authentic cuisines and street food experiences.",
    icon: "🍲",
  },
  {
    id: 5,
    title: "Nightlife",
    desc: "Enjoy parties, live music, and city nightlife vibes.",
    icon: "🌃",
  },
  {
    id: 6,
    title: "Relaxation",
    desc: "Unwind at beaches, spas, and peaceful retreats.",
    icon: "🧘‍♂️",
  },
];


const LifestyleUi = ({OnSelectedOption}:any) => {
  return (
   <div
  className="
    grid 
    grid-cols-2 grid-rows-3         /* 📱 Mobile: 3 rows × 2 columns */
    md:grid-cols-3 md:grid-rows-2   /* 💻 Desktop: 2 rows × 3 columns */
    gap-4 mt-4 justify-center
  "
>
  {SelectTripInterestsList.map((item, key) => (
    <div
      key={key}
      onClick={() => OnSelectedOption(item.title)}
      className="
        group cursor-pointer bg-white 
        border border-gray-200 hover:border-orange-500 
        rounded-2xl p-5 flex flex-col items-center justify-center 
        shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105
      "
    >
      <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
        {item.icon}
      </div>
      <h2 className="font-semibold text-gray-800 group-hover:text-orange-600 text-center">
        {item.title}
      </h2>
      {item.desc && (
        <p className="text-xs text-gray-500 text-center mt-1 px-1">
          {item.desc}
        </p>
      )}
    </div>
  ))}
</div>


  )
}

export default LifestyleUi