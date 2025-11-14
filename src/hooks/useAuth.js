import { useEffect, useState } from "react";
import axios from "axios";

export function useAuth() {
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState < boolean | null > (null);

    useEffect(() => {
        let mounted = true;

        axios
            .get("http://localhost:5000/api/auth/session", { withCredentials: true })
            .then((res) => {
                if (!mounted) return;
                setAuthenticated(res.data.authenticated === true);
            })
            .catch(() => {
                if (!mounted) return;
                setAuthenticated(false);
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });

        return () => {
            mounted = false;
        };
    }, []);

    return { loading, authenticated };
}
