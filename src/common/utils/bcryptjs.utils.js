import bcrypt from "bcryptjs";

export async function hash(password) {
  return await bcrypt.hash(password, 11);
}

export async function compare(password, hashPassword) {
  return await bcrypt.compare(password, hashPassword);
}
