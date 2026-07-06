export const macbook = {
  id: "macbook-pro-14",
  name: "MacBook Pro 14 inç",
  basePrice: 59999,
  colors: [
    { 
      id: "space-gray", 
      name: "Uzay Grisi", 
      hex: "#5E5F64", 
      // Şimdilik yer tutucu (placeholder) görseller kullanıyoruz
      imageUrl: "https://placehold.co/600x400/5E5F64/FFFFFF?text=Uzay+Grisi+MacBook" 
    },
    { 
      id: "silver", 
      name: "Gümüş", 
      hex: "#E3E4E5", 
      imageUrl: "https://placehold.co/600x400/E3E4E5/333333?text=Gumus+MacBook" 
    }
  ],
  configurations: {
    ram: [
      { id: "16gb", label: "16 GB Birleşik Bellek", priceModifier: 0 },
      { id: "32gb", label: "32 GB Birleşik Bellek", priceModifier: 12000 }
    ],
    storage: [
      { id: "512gb", label: "512 GB SSD Depolama", priceModifier: 0 },
      { id: "1tb", label: "1 TB SSD Depolama", priceModifier: 8000 }
    ]
  }
};