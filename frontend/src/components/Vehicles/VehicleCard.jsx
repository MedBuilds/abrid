import { Link } from "react-router-dom";

function VehicleCard({ vehicle }) {
    return (
        <Link to={`/vehicles/${vehicle.id}`} className="group bg-surface border border-border rounded-2xl overflow-hidden flex flex-col justify-between transition hover:border-accent/60">
            <div className="relative h-52 overflow-hidden bg-canvas">
                <img
                    src={vehicle.main_image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="hidden group-hover:flex absolute top-3 left-3 text-xs font-semibold text-on-accent gap-2">
                    <span className="bg-accent/60 px-2 py-1 rounded-full">
                        {vehicle.transmission}
                    </span>
                    <span className="bg-accent/60 px-2 py-1 rounded-full">
                        {vehicle.fuel_type}
                    </span>
                    <span className="bg-accent/60 px-2 py-1 rounded-full">
                        {vehicle.seats} Seats
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col gap-4">
                <div>
                    <h3 className="text-2xl font-bold text-text mt-0.5">
                        {vehicle.name}
                    </h3>
                    <p className="text-sm text-muted">
                        {vehicle.description}
                    </p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="flex gap-2 items-center text-right">
                        <span className="text-lg font-bold text-text">
                            {vehicle.price_per_day}
                        </span>
                        <span className="block text-xs text-muted"> DH / day</span>
                    </p>
                    <button className="px-5 py-2 rounded-xl bg-accent hover:bg-accent-hover text-canvas text-sm font-semibold transition cursor-pointer">
                        Book Now
                    </button>
                </div>
            </div>
        </Link>
    );
}

export default VehicleCard;
