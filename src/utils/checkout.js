export function validateDeliveryInfo(shippingInfo) {
  if (Object.values(shippingInfo).some((value) => !String(value).trim())) return "incomplete";
  if (!/^[0-9]{10}$/.test(shippingInfo.phone.trim())) return "phone";
  if (!/^[0-9]{6}$/.test(shippingInfo.pincode.trim())) return "pincode";
  return null;
}
