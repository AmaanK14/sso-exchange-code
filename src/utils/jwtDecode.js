// src/utils/jwtDecode.js
export function decodeJWT(token) {
    if (!token) return null;
    const [, payload] = token.split(".");
    return JSON.parse(atob(payload));
  }
  