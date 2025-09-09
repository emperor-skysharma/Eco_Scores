/*

Mocked Plant.id client.

Replace with Plant.id API integration.
*/
export async function identifyPlant(filePath) {
  // Mock: return a plausible plant with confidence
  const sample = { name: "Ficus religiosa", confidence: 0.82 };
  return sample;
}