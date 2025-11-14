// pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../components/input";
import Button from "../components/Button";

export default function Login() {
    const [id, setId] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({ id: "", password: "", server: "" });
    const navigate = useNavigate();

    const handleLogin = async () => {
        // reset errors
        setErrors({ id: "", password: "", server: "" });

        // frontend validation
        let hasError = false;
        if (!id) {
            setErrors((prev) => ({ ...prev, id: "ID is required" }));
            hasError = true;
        }
        if (!password) {
            setErrors((prev) => ({ ...prev, password: "Password is required" }));
            hasError = true;
        }
        if (hasError) return;

        setLoading(true);

        try {
            // call backend login API
            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                { id, password },
                { withCredentials: true } // important for session cookie
            );

            // login successful → redirect to main page
            navigate("/");
        } catch (err) {
            if (err.response) {
                const message = err.response.data?.message || "Login failed";
                if (message.toLowerCase().includes("id")) {
                    setErrors((prev) => ({ ...prev, id: message }));
                } else if (message.toLowerCase().includes("password")) {
                    setErrors((prev) => ({ ...prev, password: message }));
                } else {
                    setErrors((prev) => ({ ...prev, server: message }));
                }
            } else {
                setErrors((prev) => ({ ...prev, server: "Server error, try again later" }));
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center min-h-screen items ">
            <div className="w-full max-w-sm p-8 bg-white rounded">
                <div className="mb-6">
                    <h1 className="text-xl font-bold">Midroc Investment Group</h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Sign in to continue. Make sure the data you enter is accurate and accountable.
                    </p>
                </div>

                {errors.server && (
                    <div className="text-red-500 text-sm mb-2">{errors.server}</div>
                )}

                <div className="space-y-4">
                    <div>
                        <Input
                            label="Id number"
                            value={id}
                            setValue={setId}
                            placeholder="eg - 10"
                        />
                        {errors.id && <p className="text-red-500 text-xs mt-1">{errors.id}</p>}
                    </div>

                    <div>
                        <Input
                            label="Password"
                            type="password"
                            value={password}
                            setValue={setPassword}
                            placeholder="********"
                        />
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    <Button action={handleLogin} name={loading ? "Logging in..." : "Login"} />
                </div>

                <p className="text-xs text-gray-400 mt-4 text-center">
                    If you don't have an account, ask your ID department.
                </p>
            </div>
        </div>
    );
}
