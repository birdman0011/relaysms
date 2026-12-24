const PRICES = {
WhatsApp: {
"United States": 25,
"United Kingdom": 25,
Canada: 25
},
Telegram: {
"United States": 20,
"United Kingdom": 20,
Canada: 20
},
Google: {
"United States": 30,
"United Kingdom": 30,
Canada: 30
},
TikTok: {
"United States": 20,
"United Kingdom": 20,
Canada: 20
},
Facebook: {
"United States": 20,
"United Kingdom": 20,
Canada: 20
},
Instagram: {
"United States": 20,
"United Kingdom": 20,
Canada: 20
},
Other: {
"United States": 30,
"United Kingdom": 30,
Canada: 30
}
};

export default async function handler(req, res) {
if (req.method !== "POST") {
return res.status(405).json({ error: "Method not allowed" });
}

const secretKey = process.env.PAYSTACK_SECRET_KEY;

if (!secretKey) {
return res.status(500).json({
error: "Payment system is not configured"
});
}

const {
email,
service,
country,
contact,
notes
} = req.body || {};

if (
typeof email !== "string" ||
!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
typeof service !== "string" ||
typeof country !== "string"
) {
return res.status(400).json({
error: "Please provide valid order details"
});
}

const price = PRICES[service]?.[country];

if (!price) {
return res.status(400).json({
error: "This service or country is unavailable"
});
}

try {
const response = await fetch(
"https://api.paystack.co/transaction/initialize",
{
method: "POST",
headers: {
Authorization: `Bearer ${secretKey}`,
"Content-Type": "application/json"
},
body: JSON.stringify({
email,
amount: price * 100,
currency: "GHS",
channels: ["card", "mobile_money"],
callback_url: "https://relaysms-alpha.vercel.app/payment-callback.html",
metadata: {
service,
country,
contact: typeof contact === "string" ? contact.slice(0, 100) : "",
notes: typeof notes === "string" ? notes.slice(0, 500) : ""
}
})
}
);

const data = await response.json();

if (!response.ok || !data.status) {
return res.status(502).json({
error: "Could not initialize payment"
});
}

return res.status(200).json({
authorization_url: data.data.authorization_url,
reference: data.data.reference,
amount: price,
currency: "GHS"
});

} catch (error) {
return res.status(502).json({
error: "Payment service unavailable"
});
}
}
