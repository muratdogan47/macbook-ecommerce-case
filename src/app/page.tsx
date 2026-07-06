import Link from "next/link";
import { products } from "../data/products";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto p-8 font-sans mt-10">
      
    
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight">
          Hangi Mac sizin için uygun?
        </h1>
        <p className="text-xl text-gray-500 mt-6">
          İhtiyaçlarınıza en uygun modeli seçin ve özelleştirin.
        </p>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((product) => (
          <Link 
            href={`/product/${product.id}`} 
            key={product.id} 
            className="group flex flex-col items-center bg-gray-50 rounded-[2.5rem] p-12 transition-all duration-300 hover:bg-gray-100 hover:shadow-xl"
          >
            <div className="h-64 flex items-center justify-center mb-8">
              <img 
                src={product.listingImage} 
                alt={product.name} 
                className="max-h-full object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-md" 
              />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900">{product.name}</h2>
            <p className="text-lg font-medium text-gray-600 mt-3">
             {product.basePrice.toLocaleString("tr-TR")} ₺&apos;den başlayan fiyatlarla
            </p>
            
            <span className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-transform group-hover:bg-blue-700">
              Satın Al
            </span>
          </Link>
        ))}
      </div>

    </main>
  );
}