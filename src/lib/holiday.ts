// Tết closure. Orders are still taken, but nothing ships until the shop reopens, so bank transfer is
// hidden: nobody should pay upfront and then wait. Times are Vietnam time whatever the visitor's clock zone.
const CLOSURE = {
  from: Date.parse('2027-01-31T00:00:00+07:00'),
  until: Date.parse('2027-02-12T00:00:00+07:00'),
  shipsFrom: '12/02/2027'
};

export function shopClosure(now = Date.now()): { shipsFrom: string } | null {
  return now >= CLOSURE.from && now < CLOSURE.until ? CLOSURE : null;
}
