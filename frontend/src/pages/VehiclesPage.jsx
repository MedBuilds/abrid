import { useState, useEffect } from "react";
import axios from "axios";
import Filter from "../components/Vehicles/Filter";
import Vehicles from "../components/Vehicles/Vehilces";

function VehiclesPage() {
    const [vehicles, setVehicles] = useState([]);

    useEffect(() => {
        const getVehicles = async () => {
            const response = await axios.get(
                "http://127.0.0.1:8000/api/v1/vehicles/"
            );
            setVehicles(response.data.data);
        };

        getVehicles();
    }, []);

    const categories = [...new Set(vehicles.map(vehicle=>vehicle.category.name))]
    const [selectedCategorie, setSelectedCategorie] = useState(null)

    const fuel_types = [...new Set(vehicles.map(vehicle=>vehicle.fuel_type))]
    const [selectedFuelType, setSelectedFuelType] = useState(null)

    const min = vehicles.length && Math.min(...vehicles.map(v => v.price_per_day))
    const max = vehicles.length && Math.max(...vehicles.map(v => v.price_per_day))

    const [minPrice, setMinPrice] = useState(min)
    const [maxPrice, setMaxPrice] = useState(max) 

    useEffect(() => {
        if (vehicles.length) {
            setMinPrice(Math.min(...vehicles.map(v => v.price_per_day)));
            setMaxPrice(Math.max(...vehicles.map(v => v.price_per_day)));
        }
    }, [vehicles]);

    const filteredVehicles = vehicles.filter((vehicle)=>{
        return ((!selectedCategorie || selectedCategorie === vehicle.category.name) && (!selectedFuelType || selectedFuelType === vehicle.fuel_type)) && (vehicle.price_per_day >= minPrice) && (vehicle.price_per_day <= maxPrice)
    }).slice(0,5)

    return (
        <section className="m-7 mt-20 pb-10 grid grid-cols-14 gap-6">
            <Filter min={min} max={max} minPrice={minPrice} setMinPrice={setMinPrice} maxPrice={maxPrice} setMaxPrice={setMaxPrice} categories={categories} selectedCategorie={selectedCategorie} setSelectedCategorie={setSelectedCategorie} fuel_types={fuel_types} selectedFuelType={selectedFuelType} setSelectedFuelType={setSelectedFuelType}/>
            <Vehicles filteredVehicles={filteredVehicles}/>
        </section>
    );
}
export default VehiclesPage;
