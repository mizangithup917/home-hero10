const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors())
app.use(express.json())

const uri = "mongodb+srv://hero10-service:RKj353QuLtGLclnT@cluster0.tqvd6gu.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
  res.send('home hero server is running')
})

async function run() {
  try {
    await client.connect();

    const db = client.db('hero10_service');
    const serviceCollection = db.collection('services');

    // app.post('/services', async (req, res) =>{
    //       const newService = req.body;
    //       const result =await serviceCollection.insertOne(newService);
    //       res.send(result);
    // })

    // --------------------------------

    // ========== CREATE (POST) ==========
    app.post('/services', async (req, res) => {
      try {
        const service = req.body;
        const result = await servicesCollection.insertOne(service);
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: error.message });
      }
    });

    // ========== READ (GET All) ==========
    app.get('/services', async (req, res) => {
      try {
        const result = await servicesCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: error.message });
      }
    });

    // ========== READ (GET One by ID) ==========
    app.get('/services/:id', async (req, res) => {
      try {
        const id = req.params.id;
        const result = await servicesCollection.findOne({ _id: new ObjectId(id) });
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: error.message });
      }
    });

    // ========== UPDATE (PUT) ==========
    app.put('/services/:id', async (req, res) => {
      try {
        const id = req.params.id;
        const updatedData = req.body;

        const result = await servicesCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updatedData }
        );

        res.send(result);
      } catch (error) {
        res.status(500).send({ error: error.message });
      }
    });

    // ========== DELETE ==========
    app.delete('/services/:id', async (req, res) => {
      try {
        const id = req.params.id;

        const result = await servicesCollection.deleteOne({
          _id: new ObjectId(id),
        });

        res.send(result);
      } catch (error) {
        res.status(500).send({ error: error.message });
      }
    });

    // Root route
    app.get('/', (req, res) => {
      res.send("House Service API is Running...");
    });

    // Start Server
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });

  } catch (error) {
    console.error(error);
  }
}

//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {

//     await client.close();
//   }
// }
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Home hero server in running on port ${port}`)
})
