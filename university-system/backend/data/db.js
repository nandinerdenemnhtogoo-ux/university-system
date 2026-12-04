// JSON файлд суурилсан энгийн "database" (Lab 3-4: өмнөх JSON файл)
const fs = require("fs");
const path = require("path");
const file = (name) => path.join(__dirname, name + ".json");
exports.readJson = (name) => JSON.parse(fs.readFileSync(file(name), "utf8"));
exports.writeJson = (name, data) =>
  fs.writeFileSync(file(name), JSON.stringify(data, null, 2));
exports.nextId = (items) => items.reduce((m, i) => Math.max(m, i.id), 0) + 1;
