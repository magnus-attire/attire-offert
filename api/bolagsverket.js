export default async function handler(req, res) {
  const { orgNr } = req.query;
  const clean = orgNr.replace(/\D/g, "");
  
  try {
    const response = await fetch(
      `https://data.bolagsverket.se/api/v1/foretagsinformation?organisationsnummer=${clean}`
    );
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta företagsinfo" });
  }
}