async function req(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Kuch gadbad ho gayi, dobara koshish karein');
  return data;
}

export const api = {
  services: () => req('/api/services'),
  reviews: () => req('/api/reviews'),
  addReview: (body) => req('/api/reviews', { method: 'POST', body }),
  addBooking: (body) => req('/api/bookings', { method: 'POST', body }),
  // admin
  bookings: (key) => req('/api/admin/bookings', { headers: { 'x-admin-key': key } }),
  setStatus: (key, id, status) =>
    req(`/api/admin/bookings/${id}`, { method: 'PATCH', headers: { 'x-admin-key': key }, body: { status } }),
  pendingReviews: (key) => req('/api/admin/reviews', { headers: { 'x-admin-key': key } }),
  approveReview: (key, id) =>
    req(`/api/admin/reviews/${id}/approve`, { method: 'PATCH', headers: { 'x-admin-key': key } }),
  deleteReview: (key, id) => req(`/api/admin/reviews/${id}`, { method: 'DELETE', headers: { 'x-admin-key': key } }),
};
