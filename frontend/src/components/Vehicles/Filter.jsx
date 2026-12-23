import { Slider } from "@/components/ui/slider"

function Filter({ min, max, minPrice, setMinPrice, maxPrice, setMaxPrice, categories, selectedCategorie, setSelectedCategorie, fuel_types, selectedFuelType, setSelectedFuelType}){
    const resetFilter = () => {
        setSelectedCategorie(null)
        setSelectedFuelType(null)
        setMinPrice(min)
        setMaxPrice(max)
    }

    return (
        <div className="h-fit hidden lg:block col-span-3 bg-surface sticky top-20 rounded-lg border border-border p-3">
            <div className="flex gap-2 items-center justify-between">
                <h2 className="font-semibold tracking-tight text-2xl">Filter</h2>
                <button onClick={resetFilter} className="cursor-pointer transition duration-300 hover:scale-105 hover:text-accent">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-cw preview-icon size-5"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                </button>
            </div> 

            <hr className="border-border my-3" />
            <h3 className="font-semibold tracking-tight mb-3 text-muted">Price</h3>
            <div className="flex items-center justify-between text-xs text-text/50 mb-2">
                <p><span className="text-text">{minPrice}</span> DH</p>
                <p><span className="text-text">{maxPrice}</span> DH</p>
            </div>
            <Slider
                value={[minPrice, maxPrice]}
                min={min}
                max={max}
                step={100}
                className="w-full mb-5"
                onValueChange={(values) => {
                    setMinPrice(values[0]);
                    setMaxPrice(values[1]);
                }}            
            />
            
            <hr className="border-border my-3" />
            <h3 className="font-semibold tracking-tight mb-3 text-text-muted">Category</h3>
            <div className="flex flex-col gap-2 text-sm">
                <button onClick={()=>setSelectedCategorie(null)} className={`w-full text-left p-2 cursor-pointer hover:bg-accent/10 ${!selectedCategorie && "rounded-lg bg-accent/20 hover:bg-accent/20"}`}>
                    All categories
                </button>
                {categories.map((categorie)=>
                    <button onClick={()=>setSelectedCategorie(categorie)} key={categorie} className={`w-full text-left p-2 rounded-lg cursor-pointer hover:bg-accent/10 ${categorie === selectedCategorie && "rounded-lg bg-accent/20 hover:bg-accent/20"}`}>
                        {categorie}
                    </button>
                )}
            </div>

            <hr className="border-border my-3" />
            <h3 className="font-semibold tracking-tight mb-3 text-text-muted">Brand</h3>
            <div className="text-sm flex flex-col gap-2">
                <button onClick={()=>setSelectedFuelType(null)} className={`w-full text-left p-2 cursor-pointer hover:bg-accent/10 ${!selectedFuelType && "rounded-lg bg-accent/20 hover:bg-accent/20"}`}>
                    All fuel types
                </button>
                {fuel_types.map((fuel_type)=>
                    <button onClick={()=>setSelectedFuelType(fuel_type)} key={fuel_type} className={`w-full text-left p-2 rounded-lg cursor-pointer hover:bg-accent/10 ${fuel_type === selectedFuelType && "rounded-lg bg-accent/20 hover:bg-accent/20"}`}>
                        {fuel_type}
                    </button>
                )}
            </div>
        </div>
    )
}

export default Filter