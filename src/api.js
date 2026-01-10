const API_BASE = "http://localhost:3000";

export const getAuthToken = () => localStorage.getItem("token");

const getHeaders = () => ({
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("token")}`
});

export async function getBooks() {
  const res = await fetch(`${API_BASE}/books`, {headers: getHeaders()});
  if (!res.ok) throw new Error("Error cargando libros");
  return res.json();
}

export async function getBorrows() {
  const res = await fetch(`${API_BASE}/book_borrows`, {headers: getHeaders()});
  if (!res.ok) throw new Error("Error cargando préstamos");
  return res.json();
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export async function login(credentials) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }
  const parsedResponse = await response.json();
  localStorage.setItem("token", parsedResponse.token);
  localStorage.setItem("user", JSON.stringify(parsedResponse.user));

  return parsedResponse;
}
