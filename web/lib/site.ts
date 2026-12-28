/** Everything brand- or location-specific lives here. Change it once, it changes everywhere. */
export const site = {
  name: "MediNest",
  city: "Lahore",
  // Placeholders: replace before launch.
  phone: "0300 000 0000",
  phoneHref: "tel:+923000000000",
  email: "care@medinest.example",
  address: "Office address to be added, Lahore, Pakistan",
  currency: "Rs",
};
export const money = (n: number) => `${site.currency} ${n.toLocaleString("en-PK")}`;
