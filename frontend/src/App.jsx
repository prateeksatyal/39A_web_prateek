// import { BrowserRouter, Routes, Route } from "react-router-dom";
import{Routes,Route} from "react-router-dom"; 
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
// import HowItWorks from "./pages/HowItWorks";
// import Contact from "./pages/Contact";

export default function App() {
  return (
    // <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
          {/* <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/contact" element={<Contact />} /> */}
        </Route>
      </Routes>
    // </BrowserRouter>
  );
}
