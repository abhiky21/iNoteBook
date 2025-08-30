const connectToMongo = require('./db')
const express = require('express')
var cors = require('cors')

const app = express()   // ✅ sirf ek hi baar declare karna hai

app.use(cors())
connectToMongo();

const port = 5000

app.use(express.json())

// Available routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/notes', require('./routes/notes'))

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`iNotebook backend listening on http://localhost:${port}`)
})
