/** @format */

var fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node!", function (err, data) {
  if (err) {
    throw new Error(err);
  }
  console.log("File Created Successfully");
});
