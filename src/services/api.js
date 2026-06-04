const BASE_URL = "https://notes-api.dicoding.dev/v1";

async function request(path, { method = "GET", body = null, token = null } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const errMsg = data?.message || "Request gagal";
      throw new Error(errMsg);
    }

    return data;
  } catch (error) {
    if (error.name === "TypeError") {
      throw new Error("Tidak dapat terhubung ke server (Failed to fetch)");
    }
    throw error;
  }
}

export async function registerUser({ name, email, password }) {
  return await request("/register", {
    method: "POST",
    body: { name, email, password },
  });
}

export async function loginUser({ email, password }) {
  return await request("/login", {
    method: "POST",
    body: { email, password },
  });
}

export async function getUserLogged(token) {
  return await request("/users/me", { method: "GET", token });
}

export async function getAllNotes(token) {
  return await request("/notes", { method: "GET", token });
}

export async function getNoteById(id, token) {
  return await request(`/notes/${id}`, { method: "GET", token });
}

export async function createNote(note, token) {
  return await request("/notes", { method: "POST", body: note, token });
}

export async function deleteNoteById(id, token) {
  return await request(`/notes/${id}`, { method: "DELETE", token });
}

export async function archiveNoteById(id, token) {
  return await request(`/notes/${id}/archive`, { method: "POST", token });
}

export async function unarchiveNoteById(id, token) {
  return await request(`/notes/${id}/unarchive`, { method: "POST", token });
}

export async function getArchivedNotes(token) {
  return await request("/notes/archived", { method: "GET", token });
}