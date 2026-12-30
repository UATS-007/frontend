const baseUrl = import.meta.env.VITE_BACKEND_JAVA_URL;

if (!baseUrl) {
  throw new Error('No VITE_BACKEND_JAVA_URL in .env.local');
}

export async function fetcher(url: string, options?: RequestInit) {
  const res = await fetch(baseUrl + url, options);

  if (!res.ok) {
    throw Object.assign(new Error(`Request failed: ${res.status}`), {
      status: res.status,
    });
  }

  return res.json();
}
