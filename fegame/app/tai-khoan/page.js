"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { callApi, getToken, getUsername, logout } from "@/lib/api";

export default function TaiKhoanPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [characters, setCharacters] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [name, setName] = useState("");
  const [characterClass, setCharacterClass] = useState("Warrior");
  const [createError, setCreateError] = useState("");
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const data = await callApi("/api/characters");
      setCharacters(Array.isArray(data) ? data : []);
      setStatus(Array.isArray(data) && data.length > 0 ? "ready" : "empty");
    } catch (error) {
      if (error.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }
      setErrorMessage(error.message);
      setStatus("error");
    }
  }, [router]);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/dang-nhap");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc tên tài khoản từ localStorage sau khi mount
    setUsername(getUsername() || "");
    load();
  }, [router, load]);

  async function handleCreate(event) {
    event.preventDefault();
    if (creating) return;
    setCreating(true);
    setCreateError("");
    try {
      const created = await callApi("/api/characters", "POST", {
        name: name.trim(),
        class: characterClass,
      });
      setCharacters((current) => [...current, created]);
      setStatus("ready");
      setName("");
    } catch (error) {
      if (error.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }
      setCreateError(error.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(character) {
    if (!window.confirm(`Xóa nhân vật ${character.name} ? Không khôi phục được.`)) return;
    try {
      await callApi(`/api/characters/${character.id}`, "DELETE");
      setCharacters((current) => current.filter((item) => item.id !== character.id));
    } catch (error) {
      if (error.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }
      window.alert(error.message);
    }
  }

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <main className="account-page">
      <div className="wrap">
        <div className="account-heading">
          <div>
            <span className="section-index">TÀI KHOẢN</span>
            <h1>{username ? `Xin chào, ${username}` : "Nhân vật của bạn"}</h1>
          </div>
          <button className="btn btn-secondary" type="button" onClick={handleLogout}>
            Đăng xuất
          </button>
        </div>

        <section className="account-panel" aria-labelledby="create-title">
          <h2 id="create-title">Tạo nhân vật</h2>
          <form className="create-form" onSubmit={handleCreate}>
            <div>
              <label htmlFor="char-name">Tên nhân vật</label>
              <input
                id="char-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                minLength={2}
                maxLength={50}
              />
            </div>
            <div>
              <label htmlFor="char-class">Lớp</label>
              <select
                id="char-class"
                value={characterClass}
                onChange={(event) => setCharacterClass(event.target.value)}
              >
                <option value="Excalibur Prime">Excalibur Prime</option>
                <option value="Mesa Prime">Mesa Prime</option>
                <option value="Wisp Prime">Wisp Prime</option>
              </select>
            </div>
            <button className="btn" type="submit" disabled={creating}>
              {creating ? "Đang tạo..." : "Tạo nhân vật"}
            </button>
          </form>
          {createError && <p className="form-error" role="alert">{createError}</p>}
        </section>

        <section className="account-panel" aria-labelledby="list-title">
          <h2 id="list-title">Danh sách nhân vật</h2>

          {status === "loading" && <p className="state-message">Đang tải nhân vật...</p>}

          {status === "error" && (
            <div className="state-message">
              <p className="form-error" role="alert">{errorMessage}</p>
              <button className="btn btn-secondary" type="button" onClick={load}>
                Thử lại
              </button>
            </div>
          )}

          {status === "empty" && (
            <p className="state-message">Chưa có nhân vật nào. Tạo nhân vật đầu tiên ở trên.</p>
          )}

          {status === "ready" && (
            <table className="character-table">
              <thead>
                <tr>
                  <th scope="col">Tên</th>
                  <th scope="col">Lớp</th>
                  <th scope="col" className="numeric">Cấp</th>
                  <th scope="col" className="numeric">HP</th>
                  <th scope="col"><span className="sr-only">Thao tác</span></th>
                </tr>
              </thead>
              <tbody>
                {characters.map((character) => (
                  <tr key={character.id}>
                    <td>{character.name}</td>
                    <td>{character.class}</td>
                    <td className="numeric">{character.level}</td>
                    <td className="numeric">{character.hp}</td>
                    <td>
                      <button
                        className="delete-button"
                        type="button"
                        aria-label={`Xóa ${character.name}`}
                        onClick={() => handleDelete(character)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </main>
  );
}
