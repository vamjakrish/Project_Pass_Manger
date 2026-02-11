const express = require('express')
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors')

dotenv.config()

const url = process.env.MONGO_URI;
const client = new MongoClient(url);
client.connect();


const dbName = process.env.DB_NAME
const app = express()
const port = 3000

app.use(bodyparser.json())
app.use(cors())


app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collaction = db.collection('passwords');
  const findResult = await collaction.find({}).toArray();
  res.json(findResult)
})

app.post('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collaction = db.collection('passwords');
  const findResult = await collaction.insertOne(password);
  res.send({success:true, result: findResult})
})

app.delete('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collaction = db.collection('passwords');
  const findResult = await collaction.deleteOne(password);
  res.send({success:true, result: findResult})
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
