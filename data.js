
// ==============================================
// BLOX FRUITS ITEM DATABASE
// ==============================================

// Each item has a unique ID and its own progress.
// Image filenames are generated from the item name.
// Example: assets/Godhuman.png

function createItems(names, category, sea = 'Multiple') {
    return names.map((entry) => {
        const data = typeof entry === 'string'
            ? { name: entry, sea }
            : entry;

        const item = {
            id: `${category}-${data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
            name: data.name,
            category,
            completed: false,
            image: data.name,
            sea: data.sea || sea,
            rarity: data.rarity || 'Unspecified'
        };

        if (['fighting_styles', 'swords', 'guns'].includes(category)) {
            item.mastered = false;
        }

        if (category === 'races') {
            item.v1 = false;
            item.v2 = false;
            item.v3 = false;
            item.v4 = false;
        }

        return item;
    });
}

const BLOX_FRUITS_ITEMS = [

    // ==========================================
    // FIGHTING STYLES
    // ==========================================

    ...createItems([
        { name: 'Combat', sea: 'First Sea' },
        { name: 'Dark Step', sea: 'First Sea' },
        { name: 'Electric', sea: 'First Sea' },
        { name: 'Water Kung Fu', sea: 'First Sea' },
        { name: 'Dragon Breath', sea: 'Second Sea' },
        { name: 'Superhuman', sea: 'Second Sea' },
        { name: 'Death Step', sea: 'Second Sea' },
        { name: 'Sharkman Karate', sea: 'Second Sea' },
        { name: 'Electric Claw', sea: 'Third Sea' },
        { name: 'Dragon Talon', sea: 'Third Sea' },
        { name: 'Godhuman', sea: 'Third Sea' },
        { name: 'Sanguine Art', sea: 'Third Sea' }
    ], 'fighting_styles'),

    // ==========================================
    // SWORDS
    // ==========================================

    ...createItems([
        { name: 'Bisento', sea: 'First Sea' },
        { name: 'Buddy Sword', sea: 'Third Sea' },
        { name: 'Canvander', sea: 'Third Sea' },
        { name: 'Cursed Dual Katana', sea: 'Third Sea' },
        { name: 'Cutlass', sea: 'First Sea' },
        { name: 'Dark Blade', sea: 'Multiple' },
        { name: 'Dark Dagger', sea: 'Third Sea' },
        { name: 'Dragon Trident', sea: 'Second Sea' },
        { name: 'Dragonheart', sea: 'Third Sea' },
        { name: 'Dual Katana', sea: 'First Sea' },
        { name: 'Dual-Headed Blade', sea: 'Second Sea' },
        { name: 'Flail', sea: 'Third Sea' },
        { name: 'Fox Lamp', sea: 'Third Sea' },
        { name: 'Gravity Blade', sea: 'Third Sea' },
        { name: 'Hallow Scythe', sea: 'Third Sea' },
        { name: 'Iron Mace', sea: 'First Sea' },
        { name: 'Katana', sea: 'First Sea' },
        { name: 'Koko', sea: 'Second Sea' },
        { name: 'Longsword', sea: 'Second Sea' },
        { name: 'Midnight Blade', sea: 'Second Sea' },
        { name: 'Pipe', sea: 'First Sea' },
        { name: 'Pole (1st Form)', sea: 'First Sea' },
        { name: 'Pole (2nd Form)', sea: 'First Sea' },
        { name: 'Rengoku', sea: 'Second Sea' },
        { name: 'Saber', sea: 'First Sea' },
        { name: 'Shark Anchor', sea: 'Third Sea' },
        { name: 'Shark Saw', sea: 'First Sea' },
        { name: 'Soul Cane', sea: 'First Sea' },
        { name: 'Spikey Trident', sea: 'Third Sea' },
        { name: 'Trident', sea: 'First Sea' },
        { name: 'Triple Katana', sea: 'First Sea' },
        { name: 'True Triple Katana', sea: 'Second Sea' },
        { name: 'Tushita', sea: 'Third Sea' },
        { name: 'Twin Hooks', sea: 'Second Sea' },
        { name: 'Wando', sea: 'Second Sea' },
        { name: 'Yama', sea: 'Third Sea' },
        { name: 'Hallow Scythe', sea: 'Third Sea' }
    ], 'swords'),

    // ==========================================
    // GUNS
    // ==========================================

    ...createItems([
        { name: 'Acidum Rifle', sea: 'Second Sea' },
        { name: 'Bazooka', sea: 'First Sea' },
        { name: 'Bizarre Revolver', sea: 'Third Sea' },
        { name: 'Cannon', sea: 'First Sea' },
        { name: 'Dual Flintlock', sea: 'First Sea' },
        { name: 'Flintlock', sea: 'First Sea' },
        { name: 'Kabucha', sea: 'Second Sea' },
        { name: 'Magma Blaster', sea: 'Third Sea' },
        { name: 'Musket', sea: 'First Sea' },
        { name: 'Refined Flintlock', sea: 'First Sea' },
        { name: 'Refined Musket', sea: 'First Sea' },
        { name: 'Refined Slingshot', sea: 'First Sea' },
        { name: 'Skull Guitar', sea: 'Third Sea' },
        { name: 'Slingshot', sea: 'First Sea' }
    ], 'guns'),

    // ==========================================
    // RACES
    // ==========================================

    ...createItems([
        'Human',
        'Rabbit',
        'Shark',
        'Angel',
        'Ghoul',
        'Cyborg',
        'Draco'
    ], 'races'),

    // ==========================================
    // ACCESSORIES
    // ==========================================

    ...createItems([
        'Bandanna (Black)',
        'Bandanna (Green)',
        'Bandanna (Red)',
        'Bear Ears',
        'Black Cape',
        'Black Spikey Coat',
        'Blue Spikey Coat',
        'Celestial Helmet',
        'Choppa',
        'Coat',
        'Cool Shades',
        'Coven Witch Hat',
        'Cracked Egg Helmet',
        'Cupid\'s Coat',
        'Cupid\'s Top Hat',
        'D.S. Coat',
        'Dark Coat',
        'Divine Cloak',
        'Dino Hood',
        'Easter Bunny Cape',
        'Elf Hat',
        'Feathered Visage',
        'Frosty Helmet',
        'Ghoul Mask',
        'Golden Sunhat',
        'Great Pumpkin Top Hat',
        'Headband (Black)',
        'Headband (Blue)',
        'Headband (Green)',
        'Headband (Orange)',
        'Headband (Purple)',
        'Headband (Red)',
        'Headband (White)',
        'Headband (Yellow)',
        'Heart Shades',
        'Holiday Cloak',
        'Holy Crown',
        'Hunter Cape (Black)',
        'Hunter Cape (Green)',
        'Hunter Cape (Red)',
        'Jaw Shield',
        'Kitsune Mask',
        'Kitsune Ribbon',
        'Lei',
        'Leviathan Crown',
        'Leviathan Shield',
        'Marine Cap',
        'Megalo\'s Coat',
        'Musketeer Hat',
        'Oni Helmet',
        'Pale Scarf',
        'Party Hat',
        'Peppermint Helmet',
        'Pilot Helmet',
        'Pink Coat',
        'Pretty Helmet',
        'Pumpkin Mask',
        'Red Ribbon',
        'Red Spikey Coat',
        'Romantic Bouquet',
        'Royal Nimbus',
        'Santa Hat',
        'Sanguine Cloak',
        'Shark Cape',
        'Shark Tooth Necklace',
        'Swan Glasses',
        'Swordsman Hat',
        'T-Rex Skull',
        'Terror Jaw',
        'Tomoe Ring',
        'Top Hat',
        'Usoap\'s Hat',
        'Uzoth\'s Cloak',
        'Valkyrie Helm',
        'Warrior Helmet',
        'Wyvern Helmet',
        'Zebra Cap',
        'Dojo Belt (Black)',
        'Dojo Belt (Blue)',
        'Dojo Belt (Green)',
        'Dojo Belt (Orange)',
        'Dojo Belt (Purple)',
        'Dojo Belt (Red)',
        'Dojo Belt (White)',
        'Dojo Belt (Yellow)'
    ], 'accessories')

];

// Remove any duplicate IDs in case entries are repeated.
const uniqueItems = [
    ...new Map(BLOX_FRUITS_ITEMS.map(item => [item.id, item])).values()
];

// Expose the database to script.js.
window.BLOX_FRUITS_ITEMS = uniqueItems;
