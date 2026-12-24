export default async function handler(req, res) {
if (req.method !== "GET") {
return res.status(405).json({
error: "Method not allowed"
});
}

const secretKey = process.env.PAYSTACK_SECRET_KEY;
const reference = req.query.reference;

if (!secretKey) {
return res.status(500).json({
error: "Payment system not configured"
});
}

if (
typeof reference !== "string" ||
!/^[a-zA-Z0-9=._-]{1,100}$/.test(reference)
) {
return res.status(400).json({
error: "Invalid payment reference"
});
}

try {
const response = await fetch(
`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
{
method: "GET",
headers: {
Authorization: `Bearer ${secretKey}`,
Accept: "application/json"
}
}
);

const result = await response.json();

if (!response.ok || !result.status) {
return res.status(502).json({
error: "Could not verify payment"
});
}

const payment = result.data;

if (
payment.status !== "success" ||
payment.currency !== "GHS"
) {
return res.status(400).json({
paid: false,
message: "Payment not successful"
});
}

return res.status(200).json({
paid: true,
reference: payment.reference,
amount: payment.amount,
currency: payment.currency,
email: payment.customer?.email
});

} catch (error) {
return res.status(502).json({
error: "Payment verification unavailable"
});
}
}
