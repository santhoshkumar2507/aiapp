import React, { useState } from "react";
import "./Style.css";
import { useNavigate } from "react-router-dom";

/* ===== LARGE MOCK DATASET ===== */
const MOCK_PLACES = {
  goa: {
    spots: [
      "Baga Beach – lively",
      "Calangute Beach – popular",
      "Fort Aguada – historic",
      "Anjuna Market – vibrant",
      "Dudhsagar Falls – scenic",
    ],
    hotels: ["Hotel Sea View", "Palm Resort", "Sunshine Inn"],
    food: ["Fisherman's Wharf", "Souza Lobo", "Cafe Lilliput"],
  },
  kerala: {
    spots: [
      "Munnar – hill station",
      "Alleppey – backwaters",
      "Varkala Beach – cliffside",
      "Thekkady – wildlife",
    ],
    hotels: ["Green Leaf Resort", "Backwater Retreat", "Hill View Stay"],
    food: ["Aryas", "Sadhya House", "Kerala Cafe"],
  },
  default: {
    spots: [
      "City Center – cultural",
      "Local Market – traditional",
      "Famous Temple – spiritual",
      "Scenic Point – viewpoint",
    ],
    hotels: ["Comfort Stay", "City Lodge", "Budget Inn"],
    food: ["Local Dhaba", "City Restaurant", "Food Court"],
  },
};

function Pro() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [persons, setPersons] = useState("");
  const [days, setdays] = useState("");
  const [budget, setBudget] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  /* ===== MOCK AI GENERATOR ===== */
  const askAI = () => {
    setLoading(true);
    setAiResponse("");

    setTimeout(() => {
      const key = location.toLowerCase();
      const data = MOCK_PLACES[key] || MOCK_PLACES.default;

      let totalBudget = Number(budget || 2000);
      let people = Number(persons || 1);
      let perDayBudget = Math.floor((totalBudget * people) / (days || 1));

      let output = `Trip Plan for ${location || "your destination"}\n\n`;

      for (let i = 1; i <= (days || 1); i++) {
        const spot1 = data.spots[i % data.spots.length];
        const spot2 = data.spots[(i + 1) % data.spots.length];
        const hotel = data.hotels[i % data.hotels.length];
        const food = data.food[i % data.food.length];

        output += `Day ${i}:\n`;
        output += `• Visit: ${spot1}, ${spot2}\n`;
        output += `• Hotel: ${hotel}\n`;
        output += `• Restaurant: ${food}\n`;
        output += `• Approx Cost: ₹${perDayBudget}\n\n`;
      }

      output += `Additional Tips:\n`;
      output += `• Start early to avoid crowds\n`;
      output += `• Use local transport for budget travel\n`;
      output += `• Keep some buffer budget for shopping\n`;

      setAiResponse(output);
      setLoading(false);
    }, 1200); // realistic delay
  };

  return (
    <div className="w-[100%]" id="pg1">
      <div className="flex ml-20 pt-4">
        <img
          className="w-17 h-17"
          src="https://img.icons8.com/?size=100&id=YyEbAVyRYrMX&format=png&color=FFD700"
          alt=""
        />
        <h1 className="pl-2 text-4xl pt-4 text-[rgb(255,223,44)] font-extrabold" id="name">
          Tripp<span className="text-white">ify</span>
        </h1>
      </div>

      <div className="w-[62%] h-30 bg-[rgba(256,256,256,0.3)] flex ml-70 mt-30 rounded-t-[5rem]">
        <button className="border-0 w-37 h-12 mt-10 rounded-3xl ml-10 text-2xl text-white" onClick={() => navigate("/")}>
          Home
        </button>
        <button className="border-0 w-37 h-12 mt-10 ml-4 rounded-3xl text-2xl text-white">
          <a href="https://www.google.com/maps" target="_blank">Trip Planner</a>
        </button>
        <button className="border-0 w-37 h-12 mt-10 ml-4 rounded-3xl text-2xl text-white" onClick={() => navigate("/explore")}>
          Explore
        </button>
        <button className="border-0 w-37 h-12 mt-10 ml-4 rounded-3xl text-2xl text-white">
          Dashboard
        </button>
        <button onClick={() => navigate("/ai-guide")} className="border-0 w-37 h-12 mt-10 ml-4 rounded-3xl text-white text-2xl">
          Help
        </button>
      </div>

      <div className="bg-[rgba(256,256,256,0.3)] w-[62%] h-auto pb-10 ml-70 rounded-b-[5rem] p-5">
        <input className="bg-[rgba(255,223,44,0.7)] w-65 h-15 ml-10 mt-10 rounded-4xl pl-5"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input className="bg-[rgba(255,223,44,0.7)] w-60 h-15 ml-5 mt-10 rounded-4xl pl-5"
          placeholder="No. of persons"
          value={persons}
          onChange={(e) => setPersons(e.target.value)}
        />
        <input className="bg-[rgba(255,223,44,0.7)] w-60 h-15 ml-5 mt-5 rounded-4xl pl-5"
          placeholder="Budget per person"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
        <input className="bg-[rgba(255,223,44,0.7)] w-65 h-15 ml-10 mt-5 rounded-4xl pl-5"
          placeholder="No. of days"
          value={days}
          onChange={(e) => setdays(e.target.value)}
        />
        <button className="w-125 h-15 rounded-4xl mt-5 text-2xl bg-[rgb(0,0,0,0.6)] text-white ml-5 mr-4"
          onClick={askAI}>
          ask AI
        </button>
      </div>

      {loading && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <p className="text-white text-2xl animate-pulse">Generating...</p>
        </div>
      )}

      {aiResponse && (
        <div className="min-h-screen bg-cover bg-center flex justify-center py-20">
          <div className="w-[62%] bg-[rgba(255,255,255,0.4)] text-white p-10 rounded-[5rem]">
            <div className="whitespace-pre-line text-2xl">{aiResponse}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pro;
