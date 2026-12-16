const vehicles = [
    {
        "id": 1,
        "name": "Mercedes",
        "brand": "Mercedes",
        "model": "Mercedes",
        "description": "A comfortable city car for everyday driving.",
        "price_per_day": 1950,
        "seats": 4,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 380,
        "acceleration_0_100": 4.8,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": ["/vehicles/mercedes.jpg"],
        "is_hero": true,
        "is_popular": false
    },
    {
        "id": 2,
        "name": "Audi RS7",
        "brand": "Audi",
        "model": "RS7 Sportback",
        "description": "A luxurious sports sedan with exceptional power and performance.",
        "price_per_day": 1800,
        "seats": 5,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 305,
        "acceleration_0_100": 3.6,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": ["/vehicles/audi.jpg"],
        "is_hero": true,
        "is_popular": true
    },
    {
        "id": 3,
        "name": "Shelby Cobra",
        "brand": "Shelby",
        "model": "Cobra 427",
        "description": "An iconic American classic with timeless design and raw power.",
        "price_per_day": 2500,
        "seats": 2,
        "transmission": "manual",
        "fuel_type": "petrol",
        "top_speed_kmh": 265,
        "acceleration_0_100": 4.2,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": ["/vehicles/shelby.jpg"],
        "is_hero": true,
        "is_popular": false
    },
    {
        "id": 4,
        "name": "BMW M4",
        "brand": "BMW",
        "model": "M4 Competition",
        "description": "An elegant sports coupe delivering outstanding performance and precision.",
        "price_per_day": 2100,
        "seats": 4,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 290,
        "acceleration_0_100": 3.5,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": ["/vehicles/bmw.jpg"],
        "is_hero": true,
        "is_popular": true
    },
    {
        "id": 5,
        "name": "Porsche 911",
        "brand": "Porsche",
        "model": "911 Carrera",
        "description": "An iconic sports car combining exceptional performance with everyday comfort.",
        "price_per_day": 2300,
        "seats": 4,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 293,
        "acceleration_0_100": 4.1,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": ["/vehicles/porsche.jpg"],
        "is_hero": false,
        "is_popular": true
    },
    {
        "id": 6,
        "name": "Range Rover Sport",
        "brand": "Land Rover",
        "model": "Sport SV",
        "description": "A premium SUV combining luxury, comfort, and impressive power.",
        "price_per_day": 2200,
        "seats": 5,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 290,
        "acceleration_0_100": 3.8,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": [],
        "is_hero": false,
        "is_popular": true
    },
    {
        "id": 7,
        "name": "Ford Mustang",
        "brand": "Ford",
        "model": "Mustang GT",
        "description": "An iconic American muscle car with a powerful engine and sporty design.",
        "price_per_day": 1600,
        "seats": 4,
        "transmission": "manual",
        "fuel_type": "petrol",
        "top_speed_kmh": 250,
        "acceleration_0_100": 4.4,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": [],
        "is_hero": false,
        "is_popular": true
    },
    {
        "id": 8,
        "name": "Lamborghini Huracan",
        "brand": "Lamborghini",
        "model": "Huracan EVO",
        "description": "An Italian supercar featuring an aggressive design and breathtaking performance.",
        "price_per_day": 4500,
        "seats": 2,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 325,
        "acceleration_0_100": 2.9,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": [],
        "is_hero": false,
        "is_popular": true
    },
    {
        "id": 9,
        "name": "Tesla Model S",
        "brand": "Tesla",
        "model": "Model S Plaid",
        "description": "A high-performance electric sedan with incredible acceleration and cutting-edge technology.",
        "price_per_day": 1900,
        "seats": 5,
        "transmission": "automatic",
        "fuel_type": "electric",
        "top_speed_kmh": 322,
        "acceleration_0_100": 2.1,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": [],
        "is_hero": false,
        "is_popular": false
    },
    {
        "id": 10,
        "name": "Toyota Supra",
        "brand": "Toyota",
        "model": "GR Supra",
        "description": "A Japanese sports coupe built for dynamic driving and an exhilarating experience.",
        "price_per_day": 1400,
        "seats": 2,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 250,
        "acceleration_0_100": 4.1,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": [],
        "is_hero": false,
        "is_popular": false
    },
    {
        "id": 11,
        "name": "Mercedes G63",
        "brand": "Mercedes",
        "model": "AMG G63",
        "description": "A luxury SUV combining rugged capability, bold design, and outstanding performance.",
        "price_per_day": 2800,
        "seats": 5,
        "transmission": "automatic",
        "fuel_type": "petrol",
        "top_speed_kmh": 240,
        "acceleration_0_100": 4.5,
        "status": "available",
        "category": {
            "id": 1,
            "name": "Car",
            "slug": "car"
        },
        "images": [],
        "is_hero": false,
        "is_popular": true
    }
];

export default vehicles;