


 const fs = require("fs");
/*fs.writeFile("mesege.txt", "helo from node", (err) => {
  if (err) throw err;
  console.log('fille has been seved!')
});


*/

fs.readFile('./mesege.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});