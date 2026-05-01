export function getWhatsAppLink(productName, price, category) {
  const phone = '584123573230'
  const text = `Hola Margarita GO 360 👋
Vi en la web: *${productName}* (${category}) a ${price}.
¿Está disponible?`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
