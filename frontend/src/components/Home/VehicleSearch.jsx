import { useState } from "react";

function VehicleSearch() {
    const cities = ["Casablanca", "Marrakech", "Tangier", "Rabat", "Agadir"];
    const categories = ["All", "Sports", "Executive", "SUV", "Electric"];
    const [city, setCity] = useState("Casablanca");
    const [category, setCategory] = useState("All");
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");

    return (
        <section className="mx-6 py-15 border-b border-border">
            <form onSubmit={(e) => e.preventDefault()} className="bg-surface border border-border rounded-2xl p-4 sm:p-5 shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-muted">
                        Pickup City
                    </label>
                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="h-11 px-3 rounded-xl bg-subtle text-text border border-border text-sm outline-none focus:border-accent"
                    >
                        {cities.map((city) => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-muted">
                        Vehicle Type
                    </label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="h-11 px-3 rounded-xl bg-subtle text-text border border-border text-sm outline-none focus:border-accent"
                    >
                        {categories.map((categorie) => (
                            <option key={categorie} value={categorie}>
                                {categorie}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-muted">
                        Pickup Date
                    </label>
                    <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="h-11 px-3 rounded-xl bg-subtle text-text border border-border text-sm outline-none focus:border-accent"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-muted">
                        Return Date
                    </label>
                    <input
                        type="date"
                        value={returnDate}
                        min={pickupDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="h-11 px-3 rounded-xl bg-subtle text-text border border-border text-sm outline-none focus:border-accent"
                    />
                </div>

                <button
                    type="submit"
                    className="h-11 px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold text-sm transition cursor-pointer"
                >
                    Find Cars
                </button>
            </form>
        </section>
    );
}

export default VehicleSearch;
