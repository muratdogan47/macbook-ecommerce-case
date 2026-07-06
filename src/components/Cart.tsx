"use client";

import { useState } from "react";
import { useCartStore } from "../store/cartStore";

export default function Cart() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, removeFromCart } = useCartStore();

 
  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
     
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 transition-transform hover:scale-105 z-40"
      >
        <span className="font-bold text-lg">Sepetim</span>
        {totalItems > 0 && (
          <span className="bg-white text-blue-600 rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm">
            {totalItems}
          </span>
        )}
      </button>

      
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
         
          <div 
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={() => setIsOpen(false)}
          />
          
         
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            
          
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-2xl font-bold text-gray-900">Sepetim ({totalItems})</h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-black font-bold text-2xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>

           
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
                  <span className="text-6xl">🛒</span>
                  <p className="text-lg">Sepetiniz şu an boş.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b pb-6">
                      <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-xl bg-gray-100 p-2" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">{item.color} | {item.ram}</p>
                        
                        <div className="flex justify-between items-center mt-3">
                          <span className="font-bold text-blue-600">{(item.price * item.quantity).toLocaleString("tr-TR")} ₺</span>
                          <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                            Adet: {item.quantity}
                          </span>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 text-sm mt-3 hover:text-red-700 font-medium transition-colors"
                        >
                          Sepetten Sil
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          
            {items.length > 0 && (
              <div className="p-6 border-t bg-gray-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-center mb-6 text-xl font-bold text-gray-900">
                  <span>Toplam Tutar:</span>
                  <span>{totalAmount.toLocaleString("tr-TR")} ₺</span>
                </div>
                <button className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors shadow-lg">
                  Ödemeye Geç
                </button>
                <p className="text-xs text-center text-gray-400 mt-3">
                 
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}