export default function handler(req, res) {
res.status(200).json({
status: "online",
message: "RelaySMS backend is running!"
});
}
