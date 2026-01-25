"use strict";

const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const inputFile = path.join(__dirname, "input_countries.csv");
const canadaFile = path.join(__dirname, "canada.txt");
const usaFile = path.join(__dirname, "usa.txt");

// delete file if exists
async function deleteIfExists(filePath) {
  try {
    await fs.promises.unlink(filePath);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
}

async function main() {
  // a) delete old files
  await deleteIfExists(canadaFile);
  await deleteIfExists(usaFile);

  // create write streams
  const canadaStream = fs.createWriteStream(canadaFile, { flags: "a" });
  const usaStream = fs.createWriteStream(usaFile, { flags: "a" });

  // write headers
  canadaStream.write("country,year,population\n");
  usaStream.write("country,year,population\n");

  // read CSV using stream
  fs.createReadStream(inputFile)
    .pipe(csv())
    .on("data", (row) => {
      const country = (row.country || row.Country || "").toLowerCase();
      const year = row.year || row.Year;
      const population = row.population || row.Population;

      if (country === "canada") {
        canadaStream.write(`${country},${year},${population}\n`);
      }

      if (country === "united states") {
        usaStream.write(`${country},${year},${population}\n`);
      }
    })
    .on("end", () => {
      canadaStream.end();
      usaStream.end();
      console.log("Done! Generated canada.txt and usa.txt");
    });
}

main();
