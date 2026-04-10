import crypto from "node:crypto";

const vi = crypto.randomBytes(16);
export  function encrypto(password) {
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from("12345678901234567890123456789022"),
    vi,
  );
  let encryptedData = cipher.update(password, "utf-8", "hex");
  encryptedData += cipher.final("hex");
  return `${vi.toString("hex")}:${encryptedData}`;
}

export  function decrypto(encryptedData) {
  const [iv, encryptedValue] = encryptedData.split(":");
  const ivBufferLike = Buffer.from(iv, "hex");
  let decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    Buffer.from("12345678901234567890123456789022"),
    ivBufferLike,
  );
  let decryptedvalue= decipher.update(encryptedValue,"hex","utf-8");
  decryptedvalue+=decipher.final("utf-8");
  return decryptedvalue;

}
