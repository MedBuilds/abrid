import { useState } from "react";
import VehicleCard from "./VehicleCard";

function Vehicles({ filteredVehicles }) {
    const [search, setSearch] = useState("");
    const handleSearch = (e) => setSearch(e.target.value);
    const vehicles = filteredVehicles.filter((vehicle) =>
        vehicle.name.toLowerCase().trim().includes(search.toLowerCase().trim())
    );
    const displayedVehicles = search ? vehicles : filteredVehicles;

    return (
        <div className="col-span-14 lg:col-span-11">
            <div className="flex flex-col items-end justify-between gap-4 sm:flex-row">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                        Explore all vehicles
                    </p>
                    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                        Our Complete Collection
                    </h2>
                </div>
                <div className="relative flex flex-col justify-center">
                    <input
                        type="text"
                        value={search}
                        onChange={handleSearch}
                        placeholder="Search by name"
                        className="border border-border text-accent/50 focus:text-text bg-surface px-8 py-1 rounded-lg outline-none focus:border-accent/50 caret-accent"
                    />
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-search preview-icon size-5 absolute left-2 text-accent/50"
                    >
                        <path d="m21 21-4.34-4.34" />
                        <circle cx="11" cy="11" r="8" />
                    </svg>
                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="absolute right-2 bg-accent/10 p-0.5 transition duration-300 hover:scale-97 hover:bg-accent/8 ease-in-out rounded-full cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-x preview-icon size-5"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {displayedVehicles.length === 0 ? (
                    <p className="p-5 rounded-lg col-span-1 sm:col-span-2 lg:col-span-3 2xl:col-span-4 text-center text-text-muted bg-surface">
                        {search ? "No match found." : "No available vehicles."}
                    </p>
                ) : (
                    displayedVehicles.map((vehicle) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} />
                    ))
                )}
            </div>
        </div>
    );
}

export default Vehicles;
