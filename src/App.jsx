import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import EX1 from "./pages/EX1";
import EX2 from "./pages/EX2";
import EX3 from "./pages/EX3";
import EX4 from "./pages/EX4";
import EX5 from "./pages/EX5";
import EX6 from "./pages/EX6";
import EX7 from "./pages/EX7";
import EX8 from "./pages/EX8";
import EX9 from "./pages/EX9";
import EX10 from "./pages/EX10";
import EX11 from "./pages/EX11";
import EX12 from "./pages/EX12";
import EX13 from "./pages/EX13";
import EX14 from "./pages/EX14";
import EX15 from "./pages/EX15";
import EX16 from "./pages/EX16";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ex1" element={<EX1 />} />
          <Route path="ex2" element={<EX2 />} />
          <Route path="ex3" element={<EX3 />} />
          <Route path="ex4" element={<EX4 />} />
          <Route path="ex5" element={<EX5 />} />
          <Route path="ex6" element={<EX6 />} />
          <Route path="ex7" element={<EX7 />} />
          <Route path="ex8" element={<EX8 />} />
          <Route path="ex9" element={<EX9 />} />
          <Route path="ex10" element={<EX10 />} />
          <Route path="ex11" element={<EX11 />} />
          <Route path="ex12" element={<EX12 />} />
          <Route path="ex13" element={<EX13 />} />
          <Route path="ex14" element={<EX14 />} />
          <Route path="ex15" element={<EX15 />} />
          <Route path="ex16" element={<EX16 />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
