const app = require('./src/app.js')
require('dotenv').config()

const PORT = 3000; 
app.listen(process.env.PORT,() => {
  console.log("server issssss running on port 3000")
})