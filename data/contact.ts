export const contact = {
  phone: "0796318209",
  email: "funktasticgroove@gmail.com",
  instagram: "https://www.instagram.com/funktasticgroove?mdxt=MWZ1NjFhYXdzNGJ2bA==",
  tiktok: "https://www.tiktok.com/@funktasticgroove_?_r=1&_t=ZS-9B0vR9HSw7S",
};

export function getWhatsAppUrl(message?: string) {
  const internationalPhone = contact.phone.replace(/^0/, "254");
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${internationalPhone}${query}`;
}
