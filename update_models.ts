import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const modelsUrl = readFileSync(join(__dirname, "models_url"), "utf-8").trim();

async function updateCatalog() {
  try {
    const response = await fetch(modelsUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    // Clear and write to models.json
    writeFileSync(
      join(__dirname, "models.json"),
      JSON.stringify(data, null, 2),
    );
    // Write to models.json
    writeFileSync(
      join(__dirname, "models.json"),
      JSON.stringify(data, null, 2),
    );
    console.log("Catalog updated successfully.");
  } catch (error) {
    console.error("Error updating catalog:", error);
  }
}

updateCatalog();
