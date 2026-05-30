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
    console.log('Successfully connected to MongoDB server.');

    // Access the 'Training' database and select 'mongodb_glossary' collection.
    const db = client.db('Training');
    const collection = db.collection('mongodb_glossary');

    // Insert the following documents
    const docs = [
      { database: 'a database contains collections' },
      { collection: 'a collection stores the documents' },
      { document: 'a document contains the data in the form of key value pairs.' }
    ];
    const result = await collection.insertMany(docs);
    console.log(`Inserted documents: ${result.insertedCount}`);

    // Retrieve and log all documents
    const documents = await collection.find({}).toArray();
    console.log('Documents in mongodb_glossary collection:', documents);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
    console.log('Connection closed.');
  }
}

// Run the script
main();
