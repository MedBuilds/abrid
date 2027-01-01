import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios"

function VehicleDetails(){
    const navigate = useNavigate()
    const goBack = () => navigate(-1)

    const { id } = useParams()
    const [vehicle, setVehicle] = useState([]);

    useEffect(() => {
        const getVehicles = async () => {
            const response = await axios.get(
                `http://127.0.0.1:8000/api/v1/vehicles/${id}`
            );
            setVehicle(response.data.data);
        };

        getVehicles();
    }, [id]);

    return (
        <section className="mx-6 mt-20">
            <nav className="flex gap-2 items-center text-muted mb-6">
                <button onClick={goBack} className="transition duration-300 hover:text-text cursor-pointer flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left preview-icon size-5"><path d="m15 18-6-6 6-6"/></svg>
                    Go back
                </button>
                <span>/</span>
                <Link to="/vehicles" className="transition duration-300 hover:text-text">Vehicles</Link>
                <span>/</span>
                <span className="text-text">{vehicle.name}</span>
            </nav>

            <div className="grid grid-cols-5 gap-6">
                <div className="text-xs font-semibold text-white/90 capitalize relative col-span-5 md:col-span-2">
                    <img src={vehicle.main_image} alt={vehicle.name} className="rounded-xl" />
                    <p className={`flex gap-1 items-center absolute top-3 left-3 px-3 py-1 rounded-full ${vehicle.status === "available" ? "bg-success/40" : "bg-danger/40"}`}>
                        <span className={`size-2 rounded-full ${vehicle.status === "available" ? "bg-success" : "bg-danger"}`}></span>
                        <span>{vehicle.status}</span>
                    </p>
                    {vehicle.is_popular && (
                        <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-[#08090c] backdrop-blur-md">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles preview-icon size-3"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>
                            <span>Popular</span>
                        </div>
                    )}
                </div>
                            
                <div className="col-span-5 md:col-span-3">
                    <div className="flex gap-3 items-center justify-between mb-3">
                        <h1 className="font-bold text-4xl">{vehicle.name}</h1>
                        <p className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 border border-amber-500/20 hover:bg-amber-500/15 transition-colors">
                            <span className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star preview-icon size-3 fill-amber-600"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/></svg>
                                {vehicle.average_rating?.toFixed(1)}
                            </span>
                            <span className="text-muted">
                                | {vehicle.reviews_count} {vehicle.reviews_count === 1 ? 'review' : 'reviews'}                     
                            </span>
                        </p>
                    </div>

                    <p className="text-sm sm:text-base text-muted pb-3">
                        {vehicle.brand} • {vehicle.model}
                    </p>

                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                        {vehicle.description}
                    </p>

                    <div className="flex gap-3 items-center justify-between my-12">
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl sm:text-4xl font-bold tracking-tight">
                                {vehicle.price_per_day}
                            </span>
                            <span className="text-sm font-medium text-muted">
                                / day
                            </span>
                        </div>
                        <button className="font-semibold px-6 py-2 bg-accent text-on-accent rounded-xl flex gap-2 items-center cursor-pointer transition duration-300 hover:scale-98 hover:shadow-xl hover:bg-accent-hover">
                            Reserve Now
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right preview-icon size-5"><path d="m9 18 6-6-6-6"/></svg>    
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default VehicleDetails;