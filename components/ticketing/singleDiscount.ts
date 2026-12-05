import { singleDiscountValid } from './pricingDefaultsDynamic'

// Toggle the 20% single item discount (applied via STRIPE_SINGLE_DISCOUNT_COUPON at checkout)
export const singleDiscountEnabled = false

export const isSingleDiscount = (options: string[]) =>
  singleDiscountEnabled && options.length == 1 && singleDiscountValid.test(options[0])
