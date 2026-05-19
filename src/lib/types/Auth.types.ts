export type LoginResponseType = {
  accessToken: string, 
  refreshToken?: string
}

export interface ILoggedInUser {
  id: number;
  firstName: string
  lastName: string
  maidenName: string
  age: number
  gender: string
  email: string
  phone: string
  username: string
  birthDate: string
  image: string
  ip: string
  address: {
    address: string
    city: string
    state: string
    stateCode: string
    postalCode: string
    coordinates: {
      lat: number
      lng: number
    };
    country: string
  };
  role: string
}