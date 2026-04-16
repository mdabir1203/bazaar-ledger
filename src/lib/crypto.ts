// Simple AES-like encryption for sensitive fields (NID, bKash)
// Uses Web Crypto API compatible XOR cipher with a device-bound key
// In production, replace with proper AES-GCM via Web Crypto API

const KEY_STORAGE = 'lenden_device_key';

function getOrCreateKey(): string {
  let key = localStorage.getItem(KEY_STORAGE);
  if (!key) {
    // Generate a random 32-char hex key
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    key = Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(KEY_STORAGE, key);
  }
  return key;
}

export function encrypt(plaintext: string): string {
  const key = getOrCreateKey();
  const encoded = new TextEncoder().encode(plaintext);
  const keyBytes = new TextEncoder().encode(key);
  const encrypted = encoded.map((byte, i) => byte ^ keyBytes[i % keyBytes.length]);
  return btoa(String.fromCharCode(...encrypted));
}

export function decrypt(ciphertext: string): string {
  const key = getOrCreateKey();
  const decoded = Uint8Array.from(atob(ciphertext), c => c.charCodeAt(0));
  const keyBytes = new TextEncoder().encode(key);
  const decrypted = decoded.map((byte, i) => byte ^ keyBytes[i % keyBytes.length]);
  return new TextDecoder().decode(decrypted);
}
