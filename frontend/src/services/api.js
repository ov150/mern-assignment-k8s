const AUTH_URL = import.meta.env.VITE_AUTH_URL || "http://localhost:4000";
const COURSE_URL = import.meta.env.VITE_COURSE_URL || "http://localhost:4100";

export async function apiLogin({email, password}) {
  const res = await fetch(`${AUTH_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error("Login failed");
  return await res.json();
}


export async function apiRegister({name,email,  password, role}) {
  const res = await fetch(`${AUTH_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email,  password, role }),
  });
  if (!res.ok) throw new Error("Register failed");
  return await res.json();
}

//backend api pending
export async function apiCreateCourse(course, token) {
  const res = await fetch(`${COURSE_URL}/api/course`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(course),
  });
  if (!res.ok) throw new Error("Create course failed");
  return await res.json();
}


export async function apiUploadCsv(file, token) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${COURSE_URL}/api/course/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      // DON'T set Content-Type, browser will set multipart/form-data automatically
    },
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error("CSV upload failed: " + errText);
  }

  return await res.json();
}

export async function apiSearchCourses({ q = "", size = 10 }) {
  const params = new URLSearchParams();
  if (q) params.append("q", q);
  params.append("size", size);

  const res = await fetch(`${COURSE_URL}/api/course/search?${params.toString()}`);
  if (!res.ok) throw new Error("Search failed");
  return await res.json();
}

// Client-side caching with TTL
export function getCachedCourses(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  const parsed = JSON.parse(raw);
  if (Date.now() > parsed.expiry) {
    localStorage.removeItem(key);
    return null;
  }
  return parsed.value;
}

export function setCachedCourses(key, value, ttlMs = 5 * 60 * 1000) {
  localStorage.setItem(
    key,
    JSON.stringify({ value, expiry: Date.now() + ttlMs })
  );
}
