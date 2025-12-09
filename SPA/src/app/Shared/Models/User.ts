export type User = {
  firstName: string;
  lasttName: string;
  email: string;
  address: address;
  role: string|string[];
};
export type address = {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code?: string;
  country: string; // لازم كود دولة ISO مثل "EG"
};

