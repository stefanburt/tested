import { add } from "@myorg/helpers";

export async function handler() {
  return { message: `User handler says 2 + 3 = ${add(2, 3)}` };
}
