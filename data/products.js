// The starting catalogue of the shop.
// The seeder file reads this list and copies it into MongoDB.
// Prices are in FCFA (XOF).

const products = [
  {
    sku: "GPU-4070TS",
    name: "GeForce RTX 4070 Ti Super 16 GB",
    category: "Components",
    brand: "Nvidia",
    price: 549000,
    image: "/images/gpu.svg",
    description:
      "A graphics card built for 1440p gaming at high frame rates. The two fans stay quiet when you are only browsing and speed up during a game.",
    specs: [
      { label: "Memory", value: "16 GB GDDR6X" },
      { label: "Bus width", value: "256-bit" },
      { label: "Power needed", value: "285 W" },
    ],
    countInStock: 6,
    rating: 4.8,
  },
  {
    sku: "MON-27QHD",
    name: 'Vantis 27" QHD Gaming Monitor 180 Hz',
    category: "Monitors",
    brand: "Vantis",
    price: 189000,
    image: "/images/monitor.svg",
    description:
      "A 27 inch screen with a 2560 x 1440 resolution. The 180 Hz refresh rate makes fast movements look smooth in shooters and racing games.",
    specs: [
      { label: "Size", value: '27"' },
      { label: "Resolution", value: "2560 x 1440" },
      { label: "Refresh rate", value: "180 Hz" },
    ],
    countInStock: 11,
    rating: 4.6,
  },
  {
    sku: "MON-34UWQ",
    name: 'Vantis 34" Ultrawide Curved 165 Hz',
    category: "Monitors",
    brand: "Vantis",
    price: 395000,
    image: "/images/monitor-ultrawide.svg",
    description:
      "A wide curved screen. You see more of the map in a game, and you can place two windows side by side when you work.",
    specs: [
      { label: "Size", value: '34" curved' },
      { label: "Resolution", value: "3440 x 1440" },
      { label: "Refresh rate", value: "165 Hz" },
    ],
    countInStock: 4,
    rating: 4.7,
  },
  {
    sku: "SSD-2TBNV",
    name: "NovaDrive 2 TB NVMe Gen4 SSD",
    category: "Storage",
    brand: "NovaDrive",
    price: 105000,
    image: "/images/ssd.svg",
    description:
      "A very fast disk with no moving parts. Windows starts in a few seconds and big games load much faster than on a normal hard drive.",
    specs: [
      { label: "Capacity", value: "2 TB" },
      { label: "Read speed", value: "7 000 MB/s" },
      { label: "Format", value: "M.2 2280" },
    ],
    countInStock: 15,
    rating: 4.9,
  },
  {
    sku: "HDD-4TB72",
    name: "NovaDrive 4 TB Desktop Hard Drive",
    category: "Storage",
    brand: "NovaDrive",
    price: 78000,
    image: "/images/hdd.svg",
    description:
      "A large disk to keep your films, photos and backups. Slower than an SSD, but you get a lot of space for a small price.",
    specs: [
      { label: "Capacity", value: "4 TB" },
      { label: "Speed", value: "7 200 rpm" },
      { label: "Connector", value: "SATA 6 Gb/s" },
    ],
    countInStock: 9,
    rating: 4.3,
  },
  {
    sku: "CSE-MIDAT",
    name: "Forge Mid-Tower ATX Case",
    category: "Cases",
    brand: "Forge",
    price: 62000,
    image: "/images/case.svg",
    description:
      "A metal box with a mesh front so air comes in easily. Three fans are already installed and there is room for a long graphics card.",
    specs: [
      { label: "Format", value: "Mid-tower ATX" },
      { label: "Fans included", value: "3 x 120 mm" },
      { label: "Max GPU length", value: "360 mm" },
    ],
    countInStock: 8,
    rating: 4.5,
  },
  {
    sku: "CPU-7800X3D",
    name: "Ryzen 7 7800X3D Processor",
    category: "Components",
    brand: "AMD",
    price: 285000,
    image: "/images/cpu.svg",
    description:
      "The brain of the computer. This model has extra cache memory, which games use a lot, so it gives very high frame rates.",
    specs: [
      { label: "Cores", value: "8 cores / 16 threads" },
      { label: "Boost clock", value: "5.0 GHz" },
      { label: "Socket", value: "AM5" },
    ],
    countInStock: 5,
    rating: 4.9,
  },
  {
    sku: "RAM-32DDR5",
    name: "Kalix 32 GB DDR5 6000 MHz Kit",
    category: "Components",
    brand: "Kalix",
    price: 98000,
    image: "/images/ram.svg",
    description:
      "Two sticks of 16 GB. This is the short term memory of the computer: more RAM means you can open more programs at the same time.",
    specs: [
      { label: "Capacity", value: "2 x 16 GB" },
      { label: "Speed", value: "6 000 MHz" },
      { label: "Type", value: "DDR5" },
    ],
    countInStock: 12,
    rating: 4.6,
  },
  {
    sku: "PSU-850GD",
    name: "Forge 850 W Gold Power Supply",
    category: "Components",
    brand: "Forge",
    price: 89000,
    image: "/images/psu.svg",
    description:
      "It gives clean power to every part of the machine. The cables are removable, so you only plug in the ones you really need.",
    specs: [
      { label: "Power", value: "850 W" },
      { label: "Certification", value: "80 Plus Gold" },
      { label: "Cables", value: "Fully modular" },
    ],
    countInStock: 10,
    rating: 4.7,
  },
  {
    sku: "MBD-B650E",
    name: "Kalix B650E ATX Motherboard",
    category: "Components",
    brand: "Kalix",
    price: 175000,
    image: "/images/motherboard.svg",
    description:
      "The board where every other part is plugged in. It supports AM5 processors, DDR5 memory and two fast M.2 disks.",
    specs: [
      { label: "Socket", value: "AM5" },
      { label: "Memory slots", value: "4 x DDR5" },
      { label: "M.2 slots", value: "2" },
    ],
    countInStock: 7,
    rating: 4.4,
  },
  {
    sku: "PC-BENCH01",
    name: "TechBench Starter Rig",
    category: "Desktops",
    brand: "TechBench",
    price: 725000,
    image: "/images/desktop.svg",
    description:
      "A complete computer, already built and tested by our team. Plug in a screen, a keyboard and a mouse, and you can play.",
    specs: [
      { label: "Processor", value: "Ryzen 5 7600" },
      { label: "Graphics", value: "RTX 4060 8 GB" },
      { label: "Memory / disk", value: "16 GB / 1 TB SSD" },
    ],
    countInStock: 3,
    rating: 4.5,
  },
  {
    sku: "KBD-65MECH",
    name: "Forge 65% Mechanical Keyboard",
    category: "Components",
    brand: "Forge",
    price: 45000,
    image: "/images/keyboard.svg",
    description:
      "A small keyboard with real mechanical switches. It takes less space on the desk so you have more room to move the mouse.",
    specs: [
      { label: "Layout", value: "65% (68 keys)" },
      { label: "Switches", value: "Hot-swappable red" },
      { label: "Connection", value: "USB-C" },
    ],
    countInStock: 20,
    rating: 4.6,
  },
];

module.exports = products;
