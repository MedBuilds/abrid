import { Routes, Route } from "react-router-dom"
import Intro from "./components/Intro";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Home from "./pages/Home";
import VehiclesPage from "./pages/VehiclesPage";
import VehicleDetails from "./pages/VehicleDetails";
import Footer from "./components/Footer";

function App(){
  return (
    <>
      <Intro />
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route index element={<Home />}/>
          <Route path="/vehicles" element={<VehiclesPage />}/>
          <Route path="/vehicles/:id" element={<VehicleDetails />}/>
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App;