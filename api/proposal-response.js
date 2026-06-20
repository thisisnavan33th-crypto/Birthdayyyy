module.exports = function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    response.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  let body = request.body || {};

  if (typeof body === "string") {
    try {
      body = JSON.parse(body || "{}");
    } catch (error) {
      response.status(400).json({ ok: false, error: "Invalid JSON" });
      return;
    }
  }

  const choice = String(body.choice || "").toLowerCase();

  if (!["yes", "no"].includes(choice)) {
    response.status(400).json({ ok: false, error: "Choice must be yes or no" });
    return;
  }

  const savedResponse = {
    choice,
    receivedAt: new Date().toISOString()
  };

  console.log("Proposal response:", savedResponse);
  response.status(200).json({ ok: true });
};
