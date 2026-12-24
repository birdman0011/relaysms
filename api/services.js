export default async function handler(req, res) {
if (req.method !== "GET") {
return res.status(405).json({ error: "Method not allowed" });
}

const apiKey = process.env.PVADEALS_API_KEY;

if (!apiKey) {
return res.status(500).json({ error: "API key is not configured" });
}

try {
const response = await fetch(
"https://prod-v3.pvadeals.com/v3/api/services/all",
{
method: "GET",
headers: {
Authorization: `Bearer ${apiKey}`,
Accept: "application/json"
}
}
);

const data = await response.json();

if (!response.ok) {
return res.status(response.status).json({
error: "PVADeals request failed",
details: data
});
}

return res.status(200).json(data);
} catch (error) {
return res.status(502).json({
error: "Could not connect to PVADeals"
});
}
}
