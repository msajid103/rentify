import React, { createContext, useContext, useRef, useState } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [invalidFields, setInvalidFields] = useState({});

    const handleLogin = (email, password) => {
        setError('');
        setInvalidFields({});
        setLoading(true)

        if (!email) {
            setInvalidFields({ ...invalidFields, email: true })
            setError("Enter Email")
            setLoading(false)

            return
        }
        if (!password) {
            setInvalidFields({ ...invalidFields, password: true })
            setError("Enter password")
            setLoading(false)

            return
        }
        // Simulate login
        setTimeout(() => {
            console.log("PAssworod emai", email, password)
            setLoading(false)

        }, 2000);

    }

    const value = {
        error,
        showPassword,
        loading,
        invalidFields,
        setLoading,
        setShowPassword,
        handleLogin
    };
    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    )
}
export const useAuthContext = () => useContext(AuthContext);
export default AuthProvider;