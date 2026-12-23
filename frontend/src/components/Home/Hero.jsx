import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function Hero() {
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

    const heroVehicles = vehicles.filter((vehicle) => vehicle.is_hero);
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(null);
    const activeVehicle = heroVehicles[activeIndex];

    return (
        <section className="text-hero-text relative flex flex-col justify-center bg-gray-600 overflow-hidden">
            <Swiper
                loop
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                slidesPerView={"auto"}
                speed={500}
                modules={[Autoplay]}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                }}
            >
                {heroVehicles.map((vehicle) => (
                    <SwiperSlide>
                        <img
                            src={vehicle.main_image}
                            alt={`${vehicle} image`}
                            className="h-screen w-screen object-cover"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="text-hero-text absolute w-screen z-10 inset-x-0 p-6">
                <h1 className="text-hero-text/70 text-sm rounded-full border border-accent/60 w-fit max-w-1/2 px-3 py-1 bg-accent/40 mb-2">
                    • Find Your Perfect Drive
                </h1>
                <p className="text-9xl mb-7">{activeVehicle?.name}</p>
                <div className="w-1/3 grid grid-cols-2 gap-7">
                    <div>
                        <p className="text-hero-accent font-semibold text-lg">SPEED</p>
                        <p className="text-hero-text/90 text-2xl">{activeVehicle?.top_speed_kmh} <span className="text-lg text-hero-text/75">KM/H</span></p>
                    </div>
                    <div>
                        <p className="text-hero-accent font-semibold text-lg">ACCELERATION</p>
                        <p className="text-hero-text/90 text-2xl">{activeVehicle?.acceleration_0_100} <span className="text-lg text-hero-text/75">S</span></p>
                    </div>
                    <div>
                        <p className="text-hero-accent font-semibold text-lg">SEATS</p>
                        <p className="flex items-center gap-1 text-hero-text/90 text-2xl">
                            {activeVehicle?.seats} 
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-person-sitting preview-icon size-6 text-hero-text/75"><path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9"/><path d="M17 21v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8"/><circle cx="10" cy="4" r="1" fill="currentColor"/></svg>    
                        </p>
                    </div>
                    <div>
                        <p className="text-hero-accent font-semibold text-lg">PRICE</p>
                        <p className="text-hero-text/90 text-2xl">{activeVehicle?.price_per_day} <span className="text-lg text-hero-text/75">DH/Day</span></p>
                    </div>
                </div>

                <div className="flex gap-5 mt-15 mb-10">
                    <button className="text-xl px-10 py-3 rounded-xl leading-none border border-accent bg-accent transition duration-300 text-on-accent hover:border-accent-hover hover:bg-accent-hover hover:scale-98 hover:shadow-lg cursor-pointer">
                        Book Now
                    </button>
                    <Link to={`vehicles/${activeVehicle?.id}`} className="text-xl px-10 py-3 rounded-xl leading-none border border-muted backdrop-blur-lg transition duration-300 hover:border-accent-hover hover:bg-accent-hover hover:scale-98 hover:shadow-lg hover:text-on-accent cursor-pointer">
                        Explore Vehicle
                    </Link>
                </div>
            </div>
            <div className="absolute bottom-6 inset-x-6 z-10 flex justify-between items-end">
                <div className="flex items-center gap-3 text-muted">
                    <button onClick={() => swiperRef.current?.slidePrev()} className="transition duration-300 hover:scale-98 flex flex-col items-center justify-center cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-left preview-icon size-7"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>

                    <button onClick={() => swiperRef.current?.slideNext()} className="transition duration-300 hover:scale-98 flex flex-col items-center justify-center cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-right preview-icon size-7"
                        >
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>

                    <div className="flex gap-2">
                        {heroVehicles.map((vehicle, index) => (
                            <button
                                key={vehicle.id}
                                className={`cursor-pointer h-1 w-4 bg-muted/50 transition duration-500 ${
                                    activeIndex === index
                                        ? "rounded-lg w-8 bg-muted/100"
                                        : "rounded-full"
                                }`}
                                onClick={() =>
                                    swiperRef.current?.slideToLoop(index)
                                }
                            ></button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col items-center gap-6">
                    <p className="-rotate-90 text-hero-text/50">Scroll</p>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mouse preview-icon size-11 p-2.5 rounded-full border border-muted text-hero-text/50"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/></svg>
                </div>
            </div>

            <div className="absolute inset-0 z-5 bg-black/35 pointer-events-none" />
            <div className="absolute inset-0 z-5 pointer-events-none bg-linear-to-r from-black/70 via-black/25 to-transparent" />
            <div className="absolute inset-0 z-5 pointer-events-none bg-linear-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute inset-0 z-5 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(61,66,102,0.30),transparent_55%)]" />
            <div className="h-1/7 absolute bottom-0 w-full z-5 bg-linear-to-t from-black to-transparent pointer-events-none" />
        </section>
    );
}

export default Hero;
