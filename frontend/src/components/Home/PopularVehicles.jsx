import { useEffect, useState } from "react";
import axios from "axios";
import VehicleCard from "./VehicleCard";

function PopularVehicles() {
    const [vehicles, setVehicles] = useState([])

    useEffect(()=>{
        const getVehicles = async () => {
            const response = await axios.get('http://127.0.0.1:8000/api/v1/vehicles/')
            setVehicles(response.data.data)
        }

        getVehicles()
    }, [])

    const popularVehicles = vehicles.filter((vehicle) => vehicle.is_popular).slice(0,3);

    return (
        <section id="popular-vehicles" className="w-full py-16 px-4 sm:px-8 bg-bg text-text">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-red mb-2">
                        Top Picks
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        Popular Vehicles
                    </h2>
                </div>
                <a href="" className="transition duration-300 hover:scale-103 hover:text-red">Browse full catalog →</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularVehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
            </div>
        </section>
    );
}

export default PopularVehicles;
