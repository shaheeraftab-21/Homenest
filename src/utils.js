// Make the price look nice (e.g. 3.25 Crore)
export function formatPrice(price, purpose) {
  let text;
  if (price >= 10000000) {
    text = "PKR " + price / 10000000 + " Crore";
  } else {
    text = "PKR " + price.toLocaleString();
  }
  if (purpose === "Rent") text += " / month";
  return text;
}
