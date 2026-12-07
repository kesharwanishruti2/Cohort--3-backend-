import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import AuthForm from "./AuthForm";
import AuthLayout from "./AuthLayout";

export default function AuthPage({ mode }) {
  const navigate = useNavigate();
  const { register, login, status, error } = useAuth();
  const isRegister = mode === "register";

  async function submit(payload) {
    try {
      if (isRegister) await register(payload);
      else await login(payload);
      navigate("/");
    } catch {
      // The hook exposes the API error in Redux state.
    }
  }

  return (
    <AuthLayout
      eyebrow={isRegister ? "Create your space" : "Welcome back"}
      title={isRegister ? "Join Downbot" : "Sign in"}
      subtitle={isRegister ? "Start using one calm chat workspace." : "Continue to your conversations."}
    >
      <AuthForm mode={mode} onSubmit={submit} isLoading={status === "loading"} error={error} />
    </AuthLayout>
  );
}
