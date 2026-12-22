/**
 * Public demo credentials published by SauceDemo for automation practice.
 * These are not real accounts and hold no real data.
 */
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  wrongPassword: { username: 'standard_user', password: 'wrong_password' },
} as const;

export const checkoutInfo = {
  firstName: 'Galang',
  lastName: 'Satria',
  postalCode: '10110',
} as const;

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
} as const;
