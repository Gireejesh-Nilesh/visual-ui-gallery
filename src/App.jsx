import React from "react";
import Card from "./components/Carad";
const App = () => {
  const data = [
    {
      title: "Mountain Escape",
      desc: "Snow-covered mountains under a clear blue sky, perfect for adventure lovers.",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=80",
    },
    {
      title: "City Nights",
      desc: "A vibrant city skyline glowing with lights after sunset.",
      img: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=1200&auto=format&fit=crop&q=80",
    },
    {
      title: "Tropical Beach",
      desc: "Crystal clear water and white sand beaches in a tropical paradise.",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80",
    },
    
  ];

  return (
    <div className="w-full h-screen bg-black text-white flex items-center justify-center">
      <div className="w-[90%] h-[35%] flex gap-4 items-center justify-around flex-wrap">
        {data.map(function (elem, idx) {
          return (
            <div key={idx} className="group h-[50%] w-[25%] bg-gray-800 rounded-2xl flex flex-col items-center justify-start cursor-pointer hover:h-full transition-all ease duration-300">
              <Card elem={elem}/>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
