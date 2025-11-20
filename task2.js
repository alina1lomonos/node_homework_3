const fs = require("fs");

const text = "Node.js is awesome!";

fs.writeFile("info.txt", text, (err) => {
  if (err) {
    return console.error("Ошибка при записи файла:", err);
  }
  console.log("Файл 'info.txt' успешно создан и записан!");

  fs.readFile("info.txt", "utf8", (err, data) => {
    if (err) {
      return console.error("Ошибка при чтении файла:", err);
    }
    console.log("Содержимое файла:");
    console.log(data);
  });
});
