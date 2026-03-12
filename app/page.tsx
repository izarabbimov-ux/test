"use client"

type Car = {
  name: string
  price: string
  img: string
  power: string
  engine: string
  speed: string
  acceleration: string
  desc: string
}

export default function Home() {

const cars: Car[] = [
{
name:"BMW E60",
price:"$13,000",
img:"https://images.unsplash.com/photo-1619767886558-efdc259cde1a",
power:"218 HP",
engine:"2.5L Inline 6",
speed:"240 km/h",
acceleration:"0-100 km/h 7.2s",
desc:"BMW 5 Series E60. Qulay va ishonchli biznes sedan."
},
{
name:"BMW M5 E60",
price:"$45,000",
img:"https://images.unsplash.com/photo-1626668893632-6f3a4466d22f",
power:"507 HP",
engine:"5.0L V10",
speed:"250 km/h",
acceleration:"0-100 km/h 4.7s",
desc:"Afsonaviy BMW M5 E60 sport sedan."
},
{
name:"BMW M4 CS",
price:"$72,000",
img:"https://images.unsplash.com/photo-1617531653332-bd46c24f2068",
power:"460 HP",
engine:"3.0L Twin Turbo",
speed:"280 km/h",
acceleration:"0-100 km/h 3.9s",
desc:"Yangi BMW M4 CS yuqori sport modeli."
}
]

return (

<div className="bg-black text-white min-h-screen">

{/* HERO */}

<section className="h-screen flex flex-col justify-center items-center text-center">

<h1 className="text-6xl font-bold mb-6">
BMW Premium Cars
</h1>

<p className="text-gray-400 mb-10">
BMW sport va premium avtomobillari savdosi bizda
</p>

<a
href="#cars"
className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-500 transition"
>
Mashinalarni ko‘rish
</a>

</section>


{/* CARS */}

<section id="cars" className="grid md:grid-cols-3 gap-10 p-10">

{cars.map((car,i)=>(
<div
key={i}
className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 shadow-lg"
>

<img
src={car.img}
className="h-60 w-full object-cover"
/>

<div className="p-6">

<h2 className="text-2xl font-bold mb-2">
{car.name}
</h2>

<p className="text-blue-400 text-xl mb-3">
{car.price}
</p>

<div className="text-gray-300 space-y-1 text-sm">

<p>⚡ Quvvati: {car.power}</p>
<p>🔧 Motor: {car.engine}</p>
<p>🚀 0-100: {car.acceleration}</p>
<p>🏁 Max tezlik: {car.speed}</p>

</div>

<p className="text-gray-400 mt-4">
{car.desc}
</p>

</div>

</div>
))}

</section>


{/* CONTACT */}

<section className="bg-zinc-900 p-10">

<h2 className="text-4xl text-center font-bold mb-10">
Mashinani olish uchun
</h2>

<form className="max-w-xl mx-auto flex flex-col gap-4">

<input
placeholder="Ismingiz"
className="p-3 rounded bg-black border border-gray-700"
/>

<input
placeholder="Telefon raqam"
className="p-3 rounded bg-black border border-gray-700"
/>

<button
className="bg-blue-600 p-3 rounded hover:bg-blue-500 transition"
>
Yuborish
</button>

</form>

</section>

</div>
)
}