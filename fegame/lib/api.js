const TOKEN_KEY = "token";
const USERNAME_KEY = "username";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUsername() {
  return localStorage.getItem(USERNAME_KEY);
}

export function saveLogin(token, username) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USERNAME_KEY, username);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USERNAME_KEY);
}

function apiError(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

export async function callApi(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw apiError("Không kết nối được máy chủ API. Hãy kiểm tra BE đã chạy chưa.", 0);
  }

  if (response.status === 204) return null;

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (response.ok) return data;

  if (response.status === 401 && !text) {
    throw apiError("Phiên đăng nhập hết hạn, hãy đăng nhập lại.", 401);
  }

  let message = "";
  if (data && data.errors && typeof data.errors === "object") {
    const firstKey = Object.keys(data.errors)[0];
    const firstValue = data.errors[firstKey];
    if (Array.isArray(firstValue) && firstValue.length > 0) message = firstValue[0];
  }
  if (!message && data && typeof data.message === "string") message = data.message;
  if (!message && typeof data === "string") message = data;
  if (!message) message = `Lỗi ${response.status}`;

  throw apiError(message, response.status);
}
