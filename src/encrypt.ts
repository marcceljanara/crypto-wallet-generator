import CryptoJS from "crypto-js";

export function encryptJSON(data: object, password: string) {
  const json = JSON.stringify(data);
  return CryptoJS.AES.encrypt(json, password).toString();
}

export function decryptJSON(encrypted: string, password: string) {
  const bytes = CryptoJS.AES.decrypt(encrypted, password);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);
  return JSON.parse(decrypted);
}
