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

export async function getBorrows(showReturned = true) {
  const url = new URL(`${API_BASE}/book_borrows`);
  if (!showReturned) {
    url.searchParams.append("returned", "false")
  }

  const res = await fetch(`${API_BASE}/book_borrows`, {headers: getHeaders()});
  if (!res.ok) throw new Error("Error cargando préstamos");
  return res.json();
}

export async function deleteBook(id) {
  const res = await fetch(`${API_BASE}/books/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return res.ok;
}

export async function returnBookBorrow(id) {
  const response = await fetch(`${API_BASE}/book_borrows/${id}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({book_borrow: {returned: "true"}}),
  });

  if (!response.ok) throw new Error("No se pudo registrar la devolución");
  return response.json();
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
