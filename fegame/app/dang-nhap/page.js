"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { callApi, saveLogin } from "@/lib/api";

export default function DangNhapPage() {
  const router = useRouter();
  const [loginBusy, setLoginBusy] = useState(false);
  const [registerBusy, setRegisterBusy] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    if (loginBusy) return;
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") || "").trim();
    const password = String(form.get("password") || "");
    setLoginBusy(true);
    setLoginError("");
    try {
      const result = await callApi("/api/auth/login", "POST", { username, password });
      saveLogin(result.token, result.username);
      router.push("/tai-khoan");
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    if (registerBusy) return;
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") || "").trim();
    const password = String(form.get("password") || "");
    setRegisterBusy(true);
    setRegisterError("");
    setRegisterSuccess("");
    try {
      const result = await callApi("/api/auth/register", "POST", { username, password });
      setRegisterSuccess(`Đã tạo tài khoản ${result.username}. Hãy đăng nhập ở form bên cạnh.`);
      event.currentTarget.reset();
    } catch (error) {
      setRegisterError(error.message);
    } finally {
      setRegisterBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="wrap">
        <div className="section-heading">
          <span className="section-index">TÀI KHOẢN</span>
          <h1>Vào cuộc chiến</h1>
          <p className="section-lead">Đăng nhập để quản lý nhân vật, hoặc tạo tài khoản mới.</p>
        </div>

        <div className="auth-grid">
          <section className="auth-panel" aria-labelledby="login-title">
            <h2 id="login-title">Đăng nhập</h2>
            <form onSubmit={handleLogin}>
              <label htmlFor="login-username">Tên đăng nhập</label>
              <input id="login-username" name="username" required autoComplete="username" />

              <label htmlFor="login-password">Mật khẩu</label>
              <input
                id="login-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />

              <button className="btn" type="submit" disabled={loginBusy}>
                {loginBusy ? "Đang đăng nhập..." : "Đăng nhập"}
              </button>
              {loginError && <p className="form-error" role="alert">{loginError}</p>}
            </form>
          </section>

          <section className="auth-panel" aria-labelledby="register-title">
            <h2 id="register-title">Tạo tài khoản</h2>
            <form onSubmit={handleRegister}>
              <label htmlFor="register-username">Tên đăng nhập</label>
              <input
                id="register-username"
                name="username"
                required
                minLength={3}
                maxLength={50}
                autoComplete="username"
              />

              <label htmlFor="register-password">Mật khẩu</label>
              <input
                id="register-password"
                name="password"
                type="password"
                required
                minLength={6}
                maxLength={100}
                autoComplete="new-password"
              />

              <button className="btn btn-secondary" type="submit" disabled={registerBusy}>
                {registerBusy ? "Đang tạo..." : "Tạo tài khoản"}
              </button>
              {registerError && <p className="form-error" role="alert">{registerError}</p>}
              {registerSuccess && <p className="form-success" role="status">{registerSuccess}</p>}
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
