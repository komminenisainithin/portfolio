export type Lane = { name: string; steps: { label: string; detail: string }[] };

export const lanes: Lane[] = [
  {
    name: "Online stores",
    steps: [
      { label: "Browse", detail: "The customer looks around, reads reviews and gets help with sizes." },
      { label: "Cart", detail: "Discounts and Buy X Get Y offers update whenever the cart changes." },
      { label: "Pay", detail: "HDFC takes the payment, and we check that it went through." },
      { label: "Ship", detail: "We get the AWB and label from BlueDart and book a pickup." },
      { label: "Settle", detail: "Payments are matched with orders and show up in the admin reports." },
    ],
  },
  {
    name: "B2B ordering",
    steps: [
      { label: "Log in", detail: "The dealer or retailer signs in to their account." },
      { label: "Pick variants", detail: "They pick all the sizes and variants they want in one go." },
      { label: "Set quantity", detail: "They enter how many they need of each one." },
      { label: "Apply deals", detail: "Any running deals are applied before checkout." },
      { label: "Order", detail: "They choose an address and place the order." },
    ],
  },
  {
    name: "Point of sale",
    steps: [
      { label: "Select", detail: "Staff find the product and the right variant." },
      { label: "Check stock", detail: "The system checks that exact variant is in stock." },
      { label: "Customer", detail: "Staff add the customer’s details, so the sale is saved in their history." },
      { label: "Bill", detail: "The bill is made and the sale is recorded." },
      { label: "Exchange", detail: "If something has to be exchanged, it’s done in the same place." },
    ],
  },
];
