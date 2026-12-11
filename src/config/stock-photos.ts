/**
 * Stock photography (Unsplash License: free to use, no permission needed).
 * These are mood / placeholder images only — NOT photos of Komorebi's own books.
 * Replace each with the founder's real photos as they arrive (see docs/PHOTO_CREDITS.md).
 */
const base = "https://images.unsplash.com/";

export const stockPhotos = {
  openBlank: { id: "photo-1752010069103-2dac0087b78c", page: "a5WMWvb2la8" },
  foldedPages: { id: "photo-1530951517437-1b43a7349b10", page: "493arZWzpXM" },
  marbledWarm: { id: "photo-1761498186739-90a020de29a4", page: "VFLyCmoPF3c" },
  exposedSpine: { id: "photo-1630448925000-f014372affc7", page: "AmvUqBtvXpA" },
  ribbonBook: { id: "photo-1709158997589-c547225f86f3", page: "A98vvG7lPvA" },
  signatures: { id: "photo-1730373537309-1187cc764d5d", page: "qx0wH0MUE-Y" },
  sewnStack: { id: "photo-1499719371595-a0b67330cea9", page: "JefwQx-85dQ" },
  workshop: { id: "photo-1777446696345-ad217d3a9a7e", page: "O4NgIfL3ebs" },
  marbled: { id: "photo-1761498186832-4201e67f9a43", page: "6G1wKKcmtDY" },
  press: { id: "photo-1574935905666-e5754382b0b5", page: "buVGbunsQyU" },
  kraftFloral: { id: "photo-1603188389888-7b80bd0a7e3e", page: "sx0VVRZpj6s" },
  leatherFlatlay: { id: "photo-1513358771070-94348cad3083", page: "tUMUHj5_UPw" },
  kraftTied: { id: "photo-1621168854680-9250096b4a27", page: "wXK21EwlhwI" },
  openCream: { id: "photo-1574330096374-a263e0a4b7f8", page: "TPoARluSmYs" },
  guestBook: { id: "photo-1567397168202-7626a927c1cb", page: "-NlF5hQn0cQ" },
  journalPen: { id: "photo-1501618669935-18b6ecb13d6d", page: "3ym6i13Y9LU" },
  journalOpen: { id: "photo-1576611209860-e3ad12547e8d", page: "ooidQxRACPA" },
  sketchLeaves: { id: "photo-1605013547371-ef7daddac14e", page: "20geelvKp_c" },
  sketching: { id: "photo-1635183783375-98e857771351", page: "gx3CR7UabgM" },
  sketchDrawing: { id: "photo-1774196405737-9ba4db3712ca", page: "5jV3rrt3Dp0" },
  paperSheets: { id: "photo-1693592772086-e80960b134ed", page: "7y0jtu0dVEY" },
  craftMat: { id: "photo-1516783154360-123b392d0833", page: "ZlPeHjYoAdU" },
  craftTable: { id: "photo-1522065893269-6fd20f6d7438", page: "JE4iHJE-knI" },
  cardsEnvelope: { id: "photo-1488806374796-a4071c52353b", page: "SnITZTTeJVE" },
} as const;

export type StockKey = keyof typeof stockPhotos;

export function stock(key: StockKey): string {
  return base + stockPhotos[key].id;
}

export const isStock = (src?: string | null) => !!src && src.startsWith(base);
