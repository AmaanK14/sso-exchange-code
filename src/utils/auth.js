export function saveTokens(tokens) {
    localStorage.setItem("id_token", tokens.id_token);
    localStorage.setItem("access_token", tokens.access_token);
    if (tokens.refresh_token)
      localStorage.setItem("refresh_token", tokens.refresh_token);
  }
  
  export function getIdToken() {
    return localStorage.getItem("id_token");
  }
  
  export function clearTokens() {
    localStorage.removeItem("id_token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }
  