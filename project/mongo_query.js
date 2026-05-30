// Import MongoClient from the MongoDB library
const { MongoClient } = require('mongodb');

async function main() {
  // MongoDB credentials
  //const user = 'root';
  //const password = 'nhlanhla';
  const host = 'localhost';

  // Constructing the MongoDB connection URL
  // const url = `mongodb://${user}:${password}@${host}:27017/?authSource=admin`;
  // Removed Auth because it fails
  const url = `mongodb://${host}:27017`;

  // Create a MongoDB client instance
  const client = new MongoClient(url);

  try {
    await client.connect();
    console.log('Connected to MongoDB server');

    // Access the 'Training' database and 'mongodb_glossary' collection
    const db = client.db('Training');
    const collection = db.collection('mongodb_glossary');

    // Insert a document
    const doc = {
      term: 'document',
      definition: 'a document contains the data in the form of key value pairs.'
    };
    const result = await collection.insertOne(doc);
    console.log(`Inserted document ID: ${result.insertedId}`);

    // Retrieve and log all documents
    const documents = await collection.find({}).toArray();
    console.log('Documents in collection:', documents);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

// Run the script
main();
