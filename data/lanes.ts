export type Lane = { name: string; steps: { label: string; detail: string }[] };

export const lanes: Lane[] = [
  {
    name: "Online stores",
    steps: [
      { label: "Browse", detail: "Reviews, recommendations and size selection help a customer pick the right product." },
      { label: "Cart", detail: "Quantity discounts and Buy X Get Y offers are calculated as the cart changes." },
      { label: "Pay", detail: "HDFC Payment Gateway takes the payment and the transaction status is verified." },
      { label: "Ship", detail: "BlueDart issues the AWB and shipping label, and a courier pickup is arranged." },
      { label: "Settle", detail: "Payments are reconciled against orders and reported in the admin platform." },
    ],
  },
  {
    name: "B2B ordering",
    steps: [
      { label: "Log in", detail: "Dealers and retailers sign in to their business account." },
      { label: "Pick variants", detail: "Many sizes and variants are selected together in one bulk order." },
      { label: "Set quantity", detail: "Quantities are managed per variant for large orders." },
      { label: "Apply deals", detail: "Promotional deals are applied before checkout." },
      { label: "Order", detail: "An address is chosen and the order is placed for processing." },
    ],
  },
  {
    name: "Point of sale",
    steps: [
      { label: "Select", detail: "Staff choose the product and variant for a retail sale." },
      { label: "Check stock", detail: "Variant-level stock is validated before the sale." },
      { label: "Customer", detail: "Customer details are attached, building their order history." },
      { label: "Bill", detail: "The sale is billed and recorded." },
      { label: "Exchange", detail: "Exchanges are handled in the same system." },
    ],
  },
];
