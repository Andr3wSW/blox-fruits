
/*
  BLOX FRUITS DATABASE
  Reference snapshot: December 2026

  This file is compatible with the existing script.js.
  Only confirmed item names are included. No fabricated entries.
*/

const BLOX_ITEMS = [

  // ==========================================
  // FIGHTING STYLES — 13
  // ==========================================

  ...[
    ["Combat","Common"],
    ["Dark Step","Uncommon"],
    ["Electric","Uncommon"],
    ["Water Kung Fu","Uncommon"],
    ["Dragon Breath","Rare"],
    ["Superhuman","Legendary"],
    ["Death Step","Legendary"],
    ["Sharkman Karate","Legendary"],
    ["Electric Claw","Legendary"],
    ["Dragon Talon","Legendary"],
    ["Godhuman","Mythical"],
    ["Sanguine Art","Mythical"],
    ["Advanced Combat","Special"]
  ].map(([name,rarity]) => ({
    name, rarity,
    category:"Fighting Styles",
    mastery:true,
    description:"Obtain and master this fighting style."
  })),

  // ==========================================
  // SWORDS — 42
  // ==========================================

  ...[
    ["Cutlass","Common"],
    ["Dual Katana","Common"],
    ["Katana","Common"],

    ["Iron Mace","Uncommon"],
    ["Pipe","Uncommon"],
    ["Dual-Headed Blade","Uncommon"],
    ["Triple Katana","Uncommon"],
    ["Twin Hooks","Uncommon"],

    ["Bisento","Rare"],
    ["Pole (1st Form)","Rare"],
    ["Shark Saw","Rare"],
    ["Soul Cane","Rare"],
    ["Trident","Rare"],
    ["Wardens Sword","Rare"],
    ["Saber","Rare"],
    ["Longsword","Rare"],
    ["Jitte","Rare"],

    ["Gravity Cane","Legendary"],
    ["Koko","Legendary"],
    ["Midnight Blade","Legendary"],
    ["Rengoku","Legendary"],
    ["Saddi","Legendary"],
    ["Shisui","Legendary"],
    ["Wando","Legendary"],
    ["Canvander","Legendary"],
    ["Dark Dagger","Legendary"],
    ["Dragon Trident","Legendary"],
    ["Yama","Legendary"],
    ["Tushita","Legendary"],
    ["Spikey Trident","Legendary"],
    ["Buddy Sword","Legendary"],
    ["Pole (2nd Form)","Legendary"],
    ["Shark Anchor","Legendary"],
    ["Fox Lamp","Legendary"],
    ["Dragonheart","Legendary"],
    ["Fishing Trophy","Legendary"],
    ["Shizu","Legendary"],

    ["Cursed Dual Katana","Mythical"],
    ["Dark Blade","Mythical"],
    ["Dog Blade","Mythical"],
    ["Hallow Scythe","Mythical"],
    ["True Triple Katana","Mythical"],
    ["Triple Dark Blade","Mythical"]
  ].map(([name,rarity]) => ({
    name, rarity,
    category:"Swords",
    mastery:true,
    description:"Obtain and master this sword."
  })),

  // ==========================================
  // GUNS — 14
  // ==========================================

  ...[
    ["Slingshot","Common"],

    ["Flintlock","Uncommon"],
    ["Musket","Uncommon"],
    ["Refined Flintlock","Uncommon"],
    ["Refined Slingshot","Uncommon"],

    ["Cannon","Rare"],
    ["Dual Flintlock","Rare"],
    ["Magma Blaster","Rare"],
    ["Bizarre Revolver","Rare"],

    ["Bazooka","Legendary"],
    ["Acidum Rifle","Legendary"],
    ["Kabucha","Legendary"],
    ["Serpent Bow","Legendary"],
    ["Dragonstorm","Legendary"],
    ["Soul Guitar","Mythical"]
  ].map(([name,rarity]) => ({
    name, rarity,
    category:"Guns",
    mastery:true,
    description:"Obtain and master this gun."
  })),

  // ==========================================
  // ACCESSORIES
  // Verified named entries from the reference.
  // ==========================================

  ...[
    // Common
    ["Headband (Blue)","Common"],
    ["Headband (Green)","Common"],

    // Uncommon
    ["Dojo Belt (Blue)","Uncommon"],
    ["Dojo Belt (Green)","Uncommon"],
    ["Dojo Belt (Orange)","Uncommon"],
    ["Dojo Belt (Purple)","Uncommon"],
    ["Dojo Belt (Red)","Uncommon"],
    ["Dojo Belt (White)","Uncommon"],
    ["Dojo Belt (Yellow)","Uncommon"],
    ["Headband (Black)","Uncommon"],

    // Rare
    ["Black Cape","Rare"],
    ["Blue Spikey Coat","Rare"],
    ["Choppa","Rare"],
    ["Coat","Rare"],
    ["Cool Shades","Rare"],
    ["Dojo Belt (Black)","Rare"],
    ["Marine Cap","Rare"],
    ["Pretty Helmet","Rare"],
    ["Red Spikey Coat","Rare"],
    ["Santa Hat","Rare"],
    ["Shark Tooth Necklace","Rare"],
    ["Swordsman Hat","Rare"],
    ["Tomoe Ring","Rare"],
    ["Usoap's Hat","Rare"],
    ["Warrior Helmet","Rare"],

    // Legendary
    ["Cupid's Coat","Legendary"],
    ["D.S. Coat","Legendary"],
    ["Dino Hood","Legendary"],
    ["Heart Shades","Legendary"],
    ["Holy Crown","Legendary"],
    ["Kitsune Mask","Legendary"],
    ["Kitsune Ribbon","Legendary"],
    ["Leviathan Crown","Legendary"],
    ["Musketeer Hat","Legendary"],
    ["Pale Scarf","Legendary"],
    ["Swan Glasses","Legendary"],
    ["Terror Jaw","Legendary"],

    // Mythical
    ["50b Party Hat","Mythical"],
    ["Celestial Helmet","Mythical"],
    ["Coral Crown","Mythical"],
    ["Coven Witch Hat","Mythical"],
    ["Dark Coat","Mythical"],
    ["Divine Cloak","Mythical"],
    ["Easter Bunny Cape","Mythical"],
    ["Frosty Helmet","Mythical"],
    ["Mummy Headdress","Mythical"],
    ["Oni Helmet","Mythical"],
    ["Party Hat","Mythical"],
    ["Peppermint Helmet","Mythical"],
    ["Romantic Bouquet","Mythical"],
    ["Royal Nimbus","Mythical"],
    ["Sanguine Cloak","Mythical"],
    ["Shark Cape","Mythical"]
  ].map(([name,rarity]) => ({
    name, rarity,
    category:"Accessories",
    description:"Collect this accessory."
  })),

  // ==========================================
  // RACES — 7
  // ==========================================

  ...[
    "Human",
    "Shark",
    "Angel",
    "Rabbit",
    "Ghoul",
    "Cyborg",
    "Draco"
  ].map(name => ({
    name,
    rarity:"Special",
    category:"Races",
    description:"Unlock this race and complete all its evolutions.",
    stages:["Obtained","V1","V2","V3","V4"]
  }))
];

// ==========================================
// IMAGE LOOKUP
// ==========================================

function getItemImage(name) {
  const filename = name.replace(/ /g, "_");

  return "https://blox-fruits.fandom.com/wiki/Special:FilePath/" +
    encodeURIComponent(filename) +
    "?width=250";
}
