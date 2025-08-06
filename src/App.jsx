import { Route, Routes } from "react-router-dom";
import Rout from "./routers";
import Home from "./pages/Home";
import About from "./pages/abou";
import Contact from "./pages/contact";
import Veiw from "./pages/view";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="About" element={<About />} />
        <Route path="Contact" element={<Contact />} />
        <Route path="View" element={<Veiw />} />
      </Routes>
    </div>
  );
}

export default App;
