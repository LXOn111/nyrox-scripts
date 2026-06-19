// Nyrox Scripts Produkt-Daten
// Neue Produkte einfach hier kopieren/einfügen. discountPercent auf 0 setzen, wenn kein Rabatt aktiv ist.
window.NYROX_PRODUCTS = [
  {
    id: "advanced-hud",
    name: "Nyrox Advanced HUD",
    category: "HUD",
    price: 14.99,
    discountPercent: 20,
    status: "Bestseller",
    image: "assets/product-hud.svg",
    description: "Modernes FiveM HUD mit Money, Job, Voice, Speedometer und cleanem Crimelife-Look.",
    features: ["ESX/QBCore ready", "Responsive UI", "Config einfach anpassbar"],
    buyLink: "https://discord.gg/8YDz2UBPEv"
  },
  {
    id: "case-system",
    name: "Case Opening System",
    category: "Systeme",
    price: 19.99,
    discountPercent: 0,
    status: "Neu",
    image: "assets/product-case.svg",
    description: "Animiertes Case-System mit Gewinnchancen, Logs und vollständiger Config.",
    features: ["Discord Logs", "Chancen einstellbar", "Modernes UI"],
    buyLink: "https://discord.gg/8YDz2UBPEv"
  },
  {
    id: "radio-ui",
    name: "Funk UI Script",
    category: "Fraktion",
    price: 9.99,
    discountPercent: 10,
    status: "Sale",
    image: "assets/product-radio.svg",
    description: "Schönes Funk-System mit Channel Join/Leave, Fraktionsfunk und blauer UI.",
    features: ["Fraktionsfunk", "Animationen", "Optimiert"],
    buyLink: "https://discord.gg/8YDz2UBPEv"
  },
  {
    id: "workstation",
    name: "Workstation Crafting",
    category: "Crafting",
    price: 24.99,
    discountPercent: 15,
    status: "Premium",
    image: "assets/product-workstation.svg",
    description: "Crafting-/Verarbeitungssystem mit Warteschlange, Boosts, Blips und Logs.",
    features: ["Skill-Level", "Boost Items", "SQL Speicherung"],
    buyLink: "https://discord.gg/8YDz2UBPEv"
  }
];

window.NYROX_CATEGORIES = ["Alle", "HUD", "Systeme", "Fraktion", "Crafting"];
