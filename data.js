/* ============================================================
   ZAMIR GOLD — shop content. Edit this file to change the shop.
   Everything here is SAMPLE data for the design preview.
   ============================================================ */

const SHOP = {
  name: "Zamir Gold",
  currency: "AED",
  vatRate: 0.05,                 // UAE VAT
  whatsapp: "",                  // e.g. "9715XXXXXXXX" (no + or spaces) — enables WhatsApp orders
  phone: "+971 56 837 4574",
  email: "hello@zamirgold.com",
  address: "27th Floor, Al Saqr Tower, Sheikh Zayed Road, Dubai, UAE",
  hours: [["Saturday – Thursday", "10:00 – 22:00"], ["Friday", "16:00 – 22:00"]],
};

/* Shop rate per gram, in AED. Product prices are calculated from these:
   price = weight (g) x rate for its karat + making charge.
   Change the four numbers and every price on the site updates. */
const RATES = { "24K": 520.0, "22K": 481.5, "21K": 460.0, "18K": 394.0 };

const CATEGORIES = ["All", "Bridal Sets", "Necklaces", "Chains", "Pendants", "Rings", "Earrings", "Bangles & Bracelets", "Kids", "Bars & Coins"];

/* art: set | necklace | chain | pendant | ring | band | earrings | hoops | jhumka | bangle | bracelet | bar | coin
   (replace with `image: "photos/xyz.jpg"` when you have photos) */
