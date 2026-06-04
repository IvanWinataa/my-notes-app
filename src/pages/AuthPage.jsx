import React, { useContext } from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import { AuthContext } from "../contexts/AuthContext";

export default function AuthPage() {
  const { isAuthenticated } = useContext(AuthContext);
  if (isAuthenticated) return <p>Anda sudah login</p>;
  return (
    <div style={{ display: "flex", gap: 40 }}>
      <LoginForm />
      <RegisterForm />
    </div>
  );
}
