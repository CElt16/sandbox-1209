export function findOrders(db, customer) {
  // placeholder file for the scanner result below
  return db.query("SELECT * FROM orders WHERE customer = " + customer);
}
