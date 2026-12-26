export type CountryCode =
  | "kw"
  | "sa"
  | "bh"
  | "ae"
  | "om"
  | "qa"
  | "jo"
  | "eg"
  | "iq";

export interface Country {
  code: CountryCode;
  dialCode: string;
  currency: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}
