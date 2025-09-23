const purchaseAmount = 2001;

// if (purchaseAmount < 500) {
//     console.log(`Розмір знижки: 0%; сума до сплати ${purchaseAmount} грн`);
// } else  if (purchaseAmount >= 500 && purchaseAmount <= 1000) {
//     console.log(`Розмір знижки: 5%; сума до сплати ${purchaseAmount - (purchaseAmount * 0.05)} грн`);
// } else  if (purchaseAmount >= 1001 && purchaseAmount <= 2000) {
//     console.log(`Розмір знижки: 10%; сума до сплати ${purchaseAmount - (purchaseAmount * 0.1)} грн`);
// } else  if (purchaseAmount > 2000) {
//     console.log(`Розмір знижки: 15%; сума до сплати ${purchaseAmount - (purchaseAmount * 0.15)} грн`);
// }


switch (true) {
    case purchaseAmount < 500:
        console.log(`Розмір знижки: 0%; сума до сплати ${purchaseAmount} грн`)
        break
    case purchaseAmount >= 500 && purchaseAmount <= 1000:
        console.log(`Розмір знижки: 5%; сума до сплати ${purchaseAmount - (purchaseAmount * 0.05)} грн`)
        break
    case purchaseAmount >= 1001 && purchaseAmount <= 2000:
        console.log(`Розмір знижки: 10%; сума до сплати ${purchaseAmount - (purchaseAmount * 0.1)} грн`)
        break
    case purchaseAmount > 2000:
        console.log(`Розмір знижки: 15%; сума до сплати ${purchaseAmount - (purchaseAmount * 0.15)} грн`)
        break;
}