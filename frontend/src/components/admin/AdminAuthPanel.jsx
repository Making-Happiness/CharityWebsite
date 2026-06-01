import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { authApi } from "../../api/authApi";
import { useAuthStore } from "../../store/authStore";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { Input } from "../ui/FormField";

export default function AdminAuthPanel() {
  const { setSession } = useAuthStore();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", secret_key: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = mode === "register" ? await authApi.registerAdmin(form) : await authApi.login(form);
      const data = response.data?.data;
      setSession({ user: data.user, token: data.access_token });
    } catch (requestError) {
      setError(requestError.response?.data?.error?.message || "Authentication failed. Please check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <Card as="form" className="space-y-5" onSubmit={submit}>
        <div className="flex items-start gap-3">
          <span className="rounded-soft bg-emeraldwarm-50 p-3 text-emeraldwarm-700"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emeraldwarm-700">Admin access</p>
            <h1 className="mt-2 text-2xl font-bold text-navy-900">{mode === "register" ? "Create the first admin account" : "Sign in to admin dashboard"}</h1>
            <p className="mt-2 text-sm leading-6 text-navy-500">Guests can donate and volunteer without logging in. This area is only for verified administrators.</p>
          </div>
        </div>

        <Input id="admin_email" name="email" label="Admin email" type="email" value={form.email} onChange={update} required />
        <Input id="admin_password" name="password" label="Password" type="password" value={form.password} onChange={update} required />
        {mode === "register" ? <Input id="admin_secret" name="secret_key" label="Admin creation secret" type="password" helper="Use the private charity setup key only when creating an administrator." value={form.secret_key} onChange={update} required /> : null}
        {error ? <Alert variant="error" title="Access problem">{error}</Alert> : null}

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" loading={loading}>{mode === "register" ? "Create admin account" : "Sign in"}</Button>
          <Button type="button" variant="secondary" onClick={() => setMode(mode === "register" ? "login" : "register")}>
            {mode === "register" ? "I already have an account" : "Create admin with secret"}
          </Button>
        </div>
      </Card>
    </main>
  );
}
