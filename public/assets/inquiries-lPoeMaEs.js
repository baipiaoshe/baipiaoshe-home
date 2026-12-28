export async function createInquiry(input) {
  const res = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    let msg = "";
    try { msg = (await res.json()).error || ""; } catch {}
    throw new Error(msg || "提交失败");
  }
}
