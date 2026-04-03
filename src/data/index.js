// ─── PHONES ───────────────────────────────────────────────────────────────────
import pixel7Img from '../assets/pixel 7.jpg'



export const PHONES = {
  // iphone: [
  //   { id:"i1", brand:"Apple", name:"iPhone 15 Pro Max", badge:"Nouveau", badgeColor:"blue", price:"Sur devis", img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80", desc:"Design titane, puce A17 Pro, caméra 48 MP ProRAW 5×, Dynamic Island, USB-C.", specs:["Puce A17 Pro — Titane","Caméra 48 MP ProRAW 5×","Dynamic Island • USB-C","Autonomie 29h","IP68 waterproof","iOS 17 natif"] },
  //   { id:"i2", brand:"Apple", name:"iPhone 15", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=600&q=80", desc:"Puce A16 Bionic, Dynamic Island, USB-C et caméra 48 MP.", specs:["Puce A16 Bionic","Caméra 48 MP","Dynamic Island","USB-C","iOS 17 natif","IP68"] },
  //   { id:"i3", brand:"Apple", name:"iPhone 14", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80", desc:"La fiabilité Apple à prix accessible, puce A15 Bionic, double caméra 12 MP.", specs:["Puce A15 Bionic","Double caméra 12 MP","Mode Action vidéo","Crash Detection","Emergency SOS","iOS 16+"] },
  // ],
  iphone: [
  {
    id: "i1",
    brand: "Apple",
    name: "iPhone 16 Pro Max",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1726878260689-e5c77f5e4a62?w=600&q=80",
    desc: "Le summum d'Apple 2024. Puce A18 Pro, caméra 48 MP avec zoom 5×, écran 6.9″ Super Retina XDR et bouton Camera Control.",
    specs: ["Puce A18 Pro", "Caméra 48 MP ProRAW zoom 5×", "Écran 6.9″ Super Retina XDR", "Bouton Camera Control", "Autonomie 33h", "Titane • USB-C • IP68"]
  },
  {
    id: "i2",
    brand: "Apple",
    name: "iPhone 16 Pro",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1726878260689-e5c77f5e4a62?w=600&q=80",
    desc: "Puce A18 Pro, caméra 48 MP, écran 6.3″ ProMotion 120 Hz, bouton Camera Control et Apple Intelligence.",
    specs: ["Puce A18 Pro", "Triple caméra 48 MP", "Écran 6.3″ ProMotion 120 Hz", "Apple Intelligence IA", "Autonomie 27h", "Titane • USB-C • IP68"]
  },
  {
    id: "i3",
    brand: "Apple",
    name: "iPhone 16",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1723520816147-42cf9558cd4b?w=600&q=80",
    desc: "Puce A18, bouton Action, bouton Camera Control, caméra 48 MP et autonomie améliorée de 22h.",
    specs: ["Puce A18", "Caméra 48 MP", "Bouton Action + Camera Control", "Écran 6.1″ Super Retina", "Autonomie 22h", "USB-C • IP68"]
  },
  {
    id: "i4",
    brand: "Apple",
    name: "iPhone 16 Plus",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1723520816147-42cf9558cd4b?w=600&q=80",
    desc: "Grand écran 6.7″ avec puce A18, autonomie record 27h et caméra 48 MP. Le grand format accessible.",
    specs: ["Puce A18", "Caméra 48 MP", "Écran 6.7″ Super Retina", "Autonomie 27h — record", "Bouton Action + Camera Control", "USB-C • IP68"]
  },
  {
    id: "i5",
    brand: "Apple",
    name: "iPhone 15 Pro Max",
    badge: "Populaire",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    desc: "Titane, puce A17 Pro, premier zoom télescopique 5× sur iPhone, Dynamic Island et USB-C 3.0.",
    specs: ["Puce A17 Pro — Titane", "Caméra 48 MP ProRAW zoom 5×", "Dynamic Island", "USB-C 3.0 SuperSpeed", "Autonomie 29h", "IP68 waterproof"]
  },
  {
    id: "i6",
    brand: "Apple",
    name: "iPhone 15 Pro",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    desc: "Titane léger, A17 Pro, bouton Action personnalisable, caméra ProRAW et USB-C 3.0.",
    specs: ["Puce A17 Pro — Titane", "Triple caméra 48 MP", "Bouton Action", "USB-C 3.0 SuperSpeed", "Autonomie 23h", "IP68 waterproof"]
  },
  {
    id: "i7",
    brand: "Apple",
    name: "iPhone 15",
    badge: "Promo",
    badgeColor: "orange",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1710420738071-910e9e4cf57b?w=600&q=80",
    desc: "Dynamic Island, USB-C et caméra principale 48 MP. La transition parfaite vers le haut de gamme Apple.",
    specs: ["Puce A16 Bionic", "Caméra 48 MP principale", "Dynamic Island", "USB-C charge rapide", "Autonomie 20h", "IP68 waterproof"]
  },
  {
    id: "i8",
    brand: "Apple",
    name: "iPhone 15 Plus",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1710420738071-910e9e4cf57b?w=600&q=80",
    desc: "Grand écran 6.7″ avec Dynamic Island, USB-C et autonomie exceptionnelle de 26h.",
    specs: ["Puce A16 Bionic", "Caméra 48 MP", "Écran 6.7″ Super Retina", "Dynamic Island • USB-C", "Autonomie 26h", "IP68 waterproof"]
  },
  {
    id: "i9",
    brand: "Apple",
    name: "iPhone 14",
    badge: "Promo",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574755393849-623942496936?w=600&q=80",
    desc: "Fiabilité Apple à prix réduit. A15 Bionic, Crash Detection, Emergency SOS satellite et double caméra 12 MP.",
    specs: ["Puce A15 Bionic", "Double caméra 12 MP", "Crash Detection", "Emergency SOS satellite", "Autonomie 20h", "IP68 • Lightning"]
  },
  {
    id: "i10",
    brand: "Apple",
    name: "iPhone 14 Plus",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574755393849-623942496936?w=600&q=80",
    desc: "Grand écran 6.7″ avec A15 Bionic et autonomie record 26h. Le grand format à prix contenu.",
    specs: ["Puce A15 Bionic", "Double caméra 12 MP", "Écran 6.7″ Super Retina", "Autonomie 26h", "Crash Detection", "IP68 • Lightning"]
  },
  {
    id: "i11",
    brand: "Apple",
    name: "iPhone 13",
    badge: "Entrée de gamme",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&q=80",
    desc: "A15 Bionic, mode Cinématique, double caméra améliorée et autonomie 19h. Le classique indémodable.",
    specs: ["Puce A15 Bionic", "Double caméra 12 MP mode Cinématique", "Écran 6.1″ Super Retina", "Autonomie 19h", "5G natif", "IP68 • Lightning"]
  },
  {
    id: "i12",
    brand: "Apple",
    name: "iPhone SE 3ème gen",
    badge: "Abordable",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=600&q=80",
    desc: "Le iPhone le plus abordable avec puce A15 Bionic et 5G. Format compact Touch ID et longévité garantie.",
    specs: ["Puce A15 Bionic", "Caméra 12 MP", "Écran 4.7″ Retina HD", "Touch ID", "5G natif", "IP67 • Lightning"]
  },
],
  
  // samsung: [
  //   { id:"s1", brand:"Samsung", name:"Galaxy S24 Ultra", badge:"Best-seller", badgeColor:"orange", price:"Sur devis", img:"https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=80", desc:"S Pen intégré, IA Galaxy avancée, zoom télescopique 100×, Snapdragon 8 Gen 3.", specs:["Snapdragon 8 Gen 3","S Pen intégré + IA","Caméra 200 MP zoom 100×","Écran 6.8″ LTPO AMOLED","IA Galaxy avancée","5000 mAh"] },
  //   { id:"s2", brand:"Samsung", name:"Galaxy A55", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80", desc:"Écran AMOLED vibrant 120 Hz, IP67, Quad caméra 50 MP, 8 Go RAM.", specs:["Exynos 1480 — 8 Go","AMOLED 120 Hz 6.6″","Batterie 5000 mAh","Quad caméra 50 MP","IP67","8 Go RAM"] },
  //   { id:"s3", brand:"Samsung", name:"Galaxy A35", badge:"Promo", badgeColor:"red", price:"Sur devis", img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80", desc:"Design premium, écran AMOLED, triple caméra 50 MP et grande autonomie.", specs:["Exynos 1380","Écran AMOLED 6.6″","Triple caméra 50 MP","5000 mAh","IP67","6/8 Go RAM"] },
  // ],

  samsung: [
  {
    id: "s1",
    brand: "Samsung",
    name: "Galaxy S25 Ultra",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=80",
    desc: "Le roi Android 2025. S Pen intégré, IA Galaxy avancée, Snapdragon 8 Elite, zoom 200 MP et écran 6.9″ LTPO.",
    specs: ["Snapdragon 8 Elite", "S Pen + IA Galaxy", "Caméra 200 MP zoom 100×", "Écran 6.9″ LTPO AMOLED", "Batterie 5000 mAh", "Titane • IP68"]
  },
  {
    id: "s2",
    brand: "Samsung",
    name: "Galaxy S25+",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=600&q=80",
    desc: "Snapdragon 8 Elite, triple caméra 50 MP, écran 6.7″ AMOLED 120 Hz et charge rapide 45W.",
    specs: ["Snapdragon 8 Elite", "Triple caméra 50 MP", "Écran 6.7″ AMOLED 120 Hz", "Batterie 4900 mAh 45W", "IA Galaxy", "IP68"]
  },
  {
    id: "s3",
    brand: "Samsung",
    name: "Galaxy S25",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80",
    desc: "Compact et puissant. Snapdragon 8 Elite, caméra 50 MP et écran 6.2″ AMOLED 120 Hz.",
    specs: ["Snapdragon 8 Elite", "Triple caméra 50 MP", "Écran 6.2″ AMOLED 120 Hz", "Batterie 4000 mAh", "IA Galaxy", "IP68"]
  },
  {
    id: "s4",
    brand: "Samsung",
    name: "Galaxy S24 Ultra",
    badge: "Best-seller",
    badgeColor: "orange",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=80",
    desc: "S Pen intégré, IA Galaxy avancée, zoom télescopique 100×, Snapdragon 8 Gen 3 et écran titane.",
    specs: ["Snapdragon 8 Gen 3", "S Pen intégré + IA", "Caméra 200 MP zoom 100×", "Écran 6.8″ LTPO AMOLED", "Batterie 5000 mAh", "Titane • IP68"]
  },
  {
    id: "s5",
    brand: "Samsung",
    name: "Galaxy S24+",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
    desc: "Snapdragon 8 Gen 3, triple caméra 50 MP, charge rapide 45W et écran 6.7″ AMOLED 120 Hz.",
    specs: ["Snapdragon 8 Gen 3", "Triple caméra 50 MP", "Écran 6.7″ AMOLED 120 Hz", "Batterie 4900 mAh 45W", "IA Live Translate", "IP68"]
  },
  {
    id: "s6",
    brand: "Samsung",
    name: "Galaxy A55 5G",
    badge: "Populaire",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    desc: "Design premium gorilla glass, AMOLED 120 Hz, IP67, quad caméra 50 MP et 5G natif.",
    specs: ["Exynos 1480 — 8 Go RAM", "AMOLED 120 Hz 6.6″", "Quad caméra 50 MP", "Batterie 5000 mAh", "5G natif • IP67", "Charge 25W"]
  },
  {
    id: "s7",
    brand: "Samsung",
    name: "Galaxy A35 5G",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    desc: "Écran AMOLED 120 Hz, triple caméra 50 MP, IP67 et 5G à prix accessible.",
    specs: ["Exynos 1380", "AMOLED 120 Hz 6.6″", "Triple caméra 50 MP", "Batterie 5000 mAh", "5G natif • IP67", "6/8 Go RAM"]
  },
  {
    id: "s8",
    brand: "Samsung",
    name: "Galaxy A25 5G",
    badge: "Promo",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=600&q=80",
    desc: "5G abordable avec AMOLED 120 Hz, triple caméra 50 MP et batterie 5000 mAh.",
    specs: ["Exynos 1280", "AMOLED 120 Hz 6.5″", "Triple caméra 50 MP", "Batterie 5000 mAh", "5G natif", "6 Go RAM • 128 Go"]
  },
  {
    id: "s9",
    brand: "Samsung",
    name: "Galaxy A15 4G",
    badge: "Entrée de gamme",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80",
    desc: "Écran Super AMOLED 90 Hz, triple caméra 50 MP et batterie 5000 mAh. Le choix malin petit budget.",
    specs: ["Helio G99", "Super AMOLED 90 Hz 6.5″", "Triple caméra 50 MP", "Batterie 5000 mAh", "4/6 Go RAM", "Charge 25W"]
  },
  {
    id: "s10",
    brand: "Samsung",
    name: "Galaxy A06",
    badge: "Abordable",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1512941937938-20ca759f5e2b?w=600&q=80",
    desc: "Le Samsung le plus accessible. Grand écran 6.7″, double caméra 50 MP et batterie 5000 mAh.",
    specs: ["Helio G85", "Écran LCD 6.7″ 60 Hz", "Double caméra 50 MP", "Batterie 5000 mAh", "4 Go RAM • 64/128 Go", "Charge 25W"]
  },
  {
    id: "s11",
    brand: "Samsung",
    name: "Galaxy Z Fold 6",
    badge: "Premium",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    desc: "Le smartphone pliable ultime. Écran intérieur 7.6″, S Pen, Snapdragon 8 Gen 3 et charnière renforcée.",
    specs: ["Snapdragon 8 Gen 3", "Écran intérieur 7.6″ AMOLED", "S Pen compatible", "Triple caméra 50 MP", "Batterie 4400 mAh", "Titane • IP48"]
  },
  {
    id: "s12",
    brand: "Samsung",
    name: "Galaxy Z Flip 6",
    badge: "Tendance",
    badgeColor: "orange",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    desc: "Pliable compact et stylé. Snapdragon 8 Gen 3, écran extérieur élargi 3.4″ et caméra 50 MP.",
    specs: ["Snapdragon 8 Gen 3", "Écran pliable 6.7″ AMOLED", "Écran extérieur 3.4″", "Double caméra 50 MP", "Batterie 4000 mAh", "IP48 waterproof"]
  },
],

  // pixel: [
  //   { id:"px1", brand:"Google", name:"Pixel 8 Pro", badge:"IA", badgeColor:"blue", price:"Sur devis", img:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80", desc:"L'IA de Google au service de la photo. Magic Eraser, Best Take, appels vérifiés.", specs:["Google Tensor G3","Caméra 50 MP + téléobjectif 5×","Écran LTPO OLED 120 Hz","Batterie 5050 mAh","7 ans de mises à jour","Android 14"] },
  //   { id:"px2", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px5", brand:"Google", name:"Pixel 7", badge:null, badgeColor:null, price:"Sur devis", img:pixel7Img, desc:"Photo haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px2", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px3", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px4", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px6", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px7", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },
  //   { id:"px8", brand:"Google", name:"Pixel 8", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", desc:"Photo IA haut de gamme dans un format compact, 7 ans de mises à jour garantis.", specs:["Google Tensor G3","Caméra 50 MP","Écran OLED 6.2″ 120 Hz","4575 mAh","7 ans updates","Android 14"] },

  // ]
  pixel: [
  {
    id: "px1",
    brand: "Google",
    name: "Pixel 9 Pro XL",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    desc: "Le flagship ultime de Google. IA Gemini intégrée, triple caméra 50 MP, écran LTPO OLED 6.8″ et 7 ans de mises à jour garantis.",
    specs: ["Google Tensor G4", "Triple caméra 50 MP + 48 MP + 48 MP", "Écran LTPO OLED 6.8″ 120 Hz", "Batterie 5060 mAh", "Charge 37W + sans fil 23W", "7 ans mises à jour"]
  },
  {
    id: "px2",
    brand: "Google",
    name: "Pixel 9 Pro",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    desc: "Puissance IA Gemini dans un format compact. Caméra pro 50 MP, Magic Eraser avancé et autonomie améliorée.",
    specs: ["Google Tensor G4", "Triple caméra 50 MP", "Écran OLED 6.3″ 120 Hz", "Batterie 4700 mAh", "Charge 27W + sans fil 21W", "7 ans mises à jour"]
  },
  {
    id: "px3",
    brand: "Google",
    name: "Pixel 9",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80",
    desc: "Le Pixel abordable nouvelle génération. IA Gemini Nano, caméra 50 MP et design repensé avec bord plat.",
    specs: ["Google Tensor G4", "Double caméra 50 MP + 10.5 MP", "Écran OLED 6.3″ 120 Hz", "Batterie 4700 mAh", "Charge 27W", "7 ans mises à jour"]
  },
  {
    id: "px4",
    brand: "Google",
    name: "Pixel 8 Pro",
    badge: "Populaire",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80",
    desc: "IA Google au sommet. Temperature sensor, Magic Eraser, Best Take et Zoom Enhance jusqu'à 30×.",
    specs: ["Google Tensor G3", "Triple caméra 50 MP + 48 MP + 48 MP", "Écran LTPO OLED 6.7″ 120 Hz", "Batterie 5050 mAh", "Charge 30W + sans fil 23W", "7 ans mises à jour"]
  },
  {
    id: "px5",
    brand: "Google",
    name: "Pixel 8",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    desc: "Le meilleur rapport qualité-prix Pixel. Tensor G3, photo IA exceptionnelle et 7 ans de support Android.",
    specs: ["Google Tensor G3", "Double caméra 50 MP + 12 MP", "Écran OLED 6.2″ 120 Hz", "Batterie 4575 mAh", "Charge 27W + sans fil 18W", "7 ans mises à jour"]
  },
  {
    id: "px6",
    brand: "Google",
    name: "Pixel 8a",
    badge: "Rapport/Prix",
    badgeColor: "orange",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=80",
    desc: "Le Pixel abordable avec les mêmes capacités IA. Tensor G3, caméra 64 MP et écran OLED 120 Hz.",
    specs: ["Google Tensor G3", "Caméra 64 MP + 13 MP", "Écran OLED 6.1″ 120 Hz", "Batterie 4492 mAh", "Charge 18W + sans fil 18W", "7 ans mises à jour"]
  },
  {
    id: "px7",
    brand: "Google",
    name: "Pixel 7 Pro",
    badge: "Promo",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
    desc: "Triple caméra Tensor G2 avec téléobjectif périscopique 5×, écran LTPO OLED et charge rapide 23W.",
    specs: ["Google Tensor G2", "Triple caméra 50 MP + 12 MP + 48 MP", "Écran LTPO OLED 6.7″ 120 Hz", "Batterie 5000 mAh", "Charge 23W + sans fil 23W", "5 ans mises à jour"]
  },
  {
    id: "px8",
    brand: "Google",
    name: "Pixel 7",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=600&q=80",
    desc: "Design iconique barres métalliques, Tensor G2 et caméra 50 MP avec Magic Eraser.",
    specs: ["Google Tensor G2", "Double caméra 50 MP + 12 MP", "Écran OLED 6.3″ 90 Hz", "Batterie 4355 mAh", "Charge 20W + sans fil 20W", "5 ans mises à jour"]
  },
  {
    id: "px9",
    brand: "Google",
    name: "Pixel 7a",
    badge: "Promo",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    desc: "Tensor G2 à prix accessible. Première fois charge sans fil sur un Pixel A, caméra 64 MP.",
    specs: ["Google Tensor G2", "Caméra 64 MP + 13 MP", "Écran OLED 6.1″ 90 Hz", "Batterie 4385 mAh", "Charge 18W + sans fil 7.5W", "5 ans mises à jour"]
  },
  {
    id: "px10",
    brand: "Google",
    name: "Pixel 6a",
    badge: "Entrée de gamme",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1512941937938-20ca759f5e2b?w=600&q=80",
    desc: "Le Pixel le plus accessible. Premier Tensor G1, caméra 12 MP fiable et autonomie solide.",
    specs: ["Google Tensor G1", "Double caméra 12 MP + 12 MP", "Écran OLED 6.1″ 60 Hz", "Batterie 4410 mAh", "Charge 18W", "5 ans mises à jour"]
  },
]
  ,
tecno: [
  {
    id: "t1",
    brand: "Tecno",
    name: "Camon 30 Premier 5G",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    desc: "Le flagship Tecno 2024. Triple caméra 50 MP avec stabilisation optique, AMOLED 144 Hz et charge 70W.",
    specs: ["Dimensity 8200 5G", "Triple caméra 50 MP OIS", "AMOLED 6.78″ 144 Hz", "Batterie 5000 mAh 70W", "5G natif • IP53", "12/256 Go"]
  },
  {
    id: "t2",
    brand: "Tecno",
    name: "Camon 30 Pro 5G",
    badge: "5G",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
    desc: "5G natif, triple caméra 50 MP avec portrait IA, AMOLED 120 Hz et charge rapide 45W.",
    specs: ["Dimensity 7020 5G", "Triple caméra 50 MP", "AMOLED 6.78″ 120 Hz", "Batterie 5000 mAh 45W", "5G natif", "8/256 Go"]
  },
  {
    id: "t3",
    brand: "Tecno",
    name: "Camon 30",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    desc: "Caméra 50 MP IA, AMOLED 120 Hz, design slim et batterie 5000 mAh. Le milieu de gamme idéal.",
    specs: ["Helio G99", "Caméra 50 MP IA", "AMOLED 6.67″ 120 Hz", "Batterie 5000 mAh", "Charge 33W", "8/128 Go"]
  },
  {
    id: "t4",
    brand: "Tecno",
    name: "Spark 30 Pro",
    badge: "Populaire",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    desc: "Grand écran 6.78″ AMOLED 120 Hz, caméra 108 MP et batterie 5000 mAh avec charge 33W.",
    specs: ["Helio G99", "Caméra 108 MP", "AMOLED 6.78″ 120 Hz", "Batterie 5000 mAh 33W", "8/256 Go", "Face ID"]
  },
  {
    id: "t5",
    brand: "Tecno",
    name: "Spark 20 Pro+",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    desc: "Caméra 108 MP, AMOLED 120 Hz, charge 18W et design coloré très apprécié au Cameroun.",
    specs: ["Helio G99", "Caméra 108 MP", "AMOLED 6.78″ 120 Hz", "Batterie 5000 mAh", "Charge 18W", "8/256 Go"]
  },
  {
    id: "t6",
    brand: "Tecno",
    name: "Pova 6 Pro 5G",
    badge: "Gaming",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80",
    desc: "Taillé pour le gaming. Dimensity 6080 5G, batterie 6000 mAh, écran AMOLED 144 Hz et charge 70W.",
    specs: ["Dimensity 6080 5G", "AMOLED 6.78″ 144 Hz", "Batterie 6000 mAh 70W", "Caméra 108 MP", "Mode Gaming", "8/256 Go"]
  },
  {
    id: "t7",
    brand: "Tecno",
    name: "Pop 8",
    badge: "Abordable",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1512941937938-20ca759f5e2b?w=600&q=80",
    desc: "Le Tecno le plus accessible. Grand écran 6.6″, double caméra 13 MP et batterie 5000 mAh.",
    specs: ["Helio A22", "Écran IPS 6.6″ 90 Hz", "Double caméra 13 MP", "Batterie 5000 mAh", "4 Go RAM • 64 Go", "Charge 10W"]
  },
],

xiaomi: [
  {
    id: "x1",
    brand: "Xiaomi",
    name: "14 Ultra",
    badge: "Flagship",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    desc: "Le meilleur photo Xiaomi. Co-développé avec Leica, Snapdragon 8 Gen 3, charge 90W filaire et 80W sans fil.",
    specs: ["Snapdragon 8 Gen 3", "Leica quad caméra 50 MP", "Charge 90W + sans fil 80W", "AMOLED 6.73″ 120 Hz", "Batterie 5000 mAh", "Titane • IP68"]
  },
  {
    id: "x2",
    brand: "Xiaomi",
    name: "14T Pro",
    badge: "Nouveau",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    desc: "Dimensity 9300+, caméra Leica 50 MP, charge HyperCharge 120W et écran AMOLED 144 Hz.",
    specs: ["Dimensity 9300+", "Leica triple caméra 50 MP", "Charge 120W HyperCharge", "AMOLED 6.67″ 144 Hz", "Batterie 5000 mAh", "IP68"]
  },
  {
    id: "x3",
    brand: "Xiaomi",
    name: "14T",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
    desc: "Dimensity 8300 Ultra, caméra Leica 50 MP, charge 67W et écran AMOLED 144 Hz à prix accessible.",
    specs: ["Dimensity 8300 Ultra", "Leica triple caméra 50 MP", "Charge 67W", "AMOLED 6.67″ 144 Hz", "Batterie 5000 mAh", "IP68"]
  },
  {
    id: "x4",
    brand: "Xiaomi",
    name: "Redmi Note 13 Pro+",
    badge: "Best-seller",
    badgeColor: "orange",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80",
    desc: "Charge ultra-rapide 120W, caméra 200 MP OIS, IP68 et AMOLED 120 Hz. Le roi du milieu de gamme.",
    specs: ["Dimensity 7200 Ultra", "Caméra 200 MP OIS", "Charge 120W — 19 min", "AMOLED 6.67″ 120 Hz", "Batterie 5000 mAh", "IP68"]
  },
  {
    id: "x5",
    brand: "Xiaomi",
    name: "Redmi Note 13 Pro",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    desc: "Caméra 200 MP, AMOLED 120 Hz, charge 67W et design premium verre mat.",
    specs: ["Snapdragon 7s Gen 2", "Caméra 200 MP", "AMOLED 6.67″ 120 Hz", "Charge 67W", "Batterie 5100 mAh", "IP54"]
  },
  {
    id: "x6",
    brand: "Xiaomi",
    name: "Redmi Note 13",
    badge: "Promo",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    desc: "AMOLED 120 Hz, caméra 108 MP, charge 33W et design fin 7.6 mm. Excellent rapport qualité-prix.",
    specs: ["Snapdragon 685", "Caméra 108 MP", "AMOLED 6.67″ 120 Hz", "Charge 33W", "Batterie 5000 mAh", "8/256 Go"]
  },
  {
    id: "x7",
    brand: "Xiaomi",
    name: "Redmi 13C",
    badge: "Abordable",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=600&q=80",
    desc: "Le Xiaomi le plus accessible au Cameroun. Helio G85, triple caméra 50 MP et grande batterie 5000 mAh.",
    specs: ["Helio G85", "Triple caméra 50 MP", "Écran IPS 6.74″ 90 Hz", "Batterie 5000 mAh", "4/128 Go", "Charge 18W"]
  },
  {
    id: "x8",
    brand: "Xiaomi",
    name: "Poco X6 Pro",
    badge: "Gaming",
    badgeColor: "red",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80",
    desc: "Dimensity 8300 Ultra, écran AMOLED 144 Hz, charge 67W et mode gaming avancé. Taillé pour performer.",
    specs: ["Dimensity 8300 Ultra", "AMOLED 6.67″ 144 Hz", "Triple caméra 64 MP OIS", "Charge 67W", "Batterie 5000 mAh", "8/256 Go"]
  },
],

motorola: [
  {
    id: "mo1",
    brand: "Motorola",
    name: "Edge 50 Ultra",
    badge: "Flagship",
    badgeColor: "blue",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=80",
    desc: "Le meilleur Motorola. Snapdragon 8s Gen 3, caméra 50 MP Pantone, charge sans fil 50W et écran pOLED 165 Hz.",
    specs: ["Snapdragon 8s Gen 3", "Triple caméra 50 MP Pantone", "pOLED 6.67″ 165 Hz", "Charge 125W + sans fil 50W", "Batterie 4500 mAh", "IP68"]
  },
  {
    id: "mo2",
    brand: "Motorola",
    name: "Edge 50 Pro",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=600&q=80",
    desc: "Snapdragon 7 Gen 3, OLED 144 Hz, charge ultra-rapide 125W et caméra 50 MP Pantone validée.",
    specs: ["Snapdragon 7 Gen 3", "Triple caméra 50 MP Pantone", "OLED 6.67″ 144 Hz", "Charge 125W", "Batterie 4500 mAh", "IP68"]
  },
  {
    id: "mo3",
    brand: "Motorola",
    name: "Edge 50 Fusion",
    badge: "Rapport/Prix",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80",
    desc: "Snapdragon 7s Gen 2, pOLED 144 Hz, charge 68W et caméra 50 MP OIS. Le milieu de gamme premium.",
    specs: ["Snapdragon 7s Gen 2", "Double caméra 50 MP OIS", "pOLED 6.67″ 144 Hz", "Charge 68W", "Batterie 5000 mAh", "IP68"]
  },
  {
    id: "mo4",
    brand: "Motorola",
    name: "Moto G85",
    badge: "Populaire",
    badgeColor: "orange",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80",
    desc: "pOLED 120 Hz, Snapdragon 6s Gen 3, caméra 50 MP OIS et design Vegan Leather très apprécié.",
    specs: ["Snapdragon 6s Gen 3", "Double caméra 50 MP OIS", "pOLED 6.67″ 120 Hz", "Batterie 5000 mAh", "Charge 33W", "Vegan Leather • IP52"]
  },
  {
    id: "mo5",
    brand: "Motorola",
    name: "Moto G84",
    badge: null,
    badgeColor: null,
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    desc: "OLED 120 Hz, Snapdragon 695, caméra 50 MP OIS et design Vegan Leather slim 7.59 mm.",
    specs: ["Snapdragon 695", "Caméra 50 MP OIS", "OLED 6.5″ 120 Hz", "Batterie 5000 mAh", "Charge 33W", "12/256 Go • IP54"]
  },
  {
    id: "mo6",
    brand: "Motorola",
    name: "Moto G54 5G",
    badge: "5G",
    badgeColor: "green",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    desc: "5G accessible avec Dimensity 7020, écran IPS 120 Hz, caméra 50 MP et batterie 6000 mAh.",
    specs: ["Dimensity 7020 5G", "Double caméra 50 MP", "IPS LCD 6.5″ 120 Hz", "Batterie 6000 mAh", "Charge 33W", "8/256 Go"]
  },
  {
    id: "mo7",
    brand: "Motorola",
    name: "Moto E14",
    badge: "Abordable",
    badgeColor: "gold",
    price: "Sur devis",
    img: "https://images.unsplash.com/photo-1512941937938-20ca759f5e2b?w=600&q=80",
    desc: "Le Motorola le plus accessible. Helio G37, grand écran 6.56″ et batterie 4000 mAh. Idéal premier smartphone.",
    specs: ["Helio G37", "Écran IPS 6.56″ 60 Hz", "Caméra 13 MP", "Batterie 4000 mAh", "2/64 Go", "Android 14 Go"]
  },
],
};

