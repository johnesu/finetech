export function encrypt(text: string, key: string): string {
  const encoded = Buffer.from(text, 'utf-8');
  const keyBytes = Buffer.from(key.padEnd(32, ' ').slice(0, 32), 'utf-8');
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const algorithm = { name: 'AES-CBC', iv };

  return crypto.subtle
    .importKey('raw', keyBytes, algorithm, false, ['encrypt'])
    .then((cryptoKey) =>
      crypto.subtle.encrypt(algorithm, cryptoKey, encoded),
    )
    .then((encrypted) => {
      const combined = new Uint8Array(iv.length + new Uint8Array(encrypted).length);
      combined.set(iv, 0);
      combined.set(new Uint8Array(encrypted), iv.length);
      return Buffer.from(combined).toString('base64');
    });
}

export async function decrypt(encryptedData: string, key: string): Promise<string> {
  const combined = Buffer.from(encryptedData, 'base64');
  const iv = combined.slice(0, 16);
  const data = combined.slice(16);
  const keyBytes = Buffer.from(key.padEnd(32, ' ').slice(0, 32), 'utf-8');
  const algorithm = { name: 'AES-CBC', iv };

  const cryptoKey = await crypto.subtle.importKey('raw', keyBytes, algorithm, false, ['decrypt']);
  const decrypted = await crypto.subtle.decrypt(algorithm, cryptoKey, data);
  return new TextDecoder().decode(decrypted);
}

export function generateOtp(length: number = 6): string {
  const digits = '0123456789';
  let otp = '';
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  for (let i = 0; i < length; i++) {
    otp += digits[array[i]! % 10];
  }
  return otp;
}

export function generateReference(prefix: string = 'TXN'): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}_${timestamp}${random}`;
}

export function generateId(prefix?: string): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const array = new Uint32Array(20);
  crypto.getRandomValues(array);
  const id = Array.from(array, (n) => chars[n % chars.length]).join('');
  return prefix ? `${prefix}_${id}` : id;
}

export function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}

export function maskSensitiveData(value: string, visibleChars: number = 4): string {
  if (value.length <= visibleChars) return value;
  const visible = value.slice(-visibleChars);
  const masked = '*'.repeat(value.length - visibleChars);
  return masked + visible;
}
