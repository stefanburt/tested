import { capitalize } from "@myorg/helpers";

export async function handler() {
  return { message: capitalize("order handler ready!") };
}