// ─── ACCESSORIES ──────────────────────────────────────────────────────────────
export const ACCESSORIES = {
  bluetooth: [
    { id:"bt1", name:"Écouteurs TWS Pro", brand:"Generic", badge:"Bestseller", badgeColor:"blue", price:"Sur devis", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80", desc:"Réduction de bruit active, 30h d'autonomie, Bluetooth 5.3, étanche IPX5.", specs:["ANC actif","30h autonomie","Bluetooth 5.3","IPX5","Charge rapide 15 min","Multi-point"] },
    { id:"bt2", name:"Casque Gaming BT", brand:"Generic", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", desc:"Son surround 7.1 virtuel, micro détachable, autonomie 40h, pliable.", specs:["Son 7.1 virtuel","40h autonomie","Micro détachable","Bluetooth 5.0","Pliable","Compatible PC/PS/Xbox"] },
    { id:"bt3", name:"Enceinte Bluetooth", brand:"Generic", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80", desc:"360° waterproof IPX7, basses profondes, 24h d'autonomie, lumière LED.", specs:["IPX7 waterproof","24h autonomie","360° son","LED ambiance","Charge USB-C","Appels mains-libres"] },
  ],
  smartwatch: [
    { id:"sw1", name:"Montre Connectée Pro", brand:"Smart", badge:"NFC", badgeColor:"blue", price:"Sur devis", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", desc:"AMOLED 1.43″, paiement NFC, GPS intégré, 150+ modes sport, SpO2.", specs:["AMOLED 1.43″","NFC paiement","GPS intégré","150+ modes sport","SpO2 & ECG","7 jours autonomie"] },
    { id:"sw2", name:"Montre Santé+", brand:"Smart", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80", desc:"Suivi santé 24/7, analyse sommeil, compatible iOS & Android, IP68.", specs:["Suivi santé 24/7","Analyse sommeil","IP68","Compatible iOS & Android","14 jours autonomie","Notifications"] },
    { id:"sw3", name:"Bracelet Fitness", brand:"Smart", badge:"Promo", badgeColor:"green", price:"Sur devis", img:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80", desc:"Léger et discret, 21 jours autonomie, suivi activité, cardio continu.", specs:["21 jours autonomie","Cardio continu","Suivi sommeil","IP68","1.47″ AMOLED","Notifications"] },
  ],
  chargers: [
    { id:"ch1", name:"Chargeur GaN 65W", brand:"Smart", badge:"GaN", badgeColor:"orange", price:"Sur devis", img:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80", desc:"Triple port (2× USB-C + USB-A), GaN nouvelle génération, charge ultra-rapide.", specs:["65W total","2× USB-C + 1× USB-A","GaN technologie","Compact voyage","Protection intelligente","Compatible tous appareils"] },
    { id:"ch2", name:"Chargeur Sans Fil 15W", brand:"Smart", badge:null, badgeColor:null, price:"Sur devis", img:"https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600&q=80", desc:"Qi 15W, compatible MagSafe, chargement multiple, LED indicateur.", specs:["15W Qi","Compatible MagSafe","LED indicateur","Protection surchauffe","Câble inclus","Multi-appareils"] },
    { id:"ch3", name:"Power Bank 20000mAh", brand:"Smart", badge:"Populaire", badgeColor:"green", price:"Sur devis", img:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80", desc:"20000mAh, charge rapide 22.5W, écran LCD, 3 sorties, charge solaire.", specs:["20000 mAh","22.5W charge rapide","LCD capacité","3 sorties","Charge solaire","Poids léger"] },
  ],
};

// ─── SERVICES ─────────────────────────────────────────────────────────────────
export const SERVICES = [
  { id:"s1", icon:"🛠️", title:"Assistance Technique", subtitle:"7j/7 • 8h–22h", color:"blue", desc:"Expert disponible à distance pour tout problème technique. WhatsApp, appel, toujours disponible.", features:["Disponible 7j/7","8h à 22h","Résolution sous 2h","Suivi personnalisé"] },
  { id:"s2", icon:"💻", title:"Maintenance Logicielle", subtitle:"Mensuelle & préventive", color:"green", desc:"Vérification mensuelle, optimisation du système, mises à jour de sécurité et nettoyage complet.", features:["Check mensuel inclus","Optimisation complète","Mises à jour","Sécurité & antivirus"] },
  { id:"s3", icon:"🔧", title:"Dépannage Matériel", subtitle:"Diagnostic gratuit", color:"red", desc:"Techniciens qualifiés pour réparer écran cassé, batterie, connecteur de charge, caméra.", features:["Diagnostic gratuit","Pièces certifiées","Techniciens qualifiés","Garantie réparation"] },
  { id:"s4", icon:"🔍", title:"Recherche Smartphone", subtitle:"48–72h livraison", color:"orange", desc:"Modèle exact en tête ? On le trouve au meilleur prix, documents inclus.", features:["Toutes marques","Prix négocié","Documents inclus","Livraison 48–72h"] },
  { id:"s5", icon:"🛒", title:"Vente Smartphones", subtitle:"Neufs & reconditionnés", color:"green", desc:"Large sélection : iPhone, Samsung, Xiaomi, Tecno, Infinix. Tous 100% authentiques avec facture.", features:["Neufs & reconditionnés","100% authentiques","Prix transparents","Facture fournie"] },
  { id:"s6", icon:"📋", title:"Conseil & Accompagnement", subtitle:"Gratuit & personnalisé", color:"gold", desc:"Conseil selon votre usage et budget. Configuration initiale et prise en main incluses.", features:["Conseil offert","Configuration incluse","Prise en main","Suivi post-achat"] },
];

// ─── REPAIRS ──────────────────────────────────────────────────────────────────
export const REPAIRS = [
  { id:"r1", icon:"📱", title:"Remplacement Afficheur", duration:"2–4h", badge:"Express", color:"blue", desc:"Remplacement de dalle OLED/LCD, vitre tactile brisée ou écran noir. Toutes marques.", includes:["Diagnostic offert","Dalle certifiée","Calibration couleurs","Garantie 3 mois","Test complet","Nettoyage inclus"] },
  { id:"r2", icon:"🎙️", title:"Réparation Micro", duration:"1–2h", badge:"Rapide", color:"green", desc:"Micro qui ne fonctionne plus, voix inaudible en appel, micro Bluetooth défaillant.", includes:["Test audio avant/après","Remplacement micro","Nettoyage contacts","Garantie 3 mois","Test appel","Diagnostic gratuit"] },
  { id:"r3", icon:"🔋", title:"Remplacement Batterie", duration:"1h", badge:"Express", color:"orange", desc:"Batterie qui ne tient plus, gonflement, extinction soudaine. Cellules d'origine ou certifiées.", includes:["Cellule certifiée","Calibration batterie","Test de charge","Garantie 6 mois","Rapport santé","Conseils usage"] },
  { id:"r4", icon:"📸", title:"Réparation Caméra", duration:"2–3h", badge:null, color:"red", desc:"Caméra floue, objectif fissuré, flash HS, caméra frontale défaillante.", includes:["Diagnostic optique","Module certifié","Test photo/vidéo","Garantie 3 mois","Nettoyage capteur","Alignement optique"] },
  { id:"r5", icon:"⚡", title:"Connecteur de Charge", duration:"1–2h", badge:"Fréquent", color:"gold", desc:"Prise USB-C/Lightning endommagée, charge lente, charge intermittente.", includes:["Nettoyage port","Remplacement module","Test charge rapide","Garantie 3 mois","Diagnostic circuit","Waterproofing"] },
  { id:"r6", icon:"📶", title:"Réseau & Antenne", duration:"2–4h", badge:null, color:"blue", desc:"Perte signal 4G/5G, Wi-Fi défaillant, Bluetooth inaccessible, GPS imprécis.", includes:["Test réseau complet","Remplacement antenne","Calibration signal","Garantie 3 mois","Test multiband","Diagnostic RF"] },
  { id:"r7", icon:"💧", title:"Dégât des Eaux", duration:"2–6h", badge:"Urgent", color:"red", desc:"Smartphone tombé dans l'eau, exposé à l'humidité, oxydation des composants.", includes:["Nettoyage ultrason","Traitement anti-corrosion","Séchage technique","Test complet","Rapport dégâts","Devis offert"] },
  { id:"r8", icon:"🖥️", title:"Maintenance Complète", duration:"3–5h", badge:"Complet", color:"green", desc:"Révision complète : nettoyage, optimisation software, vérification hardware.", includes:["Démontage complet","Nettoyage thermique","Reinstall OS","Test tous modules","Rapport état","Garantie 1 mois"] },
];

// ─── PACKS ────────────────────────────────────────────────────────────────────
export const PACKS = [
  { id:"pk1", icon:"⭐", title:"Pack Accessibilité", color:"green", price:"2 500 FCFA / an", priceNote:"≈ 210 FCFA/mois", desc:"Un an d'accompagnement total. Le meilleur rapport qualité-prix.", items:["Assistance 7j/7","Check mensuel","Dépannage illimité","Suivi personnalisé","Réponse sous 2h","Config gratuite"] },
  { id:"pk2", icon:"🔍", title:"Pack Recherche", color:"blue", price:"Sur devis", priceNote:"Selon le modèle", desc:"On trouve pour vous n'importe quel modèle au meilleur prix en 48–72h.", items:["Toutes marques","Prix négocié","Documents inclus","Livraison rapide","Garantie authenticité","Suivi commande"] },
  { id:"pk3", icon:"🔧", title:"Pack Réparation", color:"red", price:"Sur devis", priceNote:"Diagnostic gratuit", desc:"Diagnostic gratuit + réparation complète avec pièces garanties.", items:["Diagnostic gratuit","Pièces certifiées","Techniciens qualifiés","Garantie réparation","Suivi réparation","Test final"] },
  { id:"pk4", icon:"💼", title:"Pack Entreprise", color:"orange", price:"Sur devis", priceNote:"Volume & maintenance", desc:"Solutions complètes pour entreprises : équipement, maintenance, assistance.", items:["Commande groupée","Maintenance incluse","Facture entreprise","Support prioritaire","Formation équipe","SLA garanti"] },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  { name:"Alvine M.", city:"Douala", text:"J'ai commandé un iPhone 15 Pro Max via WhatsApp. Livré en 3 jours avec tous les documents. Service absolument impeccable !", stars:5, tag:"Achat smartphone", avatar:"A", color:"blue" },
  { name:"Patrick N.", city:"Yaoundé", text:"Le Pack Accessibilité vaut vraiment son prix. Mon technicien m'aide à chaque problème. 2500 FCFA c'est rien !", stars:5, tag:"Pack Accessibilité", avatar:"P", color:"green" },
  { name:"Sandrine K.", city:"Bafoussam", text:"Dépannage de mon écran Samsung en 24h. Pièces de qualité, prix honnête. Je recommande à tous mes proches !", stars:5, tag:"Réparation écran", avatar:"S", color:"red" },
  { name:"Emmanuel T.", city:"Kribi", text:"Recherche personnalisée d'un Redmi Note 13 Pro+. Trouvé sous 48h au prix que je voulais. Service parfait !", stars:5, tag:"Sur commande", avatar:"E", color:"orange" },
  { name:"Fatima D.", city:"Douala", text:"Assistance technique disponible même le dimanche soir. Problème résolu en moins d'une heure. Incroyable réactivité !", stars:5, tag:"Assistance", avatar:"F", color:"blue" },
  { name:"Jean-Claude B.", city:"Ngaoundéré", text:"Configuration de mon Samsung Galaxy neuf, prise en main complète. Je suis ravi du service personnalisé !", stars:5, tag:"Conseil", avatar:"J", color:"gold" },
];

export const STATS = [
  { val:"500+", label:"Clients satisfaits", icon:"👥", color:"green" },
  { val:"7j/7", label:"Disponibilité", icon:"⏰", color:"blue" },
  { val:"100%", label:"Authentiques", icon:"✅", color:"orange" },
  { val:"48h", label:"Livraison max", icon:"🚀", color:"red" },
];

export const WA_NUMBER = "237679680586";
export const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const COLOR_MAP = {
  green: { text:"text-brand-green", bg:"bg-brand-green", border:"border-brand-green", light:"bg-green-950", hex:"#22C55E" },
  blue:  { text:"text-brand-blue",  bg:"bg-brand-blue",  border:"border-brand-blue",  light:"bg-sky-950",   hex:"#0EA5E9" },
  red:   { text:"text-brand-red",   bg:"bg-brand-red",   border:"border-brand-red",   light:"bg-red-950",   hex:"#EF4444" },
  orange:{ text:"text-brand-orange",bg:"bg-brand-orange",border:"border-brand-orange",light:"bg-orange-950",hex:"#F97316" },
  gold:  { text:"text-brand-gold",  bg:"bg-brand-gold",  border:"border-brand-gold",  light:"bg-yellow-950",hex:"#EAB308" },
};
