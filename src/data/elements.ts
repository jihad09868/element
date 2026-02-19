export type Category =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export interface Element {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: string;
  category: Category;
  row: number;
  col: number;
  phase: string;
  electronConfig: string;
  yearDiscovered: string;
}

export const CATEGORY_COLORS: Record<Category, { bg: string; border: string; text: string; badge: string }> = {
  'alkali-metal':          { bg: 'bg-red-100',    border: 'border-red-400',    text: 'text-red-900',    badge: 'bg-red-500' },
  'alkaline-earth-metal':  { bg: 'bg-orange-100', border: 'border-orange-400', text: 'text-orange-900', badge: 'bg-orange-500' },
  'transition-metal':      { bg: 'bg-amber-100',  border: 'border-amber-400',  text: 'text-amber-900',  badge: 'bg-amber-500' },
  'post-transition-metal': { bg: 'bg-lime-100',   border: 'border-lime-400',   text: 'text-lime-900',   badge: 'bg-lime-600' },
  'metalloid':             { bg: 'bg-teal-100',   border: 'border-teal-400',   text: 'text-teal-900',   badge: 'bg-teal-500' },
  'nonmetal':              { bg: 'bg-sky-100',    border: 'border-sky-400',    text: 'text-sky-900',    badge: 'bg-sky-500' },
  'halogen':               { bg: 'bg-indigo-100', border: 'border-indigo-400', text: 'text-indigo-900', badge: 'bg-indigo-500' },
  'noble-gas':             { bg: 'bg-purple-100', border: 'border-purple-400', text: 'text-purple-900', badge: 'bg-purple-500' },
  'lanthanide':            { bg: 'bg-pink-100',   border: 'border-pink-400',   text: 'text-pink-900',   badge: 'bg-pink-500' },
  'actinide':              { bg: 'bg-rose-100',   border: 'border-rose-400',   text: 'text-rose-900',   badge: 'bg-rose-500' },
};

export const CATEGORY_LABELS: Record<Category, string> = {
  'alkali-metal': 'Alkali Metal',
  'alkaline-earth-metal': 'Alkaline Earth Metal',
  'transition-metal': 'Transition Metal',
  'post-transition-metal': 'Post-transition Metal',
  'metalloid': 'Metalloid',
  'nonmetal': 'Nonmetal',
  'halogen': 'Halogen',
  'noble-gas': 'Noble Gas',
  'lanthanide': 'Lanthanide',
  'actinide': 'Actinide',
};

// [atomicNumber, symbol, name, atomicMass, category, row, col, phase, electronConfig, yearDiscovered]
type RawElement = [number, string, string, string, Category, number, number, string, string, string];

