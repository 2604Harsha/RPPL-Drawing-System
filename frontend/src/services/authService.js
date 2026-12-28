const API_BASE_URL = "http://127.0.0.1:8000/api/v1/auth";

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      typeof data.detail === "string"
        ? data.detail
        : "Request failed. Please try again.";
    throw new Error(message);
  }

  return data;
}

export async function loginUser({ email, password, role }) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
      role,
    }),
  });

  return handleResponse(response);
}

export async function requestPasswordReset({ email }) {
  const response = await fetch(`${API_BASE_URL}/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
    }),
  });

  return handleResponse(response);
}

export async function resetPassword({
  token,
  new_password,
  confirm_password,
}) {
  const response = await fetch(`${API_BASE_URL}/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token,
      new_password,
      confirm_password,
    }),
  });

  return handleResponse(response);
}