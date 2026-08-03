// API client for the "Vé Số Yêu Thương" backend.
//
// Set REACT_APP_API_BASE_URL in a .env file at your project root if you want
// to point at a different environment (local dev, staging, etc). Falls back
// to the deployed Render URL if not set.
//
//   .env
//   REACT_APP_API_BASE_URL=https://xoso-be-6kbe.onrender.com

const API_BASE =
  process.env.REACT_APP_API_BASE_URL || "https://xoso-be-6kbe.onrender.com";

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

async function handleResponse(res) {
  let data = null;
  try {
    data = await res.json();
  } catch {

    // response had no JSON body
  }
  if (!res.ok) {
    throw new ApiError(data?.error || `Yêu cầu thất bại (${res.status})`, res.status, data);
  }
  return data;
}

/** GET /api/orders/sold-count — public. { soldCount, totalTickets, remaining } */
export async function getSoldCount() {
  const res = await fetch(`${API_BASE}/api/orders/sold-count`);
  return handleResponse(res);
}

/**
 * GET /api/orders/sold-numbers — currently requires an API key on the backend.
 * Recommend making this route public (it only returns ticket numbers, no
 * personal data) so the buy page can grey out taken tickets up front.
 * Returns { soldNumbers: number[] }.
 */
export async function getSoldNumbers() {
  const res = await fetch(`${API_BASE}/api/orders/sold-numbers`);
  return handleResponse(res);
}

/** GET /api/orders/check-phone/:phone — public. Ticket lookup by phone. */
export async function checkPhone(phone) {
  const res = await fetch(`${API_BASE}/api/orders/check-phone/${encodeURIComponent(phone)}`);
  return handleResponse(res);
}

/**
 * POST /api/orders — create a ticket order.
 * Required: phone, name, email, numbers (array of ints 1-500).
 * Throws ApiError with status 400 (validation), 409 (numbers already taken,
 * data.takenNumbers is populated), or 500.
 */
export async function createOrder({
  phone,
  name,
  email,
  numbers,
  paymentMethod,
  volunteerName,
  proofImage, // ✅ include it here
}) {
  const formData = new FormData();

  formData.append("phone", phone);
  formData.append("name", name);
  formData.append("email", email);
  formData.append("numbers", JSON.stringify(numbers));
  formData.append("paymentMethod", paymentMethod);

  if (volunteerName) {
    formData.append("volunteerName", volunteerName);
  }

  if (proofImage) {
    formData.append("proofImage", proofImage);
  }

  const res = await fetch(`${API_BASE}/api/orders`, {
    method: "POST",
    headers: {
      api_key: "381275785516117",
    },
    body: formData,
  });

  return handleResponse(res);
}

export { ApiError };