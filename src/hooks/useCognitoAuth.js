// src/hooks/useCognitoAuth.js
import { useEffect, useState } from "react";
import { decodeJWT } from "../utils/jwtDecode";

export function useCognitoAuth() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("tokens");
        if (!stored) return;
        const { id_token } = JSON.parse(stored);
        const decoded = decodeJWT(id_token);
        setUser(decoded);
    }, []);

    return {
        user,
        logout: () => localStorage.removeItem("tokens"),
    };
}
