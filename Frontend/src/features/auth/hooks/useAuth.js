import { login, register, getMe, logout } from "../services/auth.api";
import { AuthContext } from "../auth.context";
import { useContext, useEffect, useRef } from "react";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    const hasFetched = useRef(false)

    async function handleRegister({ username, email, password }) {
        setLoading(true)
        const data = await register({ username, email, password })
        setUser(data.user)
        setLoading(false)
    }

    async function handleLogin({ username, email, password }) {
        setLoading(true);

        try {
            const data = await login({ username, email, password });
            setUser(data.user);
        } catch (error) {
            console.error(error);

            alert(error.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    }

    async function handleGetMe() {
        try {
            const data = await getMe();
            setUser(data.user);
        } catch (error) {
            setUser(null);
            // console.log(error?.message)
        } finally {
            setLoading(false);
        }

    }

    async function handleLogout() {
        setLoading(true)
        await logout()
        setUser(null)
        setLoading(false)
    }

    useEffect(() => {
        if (hasFetched.current) return;

        hasFetched.current = true;
        handleGetMe()
    }, []);

    return (
        { user, loading, handleRegister, handleLogin, handleGetMe, handleLogout }
    )
}


