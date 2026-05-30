const API_BASE_URL = 'http://localhost:3001';

export async function apiGet<T>(resource: string) {
  const response = await fetch(`${API_BASE_URL}/${resource}`);
  if (!response.ok) {
    throw new Error(`Erro ao buscar ${resource}.`);
  }

  return (await response.json()) as T;
}

export async function apiPost<T>(resource: string, payload: T) {
  const response = await fetch(`${API_BASE_URL}/${resource}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ao salvar em ${resource}.`);
  }

  return (await response.json()) as T;
}

export async function apiPut<T>(resource: string, id: string, payload: T) {
  const response = await fetch(`${API_BASE_URL}/${resource}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ao atualizar ${resource}.`);
  }

  return (await response.json()) as T;
}
