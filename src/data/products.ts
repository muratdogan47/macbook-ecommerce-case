export const products = [
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    basePrice: 59999,
    listingImage: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830200",
    colors: [
      { id: "space-gray", name: "Uzay Grisi", hex: "#5E5F64", imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830200" },
      { id: "silver", name: "Gümüş", hex: "#E3E4E5", imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-silver-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830204" }
    ],
    configurations: {
      screenSize: [
        { id: "14-inch", label: "14 inç Liquid Retina XDR", priceModifier: 0, scaleClass: "scale-90" },
        { id: "16-inch", label: "16 inç Liquid Retina XDR", priceModifier: 15000, scaleClass: "scale-105" }
      ],
      chip: [
        { id: "m3", label: "Apple M3 Çip (8 Çekirdekli CPU, 10 Çekirdekli GPU)", priceModifier: 0 },
        { id: "m3pro", label: "Apple M3 Pro Çip (11 Çekirdekli CPU, 14 Çekirdekli GPU)", priceModifier: 15000 }
      ],
      ram: [
        { id: "16gb", label: "16 GB Birleşik Bellek", priceModifier: 0 },
        { id: "32gb", label: "32 GB Birleşik Bellek", priceModifier: 12000 }
      ],
      storage: [
        { id: "512gb", label: "512 GB SSD Depolama", priceModifier: 0 },
        { id: "1tb", label: "1 TB SSD Depolama", priceModifier: 8000 }
      ]
    }
  },
  {
    id: "macbook-air",
    name: "MacBook Air - M3",
    basePrice: 42999,
    listingImage: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mba13-midnight-select-202402?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1708367688034",
    colors: [
      { id: "midnight", name: "Gece Yarısı", hex: "#2E3642", imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mba13-midnight-select-202402?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1708367688034" },
      { id: "starlight", name: "Yıldız Işığı", hex: "#F0E4D3", imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mba13-starlight-select-202402?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1708368160012" }
    ],
    configurations: {
      screenSize: [
        { id: "13-inch", label: "13 inç Liquid Retina", priceModifier: 0, scaleClass: "scale-90" },
        { id: "15-inch", label: "15 inç Liquid Retina", priceModifier: 8000, scaleClass: "scale-105" }
      ],
      chip: [
        { id: "m3-8core", label: "Apple M3 Çip (8 Çekirdekli CPU, 8 Çekirdekli GPU)", priceModifier: 0 },
        { id: "m3-10core", label: "Apple M3 Çip (8 Çekirdekli CPU, 10 Çekirdekli GPU)", priceModifier: 4000 }
      ],
      ram: [
        { id: "8gb", label: "8 GB Birleşik Bellek", priceModifier: 0 },
        { id: "16gb", label: "16 GB Birleşik Bellek", priceModifier: 8000 },
        { id: "24gb", label: "24 GB Birleşik Bellek", priceModifier: 16000 }
      ],
      storage: [
        { id: "256gb", label: "256 GB SSD Depolama", priceModifier: 0 },
        { id: "512gb", label: "512 GB SSD Depolama", priceModifier: 8000 }
      ]
    }
  }
];