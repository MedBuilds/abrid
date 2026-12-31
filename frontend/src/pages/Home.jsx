import Hero from "../components/Home/Hero";
import VehicleSearch from "../components/Home/VehicleSearch";
import PopularVehicles from "../components/Home/PopularVehicles";
import FAQ from "@/components/Home/FAQ";

function Home() {
    return (
        <>
            <Hero />
            <VehicleSearch />
            <PopularVehicles />
            <FAQ />
        </>
    )
}

export default Home;
