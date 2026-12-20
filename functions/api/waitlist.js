// TradeIQ Pro waitlist: receives a form POST and saves the email in the D1 database
// bound to this Pages project as WAITLIST_DB (table: waitlist).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function onRequestPost({ request, env }) {
  // A plain form post (no JavaScript) gets sent back to the page instead of raw JSON.
  const isForm = !(request.headers.get("Content-Type") || "").includes("application/json");
  const back = (ok) => {
    const res = json({ ok });
    if (!isForm) return res;
    const page = (request.headers.get("Referer") || "").includes("/ht/") ? "/ht/" : "/";
    return Response.redirect(new URL(`${page}?waitlist=${ok ? "ok" : "error"}#tradeiq`, request.url).toString(), 303);
  };
  let data;
  try {
    const type = request.headers.get("Content-Type") || "";
    data = type.includes("application/json")
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot: real people never fill this hidden field.
  if (data.company) return back(true);

  const email = String(data.email || "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return isForm ? back(false) : json({ ok: false, error: "invalid_email" }, 400);
  }
  const lang = data.lang === "ht" ? "ht" : "en";
  const source = String(data.source || "tradeiq").slice(0, 40);

  try {
    await env.WAITLIST_DB.prepare(
      "INSERT INTO waitlist (email, lang, source) VALUES (?1, ?2, ?3) ON CONFLICT(email) DO NOTHING"
    ).bind(email, lang, source).run();
  } catch (err) {
    console.error("waitlist insert failed", err);
    return isForm ? back(false) : json({ ok: false, error: "server_error" }, 500);
  }
  return back(true);
}

export function onRequest() {
  return json({ ok: false, error: "method_not_allowed" }, 405);
}
