// delivery.js - calculates delivery fee and whether delivery is free.
// Rules: free for members or orders >= 50; otherwise 3 + 0.5 per km.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3 + 0.5 * distanceKm;
let deliveryFee = baseFee;

// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
}

// result
const statusText = deliveryFee === 0 ? "free" : `${deliveryFee}`;
console.log(
  `Order: ${orderTotal}, distance: ${distanceKm} km, member: ${isMember} -> delivery: ${statusText}`
);