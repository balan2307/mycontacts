const { MongoClient } = require("mongodb");
require("dotenv").config();

async function run() {
  try {
    const client = new MongoClient(process.env.CONNECTION_STRING);

    await client.connect();

    console.log("MongoDB Driver Connected");

    await client.close();
  } catch (err) {
    console.error(err);
  }
}

run();