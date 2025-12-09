import { nanoid } from 'nanoid';
export type CartType = {
  id: string;
  items: CartItems[];
  deliveryMethodId?: number;
  clientSecret?:string;
  paymentIntentId?: string;
};

export type CartItems = {
  id: number;
  name: string;
  arabicName: string;
  price: number;
  pictureUrl: string;
  type: string;
  brand: string;
  quantity: number;
};
export type coupons = {
  id: string;
  name: string
  amountOff?: number;
  percentOff?: number;
  propmotionCode: string;

}

export class Cart implements CartType {
  id = nanoid();
  items: CartItems[] = [];
  deliveryMethodId?: number;
  clientSecret?:string;
  paymentIntentId?: string;
  coupon?:coupons
}
