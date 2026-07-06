"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "../../../data/products";
import { useCartStore } from "../../../store/cartStore";

export default function ProductDetail() {
  const params = useParams();
  
  const product = products.find((p) => p.id === params.id);

  const [selectedSize, setSelectedSize] = useState(product?.configurations.screenSize[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [selectedChip, setSelectedChip] = useState(product?.configurations.chip[0]);
  const [selectedRam, setSelectedRam] = useState(product?.configurations.ram[0]);
  const [selectedStorage, setSelectedStorage] = useState(product?.configurations.storage[0]);

  const addToCart = useCartStore((state) => state.addToCart);

  if (!product || !selectedSize || !selectedColor || !selectedChip || !selectedRam || !selectedStorage) {
    return <div className="p-20 text-center text-3xl font-bold">Ürün bulunamadı.</div>;
  }

  const totalPrice = product.basePrice + selectedSize.priceModifier + selectedChip.priceModifier + selectedRam.priceModifier + selectedStorage.priceModifier;

  const handleAddToCart = () => {
    addToCart({
      id: `${product.id}-${selectedSize.id}-${selectedColor.id}-${selectedChip.id}-${selectedRam.id}-${selectedStorage.id}`,
      productId: product.id,
      name: `${product.name} ${selectedSize.label.split(' ')[0]} inç`,
      color: selectedColor.name,
      ram: `${selectedChip.id.toUpperCase()} - ${selectedRam.label} - ${selectedStorage.label}`,
      storage: selectedStorage.label,
      price: totalPrice,
      quantity: 1,
      imageUrl: selectedColor.imageUrl,
    });
  };

  return (
    <main className="max-w-6xl mx-auto p-8 font-sans pb-32 animate-in fade-in duration-500">
      <div className="mb-8">
        <Link 
          href="/" 
          className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center gap-2"
        >
          ← Tüm Modeller
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="relative">
          <div className="sticky top-8 flex items-center justify-center bg-white rounded-3xl p-12 h-[500px]">
            <img 
              src={selectedColor.imageUrl} 
              alt={selectedColor.name} 
              className={`w-full max-h-full object-contain mix-blend-multiply transition-transform duration-700 ease-in-out ${selectedSize.scaleClass}`} 
            />
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="border-b pb-6">
            <p className="text-orange-600 font-semibold mb-2">Yeni</p>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              {product.name} {selectedSize.label.split(' ')[0]} inç
            </h1>
            <p className="text-3xl font-semibold text-gray-900 mt-4">
              {totalPrice.toLocaleString("tr-TR")} ₺
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Ekran Boyutu</h3>
            <div className="flex flex-col gap-3">
              {product.configurations.screenSize.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSize(size)}
                  className={`p-4 border rounded-xl text-left transition-all duration-300 ${
                    selectedSize.id === size.id 
                      ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                  }`}
                >
                  <span className="block font-medium text-gray-900">{size.label}</span>
                  <span className="text-sm text-gray-500 mt-1 block">
                    {size.priceModifier > 0 ? `+ ${size.priceModifier.toLocaleString("tr-TR")} ₺` : 'Fiyata Dahil'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">
              Renk: <span className="text-gray-500 font-normal">{selectedColor.name}</span>
            </h3>
            <div className="flex gap-4">
              {product.colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor.id === color.id ? 'border-blue-500 ring-2 ring-blue-200 ring-offset-2' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">İşlemci</h3>
            <div className="flex flex-col gap-3">
              {product.configurations.chip.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => setSelectedChip(chip)}
                  className={`p-4 border rounded-xl text-left transition-all duration-300 ${
                    selectedChip.id === chip.id 
                      ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                  }`}
                >
                  <span className="block font-medium text-gray-900">{chip.label}</span>
                  <span className="text-sm text-gray-500 mt-1 block">
                    {chip.priceModifier > 0 ? `+ ${chip.priceModifier.toLocaleString("tr-TR")} ₺` : 'Fiyata Dahil'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Bellek (RAM)</h3>
            <div className="flex flex-col gap-3">
              {product.configurations.ram.map((ram) => (
                <button
                  key={ram.id}
                  onClick={() => setSelectedRam(ram)}
                  className={`p-4 border rounded-xl text-left transition-all duration-300 ${
                    selectedRam.id === ram.id 
                      ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                  }`}
                >
                  <span className="block font-medium text-gray-900">{ram.label}</span>
                  <span className="text-sm text-gray-500 mt-1 block">
                    {ram.priceModifier > 0 ? `+ ${ram.priceModifier.toLocaleString("tr-TR")} ₺` : 'Fiyata Dahil'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Depolama</h3>
            <div className="flex flex-col gap-3">
              {product.configurations.storage.map((storage) => (
                <button
                  key={storage.id}
                  onClick={() => setSelectedStorage(storage)}
                  className={`p-4 border rounded-xl text-left transition-all duration-300 ${
                    selectedStorage.id === storage.id 
                      ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                  }`}
                >
                  <span className="block font-medium text-gray-900">{storage.label}</span>
                  <span className="text-sm text-gray-500 mt-1 block">
                    {storage.priceModifier > 0 ? `+ ${storage.priceModifier.toLocaleString("tr-TR")} ₺` : 'Fiyata Dahil'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-4 rounded-xl transition-colors shadow-lg mt-4"
          >
            Sepete Ekle
          </button>
        </div>
      </div>
    </main>
  );
}