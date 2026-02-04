import { BrowserRouter, Routes, Route } from "react-router-dom";
import Pro from "./Components/Pro";
import Explore from "./Components/Explore";
import AIChatbot from "./Components/AIchatbot";
import Homepage from "./Components/Homepage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/main" element={<Pro />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/ai-guide" element={<AIChatbot />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
