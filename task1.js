const fs = require("fs");

fs.mkdir("myFolder", (err) => {
  if (err) {
    return console.error("Ошибка при создании каталога:", err);
  }
  console.log("Каталог 'myFolder' успешно создан!");

  //удаление каталог
  fs.rmdir("myFolder", (err) => {
    if (err) {
      return console.error("Ошибка при удалении каталога:", err);
    }
    console.log("Каталог 'myFolder' успешно удалён!");
  });
});
