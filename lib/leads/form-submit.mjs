/**
 * FormSubmit answers HTTP 200 even when it refuses a message, with
 * {"success":"false"}. Used by the browser form and by the server.
 */
export async function formSubmitAccepted(response) {
  if (!response.ok) return false;
  const reply = await response.json().catch(() => null);
  return !reply || String(reply.success) !== 'false';
}
