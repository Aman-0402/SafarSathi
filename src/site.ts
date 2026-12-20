// Everything to change before showing this demo to a taxi operator.
export const PLACE = {
  name: "SafarSathi",
  tagline: "Taxi and tour service in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  // The developer's own number while this is a demo. A real business puts its number here.
  phone: "9852104967",
  address: "Sector 4, Bokaro Steel City, Jharkhand 827004",
  mapQuery: "Sector 4, Bokaro Steel City",
  hoursText: "Bookings 24 hours, every day",
  // Sample rates in rupees per km.
  cars: [
    { id: "hatch", name: "Hatchback", seats: 4, perKm: 12 },
    { id: "sedan", name: "Sedan", seats: 4, perKm: 14 },
    { id: "suv", name: "SUV", seats: 6, perKm: 19 },
    { id: "van", name: "Tempo traveller", seats: 12, perKm: 26 },
  ],
  // Rough one way road distances in km from Bokaro. Check them before real use.
  routes: [
    { name: "Ranchi airport", km: 115 },
    { name: "Dhanbad station", km: 50 },
    { name: "Parasnath", km: 90 },
    { name: "Deoghar", km: 150 },
    { name: "Jamshedpur", km: 135 },
  ],
};

export const DEVELOPER = { name: "Aman Raj", phone: "9852104967" };
