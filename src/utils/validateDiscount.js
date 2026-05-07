function validateDiscount(discount) {
  // Check if the discount is a number
  if (isNaN(discount)) {
    return "Discount must be a number.";
  }

  // Convert discount to a number if it's a string
  const discountValue = parseFloat(discount);

  // Check if the discount is negative
  if (discountValue < 0) {
    return true;
  }else{
  return false;
}
}
export default validateDiscount;