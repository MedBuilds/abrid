import { Routes, Route } from "react-router-dom"
import Header from "./components/Header";
import Home from "./pages/Home";
import VehiclesPage from "./pages/VehiclesPage";
import Footer from "./components/Footer";

function App(){
  return (
    <>
      <Header />
      <main className="flex-1">
        <Routes>
          <Route index element={<Home />}/>
          <Route path="/vehicles" element={<VehiclesPage />}/>
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App;