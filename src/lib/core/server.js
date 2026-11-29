const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const serverFetch = async (path) => {
  const res = await fetch(`${baseUrl}${path}`, {
    cache: "no-store",
  });

  // Handle 401, 403, 404
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));

    if (res.status === 401) {
      throw new Error(errorData.error || "Unauthorized. Please sign in.");
    }
    if (res.status === 403) {
      throw new Error(
        errorData.error || "Forbidden. You do not have permission.",
      );
    }
    if (res.status === 404) {
      return null;
    }

    throw new Error(errorData.error || `Request failed (${res.status})`);
  }

  const text = await res.text();
  return text ? JSON.parse(text) : null;
};

export const serverMutation = async (path, data, method = "POST") => {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  // Handle 401, 403, 404
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));

    if (res.status === 401) {
      throw new Error(errorData.error || "Unauthorized. Please sign in.");
    }
    if (res.status === 403) {
      throw new Error(
        errorData.error || "Forbidden. You do not have permission.",
      );
    }
    if (res.status === 404) {
      throw new Error(errorData.error || `Resource not found: ${path}`);
    }

    throw new Error(errorData.error || `Request failed (${res.status})`);
  }

  const text = await res.text();
  return text ? JSON.parse(text) : null;
};
