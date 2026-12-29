/** Everything brand- or location-specific lives here. Change it once, it changes everywhere. */
export const site = {
  name: "MediNest",
  city: "Lahore",
  /** The first number is the main one: it is also in the header and the mobile "Call us" button. */
  phones: ["+92 318 7144066", "+92 341 0111120"],
  // Placeholders: replace before launch.
  email: "care@medinest.example",
  address: "Office address to be added, Lahore, Pakistan",
  currency: "Rs",
};
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const money = (n: number) => `${site.currency} ${n.toLocaleString("en-PK")}`;