const rawElements: RawElement[] = [
  // Row 1
  [1,  "H",  "Hydrogen",   "1.008",   "nonmetal",  1, 1,  "Gas",     "1s¹",  "1766"],
  [2,  "He", "Helium",     "4.003",   "noble-gas", 1, 18, "Gas",     "1s²",  "1868"],
  // Row 2
  [3,  "Li", "Lithium",    "6.941",   "alkali-metal", 2, 1,  "Solid", "[He] 2s¹",  "1817"],
  [4,  "Be", "Beryllium",  "9.012",   "alkaline-earth-metal", 2, 2, "Solid", "[He] 2s²", "1798"],
  [5,  "B",  "Boron",      "10.81",   "metalloid", 2, 13, "Solid",  "[He] 2s² 2p¹", "1808"],
  [6,  "C",  "Carbon",     "12.01",   "nonmetal",  2, 14, "Solid",  "[He] 2s² 2p²", "Ancient"],
  [7,  "N",  "Nitrogen",   "14.01",   "nonmetal",  2, 15, "Gas",    "[He] 2s² 2p³", "1772"],
  [8,  "O",  "Oxygen",     "16.00",   "nonmetal",  2, 16, "Gas",    "[He] 2s² 2p⁴", "1774"],
  [9,  "F",  "Fluorine",   "19.00",   "halogen",   2, 17, "Gas",    "[He] 2s² 2p⁵", "1886"],
  [10, "Ne", "Neon",       "20.18",   "noble-gas", 2, 18, "Gas",    "[He] 2s² 2p⁶", "1898"],
  // Row 3
  [11, "Na", "Sodium",     "22.99",   "alkali-metal", 3, 1,  "Solid", "[Ne] 3s¹",  "1807"],
  [12, "Mg", "Magnesium",  "24.31",   "alkaline-earth-metal", 3, 2, "Solid", "[Ne] 3s²", "1755"],
  [13, "Al", "Aluminium",  "26.98",   "post-transition-metal", 3, 13, "Solid", "[Ne] 3s² 3p¹", "1825"],
  [14, "Si", "Silicon",    "28.09",   "metalloid", 3, 14, "Solid",  "[Ne] 3s² 3p²", "1824"],
  [15, "P",  "Phosphorus", "30.97",   "nonmetal",  3, 15, "Solid",  "[Ne] 3s² 3p³", "1669"],
  [16, "S",  "Sulfur",     "32.07",   "nonmetal",  3, 16, "Solid",  "[Ne] 3s² 3p⁴", "Ancient"],
  [17, "Cl", "Chlorine",   "35.45",   "halogen",   3, 17, "Gas",    "[Ne] 3s² 3p⁵", "1774"],
  [18, "Ar", "Argon",      "39.95",   "noble-gas", 3, 18, "Gas",    "[Ne] 3s² 3p⁶", "1894"],
  // Row 4
  [19, "K",  "Potassium",  "39.10",   "alkali-metal", 4, 1,  "Solid", "[Ar] 4s¹",  "1807"],
  [20, "Ca", "Calcium",    "40.08",   "alkaline-earth-metal", 4, 2, "Solid", "[Ar] 4s²", "1808"],
  [21, "Sc", "Scandium",   "44.96",   "transition-metal", 4, 3, "Solid", "[Ar] 3d¹ 4s²", "1879"],
  [22, "Ti", "Titanium",   "47.87",   "transition-metal", 4, 4, "Solid", "[Ar] 3d² 4s²", "1791"],
  [23, "V",  "Vanadium",   "50.94",   "transition-metal", 4, 5, "Solid", "[Ar] 3d³ 4s²", "1801"],
  [24, "Cr", "Chromium",   "52.00",   "transition-metal", 4, 6, "Solid", "[Ar] 3d⁵ 4s¹", "1797"],
  [25, "Mn", "Manganese",  "54.94",   "transition-metal", 4, 7, "Solid", "[Ar] 3d⁵ 4s²", "1774"],
  [26, "Fe", "Iron",       "55.85",   "transition-metal", 4, 8, "Solid", "[Ar] 3d⁶ 4s²", "Ancient"],
  [27, "Co", "Cobalt",     "58.93",   "transition-metal", 4, 9, "Solid", "[Ar] 3d⁷ 4s²", "1735"],
  [28, "Ni", "Nickel",     "58.69",   "transition-metal", 4, 10, "Solid", "[Ar] 3d⁸ 4s²", "1751"],
  [29, "Cu", "Copper",     "63.55",   "transition-metal", 4, 11, "Solid", "[Ar] 3d¹⁰ 4s¹", "Ancient"],
  [30, "Zn", "Zinc",       "65.38",   "transition-metal", 4, 12, "Solid", "[Ar] 3d¹⁰ 4s²", "1746"],
  [31, "Ga", "Gallium",    "69.72",   "post-transition-metal", 4, 13, "Solid", "[Ar] 3d¹⁰ 4s² 4p¹", "1875"],
  [32, "Ge", "Germanium",  "72.63",   "metalloid", 4, 14, "Solid",  "[Ar] 3d¹⁰ 4s² 4p²", "1886"],
  [33, "As", "Arsenic",    "74.92",   "metalloid", 4, 15, "Solid",  "[Ar] 3d¹⁰ 4s² 4p³", "Ancient"],
  [34, "Se", "Selenium",   "78.97",   "nonmetal",  4, 16, "Solid",  "[Ar] 3d¹⁰ 4s² 4p⁴", "1817"],
  [35, "Br", "Bromine",    "79.90",   "halogen",   4, 17, "Liquid", "[Ar] 3d¹⁰ 4s² 4p⁵", "1826"],
  [36, "Kr", "Krypton",    "83.80",   "noble-gas", 4, 18, "Gas",    "[Ar] 3d¹⁰ 4s² 4p⁶", "1898"],
  // Row 5
  [37, "Rb", "Rubidium",   "85.47",   "alkali-metal", 5, 1,  "Solid", "[Kr] 5s¹",  "1861"],
  [38, "Sr", "Strontium",  "87.62",   "alkaline-earth-metal", 5, 2, "Solid", "[Kr] 5s²", "1790"],
  [39, "Y",  "Yttrium",    "88.91",   "transition-metal", 5, 3, "Solid", "[Kr] 4d¹ 5s²", "1794"],
  [40, "Zr", "Zirconium",  "91.22",   "transition-metal", 5, 4, "Solid", "[Kr] 4d² 5s²", "1789"],
  [41, "Nb", "Niobium",    "92.91",   "transition-metal", 5, 5, "Solid", "[Kr] 4d⁴ 5s¹", "1801"],
  [42, "Mo", "Molybdenum", "95.95",   "transition-metal", 5, 6, "Solid", "[Kr] 4d⁵ 5s¹", "1781"],
  [43, "Tc", "Technetium", "98",      "transition-metal", 5, 7, "Solid", "[Kr] 4d⁵ 5s²", "1937"],
  [44, "Ru", "Ruthenium",  "101.1",   "transition-metal", 5, 8, "Solid", "[Kr] 4d⁷ 5s¹", "1844"],
  [45, "Rh", "Rhodium",    "102.9",   "transition-metal", 5, 9, "Solid", "[Kr] 4d⁸ 5s¹", "1803"],
  [46, "Pd", "Palladium",  "106.4",   "transition-metal", 5, 10, "Solid", "[Kr] 4d¹⁰", "1803"],
  [47, "Ag", "Silver",     "107.9",   "transition-metal", 5, 11, "Solid", "[Kr] 4d¹⁰ 5s¹", "Ancient"],
  [48, "Cd", "Cadmium",    "112.4",   "transition-metal", 5, 12, "Solid", "[Kr] 4d¹⁰ 5s²", "1817"],
  [49, "In", "Indium",     "114.8",   "post-transition-metal", 5, 13, "Solid", "[Kr] 4d¹⁰ 5s² 5p¹", "1863"],
  [50, "Sn", "Tin",        "118.7",   "post-transition-metal", 5, 14, "Solid", "[Kr] 4d¹⁰ 5s² 5p²", "Ancient"],
  [51, "Sb", "Antimony",   "121.8",   "metalloid", 5, 15, "Solid",  "[Kr] 4d¹⁰ 5s² 5p³", "Ancient"],
  [52, "Te", "Tellurium",  "127.6",   "metalloid", 5, 16, "Solid",  "[Kr] 4d¹⁰ 5s² 5p⁴", "1783"],
  [53, "I",  "Iodine",     "126.9",   "halogen",   5, 17, "Solid",  "[Kr] 4d¹⁰ 5s² 5p⁵", "1811"],
  [54, "Xe", "Xenon",      "131.3",   "noble-gas", 5, 18, "Gas",    "[Kr] 4d¹⁰ 5s² 5p⁶", "1898"],
  // Row 6
  [55, "Cs", "Caesium",    "132.9",   "alkali-metal", 6, 1,  "Solid", "[Xe] 6s¹",  "1860"],
  [56, "Ba", "Barium",     "137.3",   "alkaline-earth-metal", 6, 2, "Solid", "[Xe] 6s²", "1808"],
  [72, "Hf", "Hafnium",    "178.5",   "transition-metal", 6, 4, "Solid", "[Xe] 4f¹⁴ 5d² 6s²", "1923"],
  [73, "Ta", "Tantalum",   "180.9",   "transition-metal", 6, 5, "Solid", "[Xe] 4f¹⁴ 5d³ 6s²", "1802"],
  [74, "W",  "Tungsten",   "183.8",   "transition-metal", 6, 6, "Solid", "[Xe] 4f¹⁴ 5d⁴ 6s²", "1783"],
  [75, "Re", "Rhenium",    "186.2",   "transition-metal", 6, 7, "Solid", "[Xe] 4f¹⁴ 5d⁵ 6s²", "1925"],
  [76, "Os", "Osmium",     "190.2",   "transition-metal", 6, 8, "Solid", "[Xe] 4f¹⁴ 5d⁶ 6s²", "1803"],
  [77, "Ir", "Iridium",    "192.2",   "transition-metal", 6, 9, "Solid", "[Xe] 4f¹⁴ 5d⁷ 6s²", "1803"],
  [78, "Pt", "Platinum",   "195.1",   "transition-metal", 6, 10, "Solid", "[Xe] 4f¹⁴ 5d⁹ 6s¹", "1735"],
  [79, "Au", "Gold",       "197.0",   "transition-metal", 6, 11, "Solid", "[Xe] 4f¹⁴ 5d¹⁰ 6s¹", "Ancient"],
  [80, "Hg", "Mercury",    "200.6",   "transition-metal", 6, 12, "Liquid","[Xe] 4f¹⁴ 5d¹⁰ 6s²", "Ancient"],
  [81, "Tl", "Thallium",   "204.4",   "post-transition-metal", 6, 13, "Solid", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹", "1861"],
  [82, "Pb", "Lead",       "207.2",   "post-transition-metal", 6, 14, "Solid", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²", "Ancient"],
  [83, "Bi", "Bismuth",    "209.0",   "post-transition-metal", 6, 15, "Solid", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³", "1753"],
  [84, "Po", "Polonium",   "209",     "post-transition-metal", 6, 16, "Solid", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴", "1898"],
  [85, "At", "Astatine",   "210",     "halogen",   6, 17, "Solid",  "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵", "1940"],
  [86, "Rn", "Radon",      "222",     "noble-gas", 6, 18, "Gas",    "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶", "1900"],
  // Row 7
  [87, "Fr", "Francium",   "223",     "alkali-metal", 7, 1,  "Solid", "[Rn] 7s¹",  "1939"],
  [88, "Ra", "Radium",     "226",     "alkaline-earth-metal", 7, 2, "Solid", "[Rn] 7s²", "1898"],
  [104,"Rf", "Rutherfordium","267",   "transition-metal", 7, 4, "Unknown", "[Rn] 5f¹⁴ 6d² 7s²", "1964"],
  [105,"Db", "Dubnium",    "268",     "transition-metal", 7, 5, "Unknown", "[Rn] 5f¹⁴ 6d³ 7s²", "1967"],
  [106,"Sg", "Seaborgium", "269",     "transition-metal", 7, 6, "Unknown", "[Rn] 5f¹⁴ 6d⁴ 7s²", "1974"],
  [107,"Bh", "Bohrium",    "270",     "transition-metal", 7, 7, "Unknown", "[Rn] 5f¹⁴ 6d⁵ 7s²", "1981"],
  [108,"Hs", "Hassium",    "277",     "transition-metal", 7, 8, "Unknown", "[Rn] 5f¹⁴ 6d⁶ 7s²", "1984"],
  [109,"Mt", "Meitnerium", "278",     "transition-metal", 7, 9, "Unknown", "[Rn] 5f¹⁴ 6d⁷ 7s²", "1982"],
  [110,"Ds", "Darmstadtium","281",    "transition-metal", 7, 10,"Unknown", "[Rn] 5f¹⁴ 6d⁸ 7s²", "1994"],
  [111,"Rg", "Roentgenium","282",     "transition-metal", 7, 11,"Unknown", "[Rn] 5f¹⁴ 6d⁹ 7s²", "1994"],
  [112,"Cn", "Copernicium","285",     "transition-metal", 7, 12,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s²", "1996"],
  [113,"Nh", "Nihonium",   "286",     "post-transition-metal", 7, 13,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹", "2003"],
  [114,"Fl", "Flerovium",  "289",     "post-transition-metal", 7, 14,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²", "1998"],
  [115,"Mc", "Moscovium",  "290",     "post-transition-metal", 7, 15,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³", "2003"],
  [116,"Lv", "Livermorium","293",     "post-transition-metal", 7, 16,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴", "2000"],
  [117,"Ts", "Tennessine", "294",     "halogen",   7, 17,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵", "2010"],
  [118,"Og", "Oganesson",  "294",     "noble-gas", 7, 18,"Unknown", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶", "2002"],
  // Lanthanides (row 9, cols 3-17)
  [57, "La", "Lanthanum",  "138.9",   "lanthanide", 9, 3,  "Solid", "[Xe] 5d¹ 6s²", "1839"],
  [58, "Ce", "Cerium",     "140.1",   "lanthanide", 9, 4,  "Solid", "[Xe] 4f¹ 5d¹ 6s²", "1803"],
  [59, "Pr", "Praseodymium","140.9",  "lanthanide", 9, 5,  "Solid", "[Xe] 4f³ 6s²", "1885"],
  [60, "Nd", "Neodymium",  "144.2",   "lanthanide", 9, 6,  "Solid", "[Xe] 4f⁴ 6s²", "1885"],
  [61, "Pm", "Promethium", "145",     "lanthanide", 9, 7,  "Solid", "[Xe] 4f⁵ 6s²", "1945"],
  [62, "Sm", "Samarium",   "150.4",   "lanthanide", 9, 8,  "Solid", "[Xe] 4f⁶ 6s²", "1879"],
  [63, "Eu", "Europium",   "152.0",   "lanthanide", 9, 9,  "Solid", "[Xe] 4f⁷ 6s²", "1901"],
  [64, "Gd", "Gadolinium", "157.3",   "lanthanide", 9, 10, "Solid", "[Xe] 4f⁷ 5d¹ 6s²", "1880"],
  [65, "Tb", "Terbium",    "158.9",   "lanthanide", 9, 11, "Solid", "[Xe] 4f⁹ 6s²", "1843"],
  [66, "Dy", "Dysprosium", "162.5",   "lanthanide", 9, 12, "Solid", "[Xe] 4f¹⁰ 6s²", "1886"],
  [67, "Ho", "Holmium",    "164.9",   "lanthanide", 9, 13, "Solid", "[Xe] 4f¹¹ 6s²", "1878"],
  [68, "Er", "Erbium",     "167.3",   "lanthanide", 9, 14, "Solid", "[Xe] 4f¹² 6s²", "1843"],
  [69, "Tm", "Thulium",    "168.9",   "lanthanide", 9, 15, "Solid", "[Xe] 4f¹³ 6s²", "1879"],
  [70, "Yb", "Ytterbium",  "173.0",   "lanthanide", 9, 16, "Solid", "[Xe] 4f¹⁴ 6s²", "1878"],
  [71, "Lu", "Lutetium",   "175.0",   "lanthanide", 9, 17, "Solid", "[Xe] 4f¹⁴ 5d¹ 6s²", "1907"],
  // Actinides (row 10, cols 3-17)
  [89, "Ac", "Actinium",   "227",     "actinide", 10, 3,  "Solid", "[Rn] 6d¹ 7s²", "1899"],
  [90, "Th", "Thorium",    "232.0",   "actinide", 10, 4,  "Solid", "[Rn] 6d² 7s²", "1829"],
  [91, "Pa", "Protactinium","231.0",  "actinide", 10, 5,  "Solid", "[Rn] 5f² 6d¹ 7s²", "1913"],
  [92, "U",  "Uranium",    "238.0",   "actinide", 10, 6,  "Solid", "[Rn] 5f³ 6d¹ 7s²", "1789"],
  [93, "Np", "Neptunium",  "237",     "actinide", 10, 7,  "Solid", "[Rn] 5f⁴ 6d¹ 7s²", "1940"],
  [94, "Pu", "Plutonium",  "244",     "actinide", 10, 8,  "Solid", "[Rn] 5f⁶ 7s²", "1940"],
  [95, "Am", "Americium",  "243",     "actinide", 10, 9,  "Solid", "[Rn] 5f⁷ 7s²", "1944"],
  [96, "Cm", "Curium",     "247",     "actinide", 10, 10, "Solid", "[Rn] 5f⁷ 6d¹ 7s²", "1944"],
  [97, "Bk", "Berkelium",  "247",     "actinide", 10, 11, "Solid", "[Rn] 5f⁹ 7s²", "1949"],
  [98, "Cf", "Californium","251",     "actinide", 10, 12, "Solid", "[Rn] 5f¹⁰ 7s²", "1950"],
  [99, "Es", "Einsteinium","252",     "actinide", 10, 13, "Solid", "[Rn] 5f¹¹ 7s²", "1952"],
  [100,"Fm", "Fermium",    "257",     "actinide", 10, 14, "Unknown","[Rn] 5f¹² 7s²", "1952"],
  [101,"Md", "Mendelevium","258",     "actinide", 10, 15, "Unknown","[Rn] 5f¹³ 7s²", "1955"],
  [102,"No", "Nobelium",   "259",     "actinide", 10, 16, "Unknown","[Rn] 5f¹⁴ 7s²", "1957"],
  [103,"Lr", "Lawrencium", "266",     "actinide", 10, 17, "Unknown","[Rn] 5f¹⁴ 7s² 7p¹", "1961"],
];

export const elements: Element[] = rawElements.map(([atomicNumber, symbol, name, atomicMass, category, row, col, phase, electronConfig, yearDiscovered]) => ({
  atomicNumber, symbol, name, atomicMass, category, row, col, phase, electronConfig, yearDiscovered,
}));

export const ALL_CATEGORIES: Category[] = [
  'alkali-metal', 'alkaline-earth-metal', 'transition-metal',
  'post-transition-metal', 'metalloid', 'nonmetal',
  'halogen', 'noble-gas', 'lanthanide', 'actinide',
];
