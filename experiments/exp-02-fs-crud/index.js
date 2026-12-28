const fs = require("fs").promises;
const path = require("path");

const dataDir = path.join(__dirname, "data");
const filePath = path.join(dataDir, "student-notes.txt");

async function runFileCRUD() {
  try {
    // Ensure directory exists
    await fs.mkdir(dataDir, { recursive: true });

    // 1. CREATE
    await fs.writeFile(
      filePath,
      "Name: Aarav\nCourse: B.Tech CSE\nSubject: FSD Workshop-I\n",
      "utf-8"
    );
    console.log("1. CREATE: File created successfully at", filePath);

    // 2. READ
    let content = await fs.readFile(filePath, "utf-8");
    console.log("\n2. READ: Initial file content:\n" + content);

    // 3. UPDATE (append additional line)
    await fs.appendFile(filePath, "Status: Experiment 2 Completed\n", "utf-8");
    content = await fs.readFile(filePath, "utf-8");
    console.log("3. UPDATE: Updated file content:\n" + content);

    // Check file stats
    const stats = await fs.stat(filePath);
    console.log(`File size: ${stats.size} bytes`);

    // 4. DELETE
    await fs.unlink(filePath);
    console.log("\n4. DELETE: File deleted successfully.");

    // Clean up directory
    await fs.rmdir(dataDir);
    console.log("Directory cleaned up.");
  } catch (error) {
    console.error("File operation error:", error.message);
  }
}

runFileCRUD();