const PRODUCTS = [
  // Bridal sets
  { id: "zg-001", name: "Zafaf Bridal Set",          cat: "Bridal Sets", karat: "22K", weight: 96.5, making: 9800, art: "set", tag: "Bridal",
    desc: "A full wedding set: broad collar necklace with matching drop earrings, in the traditional yellow finish." },
  { id: "zg-002", name: "Henna Night Choker Set",    cat: "Bridal Sets", karat: "21K", weight: 58.2, making: 5600, art: "set",
    desc: "A close-fitting choker and earring pair, made for the henna evening and worn long after." },
  { id: "zg-003", name: "Rani Long Haar Set",        cat: "Bridal Sets", karat: "22K", weight: 124.0, making: 12400, art: "set", tag: "Made to order",
    desc: "A long ceremonial necklace with coin detailing and matching jhumka earrings." },
  // Necklaces
  { id: "zg-101", name: "Layali Collar Necklace",    cat: "Necklaces", karat: "22K", weight: 38.4, making: 2900, art: "necklace", tag: "Signature",
    desc: "A hand-finished collar with a teardrop pendant, made to sit high on the neckline." },
  { id: "zg-102", name: "Noor Drop Necklace",        cat: "Necklaces", karat: "21K", weight: 18.6, making: 1450, art: "necklace",
    desc: "A light party-wear necklace carrying a single polished drop." },
  { id: "zg-103", name: "Lightweight Daily Necklace", cat: "Necklaces", karat: "18K", weight: 9.8, making: 980, art: "necklace", tag: "New",
    desc: "An easy everyday necklace in a modern 18K finish." },
  // Chains
  { id: "zg-151", name: "Rope Chain — 50 cm",        cat: "Chains", karat: "22K", weight: 12.0, making: 620, art: "chain", tag: "Best seller",
    desc: "A classic twisted rope chain with a lobster clasp. 50 cm length." },
  { id: "zg-152", name: "Curb Chain — 55 cm (Men)",  cat: "Chains", karat: "22K", weight: 24.5, making: 1100, art: "chain",
    desc: "A flat, solid curb link chain with real weight to it. 55 cm length." },
  { id: "zg-153", name: "Box Chain — 45 cm",         cat: "Chains", karat: "18K", weight: 5.2, making: 380, art: "chain",
    desc: "A fine box chain, ideal for carrying a pendant." },
  // Pendants
  { id: "zg-171", name: "Ayat Calligraphy Pendant",  cat: "Pendants", karat: "21K", weight: 4.6, making: 480, art: "pendant",
    desc: "A round calligraphy pendant with a pierced border. Chain sold separately." },
  { id: "zg-172", name: "Initial Disc Pendant",      cat: "Pendants", karat: "18K", weight: 2.4, making: 320, art: "pendant", tag: "Personalise",
    desc: "A polished disc engraved with the initial of your choice." },
  { id: "zg-173", name: "Heart Locket",              cat: "Pendants", karat: "22K", weight: 3.9, making: 410, art: "heart",
    desc: "A small opening locket, a favourite for gifting." },
  // Rings
  { id: "zg-201", name: "Sahara Signet Ring (Men)",  cat: "Rings", karat: "21K", weight: 9.2, making: 780, art: "band",
    desc: "A weighty signet with a brushed face, ready for engraving." },
  { id: "zg-202", name: "Dune Stacking Ring",        cat: "Rings", karat: "18K", weight: 3.8, making: 420, art: "band", tag: "New",
    desc: "A slim, softly domed band designed to be worn in twos and threes." },
  { id: "zg-203", name: "Solitaire-Cut Cocktail Ring", cat: "Rings", karat: "22K", weight: 6.4, making: 640, art: "ring",
    desc: "A statement ring with a faceted gold crown — no stones, all gold." },
  { id: "zg-204", name: "Wedding Band Pair",         cat: "Rings", karat: "22K", weight: 11.0, making: 900, art: "band",
    desc: "His and hers plain bands, sized to order and engraved free." },
  // Earrings
  { id: "zg-401", name: "Qamar Drop Earrings",       cat: "Earrings", karat: "21K", weight: 7.4, making: 690, art: "earrings",
    desc: "Crescent-topped drops that catch the light as they move." },
  { id: "zg-402", name: "Classic Jhumka",            cat: "Earrings", karat: "22K", weight: 13.8, making: 1250, art: "jhumka", tag: "Best seller",
    desc: "Traditional bell-shaped jhumkas with fine bead fringing." },
  { id: "zg-403", name: "Everyday Hoops — 25 mm",    cat: "Earrings", karat: "18K", weight: 4.1, making: 390, art: "hoops",
    desc: "Light hollow hoops with a click-top closure." },
  { id: "zg-404", name: "Chandbali Earrings",        cat: "Earrings", karat: "22K", weight: 16.2, making: 1500, art: "earrings",
    desc: "Moon-shaped festive earrings with a hand-cut pattern." },
  // Bangles & bracelets
  { id: "zg-301", name: "Majlis Bangle",             cat: "Bangles & Bracelets", karat: "22K", weight: 24.0, making: 1650, art: "bangle",
    desc: "A solid round bangle with a mirror polish. Sold singly." },
  { id: "zg-302", name: "Twin Kada Set",             cat: "Bangles & Bracelets", karat: "22K", weight: 41.5, making: 2800, art: "bangle", tag: "Signature",
    desc: "A matched pair of broad kadas with a hand-cut edge." },
  { id: "zg-303", name: "Six-Bangle Daily Set",      cat: "Bangles & Bracelets", karat: "21K", weight: 48.0, making: 2600, art: "bangle",
    desc: "Six slim matching bangles for everyday wear." },
  { id: "zg-304", name: "Link Bracelet (Men)",       cat: "Bangles & Bracelets", karat: "22K", weight: 18.3, making: 950, art: "bracelet",
    desc: "A flat link bracelet with a secure box clasp. 21 cm." },
  { id: "zg-305", name: "Charm Bracelet",            cat: "Bangles & Bracelets", karat: "18K", weight: 6.7, making: 620, art: "bracelet", tag: "New",
    desc: "A fine chain bracelet finished with a single gold charm." },
  // Kids
  { id: "zg-601", name: "Baby Bangle Pair",          cat: "Kids", karat: "22K", weight: 6.0, making: 420, art: "bangle", tag: "Gift",
    desc: "A pair of smooth, adjustable bangles for newborns." },
  { id: "zg-602", name: "Kids' Name Pendant",        cat: "Kids", karat: "18K", weight: 1.8, making: 290, art: "pendant",
    desc: "A tiny disc pendant engraved with a child's name." },
  { id: "zg-603", name: "Kids' Stud Earrings",       cat: "Kids", karat: "18K", weight: 1.2, making: 220, art: "hoops",
    desc: "Small, rounded studs with safe screw backs." },
  // Bars & coins
  { id: "zg-500", name: "Minted Bar — 1 g",          cat: "Bars & Coins", karat: "24K", weight: 1,   making: 45,  art: "bar", tag: "Gift",
    desc: "999.9 fine gold in a gift card, sealed with assay certificate." },
  { id: "zg-501", name: "Minted Bar — 10 g",         cat: "Bars & Coins", karat: "24K", weight: 10,  making: 120, art: "bar",
    desc: "999.9 fine gold, sealed with assay card." },
  { id: "zg-5T",  name: "Ten Tola Bar — 116.64 g",   cat: "Bars & Coins", karat: "24K", weight: 116.64, making: 580, art: "bar", tag: "Investment",
    desc: "The Gulf's traditional trading bar. 999.9 fine gold." },
  { id: "zg-502", name: "Minted Bar — 50 g",         cat: "Bars & Coins", karat: "24K", weight: 50,  making: 350, art: "bar",
    desc: "999.9 fine gold, sealed with assay card." },
  { id: "zg-503", name: "Minted Bar — 100 g",        cat: "Bars & Coins", karat: "24K", weight: 100, making: 550, art: "bar",
    desc: "999.9 fine gold, sealed with assay card." },
  { id: "zg-504", name: "Heritage Coin — 8 g",       cat: "Bars & Coins", karat: "22K", weight: 8,   making: 160, art: "coin",
    desc: "A classic gifting coin, presented in a keepsake case." },
  { id: "zg-505", name: "Gift Coin — 4 g",           cat: "Bars & Coins", karat: "24K", weight: 4,   making: 95,  art: "coin",
    desc: "A small pure-gold coin for weddings, births and Eid." },
];
