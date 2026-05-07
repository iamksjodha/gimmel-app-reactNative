const addCommasWithFixedDecimals = (amountString) => {
  // Check if the input is a valid number string
  if (!amountString || isNaN(amountString)) {
    return amountString; // Return the input if it's not valid
  }

  // Convert the string to a number and back to a string to remove any unnecessary whitespace
  const amountNumber = Number(amountString);
  
  // Convert the number to fixed 2 decimal places
  const formattedAmount = amountNumber.toFixed(2);
  
  // Split the string into the integer and decimal parts
  let [integerPart, decimalPart] = formattedAmount.split('.');

  // Use a regex to format the integer part according to the Indian numbering system
  const lastThreeDigits = integerPart.slice(-3);
  const otherDigits = integerPart.slice(0, -3);

  const formattedInteger = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + (otherDigits ? "," : "") + lastThreeDigits;

  // Return the formatted number with the decimal part
  return `${formattedInteger}.${decimalPart}`;
};
export default addCommasWithFixedDecimals;