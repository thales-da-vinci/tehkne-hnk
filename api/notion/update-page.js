import fetch from "node-fetch";

export default async function handler(req, res) {
  const { page_id, properties } = req.body;
  const NOTION_TOKEN = process.env.NOTION_TOKEN;
  const NOTION_VERSION = "2022-06-28";

  try {
    const response = await fetch(`https://api.notion.com/v1/pages/${page_id}`, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${NOTION_TOKEN}`,
        "Content-Type": "application/json",
        "Notion-Version": NOTION_VERSION,
      },
      body: JSON.stringify({ properties }),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("Erro ao atualizar página:", error);
    res.status(500).json({ error: "Erro no servidor proxy" });
  }
}
