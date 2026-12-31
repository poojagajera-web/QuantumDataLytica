import { CATALOG } from "@/content/catalog";

/** A marketplace machine by its id: its name, its price in words and the link that opens it there. */
export function machine(id: number) {
  const row = CATALOG.find(([x]) => x === id);
  // Found out when the site is built, not by a visitor.
  if (!row) throw new Error(`Solutions: machine ${id} is not in the catalogue`);
  return { id, name: row[1], price: row[4] ? `$${row[4]}` : "Free", href: `/marketplace/?machine=${id}` };
}
