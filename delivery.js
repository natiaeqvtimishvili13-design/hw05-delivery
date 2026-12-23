// Delivery fee calculator: free for members or orders >= 50; otherwise 3 + 0.5 per km.

// data
const orderAmount = 60;
const distanceKm = 4;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const deliveryFee = baseFee + distanceKm * perKmFee;

// decision
let isFreeDelivery = false;
let finalFee = deliveryFee;

if (isMember || orderAmount >= 50) {
  isFreeDelivery = true;
  finalFee = 0;
} else {
  isFreeDelivery = false;
  finalFee = deliveryFee;
}

// result
const statusText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა";
console.log(
  `შეკვეთა: ${orderAmount}, მანძილი: ${distanceKm} კმ, წევრი: ${isMember} -> ${statusText} (საფასური: ${finalFee})`
);