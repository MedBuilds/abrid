import VehicleCard from "../VehicleCard"

function Vehicles({ filteredVehicles }){
    return (
        <div className="col-span-14 lg:col-span-11">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                        Our Complete Collection 
                    </h2>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                        Explore all vehicles
                    </p>
                </div>
                <div className="relative flex flex-col justify-center">
                    <input type="text" placeholder="Search by name" className="border border-border pl-8 pr-2 py-1 rounded-lg outline-none focus:border-accent"/>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" class="lucide lucide-search preview-icon size-5 absolute left-2 text-border"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
                </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {
                    filteredVehicles.length === 0 ? (
                        <p className="p-5 rounded-lg col-span-1 sm:col-span-2 lg:col-span-3 2xl:col-span-4 text-center text-text-muted bg-surface">No vehicles available.</p>
                    ) : (
                        filteredVehicles.map((vehicle)=><VehicleCard key={vehicle.id} vehicle={vehicle}/>)
                    )
                }
            </div>
        </div>
    )
}

export default Vehicles