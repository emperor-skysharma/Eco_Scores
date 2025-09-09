/**

Mocked vision client for MVP.

Replace with Google Vision / AWS Rekognition SDK calls in production.
*/
export async function analyzeImage(filePath) {
  // Simple heuristic based on filename; in real, call Vision API
  const labels = [];
  const name = filePath.toLowerCase();
  if (name.includes("sapling") || name.includes("tree") || name.includes("plant")) labels.push("sapling", "plant", "outdoor");
  else labels.push("person", "outdoor");
  return { labels, raw: null };
}