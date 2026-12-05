const express = require("express");
const {MongoClient, ObjectId} = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const client = new MongoClient(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017"
);

async function startserver() {
    try{
        await client.connect();

        const db = client.db("PetWellness");
        app.locals.pets = db.collection("pets");

    app.post("/api/pets", async (req, res) => {
        try{
            const pet = req.body;
            const result = await db.collection("pets").insertOne(pet);

            res.json({
                message: "Pet saved successfully!",
                id: result.insertedId
            });
        } catch (error) {
            res.status(500).json({message: "Error saving pet"});
        }
    });
app.get("/api/pets", async (req, res) => {
    try {
        const pets = await db.collection("pets").find().toArray();
        res.json(pets);
    } catch (error) {
        res.status(500).json({message: "Error retrieving pets"});
    }
});

app.delete("/api/pets/:id", async (req, res) => {
    try {
        const result = await db.collection("pets").deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({message: "Pet not found"});
        }

        res.json({message: "Pet deleted successfully!"});
    } catch (error) {
        res.status(500).json({message: "Error deleting pet"});
    }
});        
app.put("/api/pets/:id", async (req, res) => {
    try {
        const result = await db.collection("pets").updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({message: "Pet not found"});
        }

        res.json({message: "Pet updated successfully!"});
    } catch (error) {
        res.status(500).json({message: "Error updating pet"});
    }
});
// Save feeding schedule
app.post("/api/feeding", async (req, res) => {
    try {
        const result = await db.collection("feeding").insertOne(req.body);
        res.json({
            message: "Feeding schedule saved!",
            id: result.insertedId
        });
    } catch (error) {
        res.status(500).json({message: "Error saving schedule"});
    }
});

// Retrieve feeding schedules
app.get("/api/feeding", async (req, res) => {
    try {
        const feeding = await db.collection("feeding").find().toArray();
        res.json(feeding);
    } catch (error) {
        res.status(500).json({message: "Error retrieving schedules"});
    }
});

// Delete feeding schedule
app.delete("/api/feeding/:id", async (req, res) => {
    try {
        const result = await db.collection("feeding").deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({message: "Schedule not found"});
        }

        res.json({message: "Schedule deleted!"});
    } catch (error) {
        res.status(500).json({message: "Error deleting schedule"});
    }
});

// Update feeding schedule
app.put("/api/feeding/:id", async (req, res) => {
    try {
        const result = await db.collection("feeding").updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({message: "Schedule not found"});
        }

        res.json({message: "Schedule updated!"});
    } catch (error) {
        res.status(500).json({message: "Error updating schedule"});
    }
});
// Save medication
app.post("/api/medication", async (req, res) => {
    try {
        const result = await db.collection("medication").insertOne(req.body);
        res.json({message: "Medication saved!", id: result.insertedId});
    } catch (error) {
        res.status(500).json({message: "Error saving medication"});
    }
});

// Retrieve medications
app.get("/api/medication", async (req, res) => {
    try {
        const medications = await db.collection("medication").find().toArray();
        res.json(medications);
    } catch (error) {
        res.status(500).json({message: "Error retrieving medications"});
    }
});

// Update medication
app.put("/api/medication/:id", async (req, res) => {
    try {
        const result = await db.collection("medication").updateOne(
            {_id: new ObjectId(req.params.id)},
            {$set: req.body}
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({message: "Medication not found"});
        }

        res.json({message: "Medication updated!"});
    } catch (error) {
        res.status(500).json({message: "Error updating medication"});
    }
});

// Delete medication
app.delete("/api/medication/:id", async (req, res) => {
    try {
        const result = await db.collection("medication").deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({message: "Medication not found"});
        }

        res.json({message: "Medication deleted!"});
    } catch (error) {
        res.status(500).json({message: "Error deleting medication"});
    }
});
// Save appointment
app.post("/api/appointments", async (req, res) => {
    try {
        const result = await db.collection("appointments").insertOne(req.body);
        res.json({message: "Appointment saved!", id: result.insertedId});
    } catch (error) {
        res.status(500).json({message: "Error saving appointment"});
    }
});

// Retrieve appointments
app.get("/api/appointments", async (req, res) => {
    try {
        const appointments = await db.collection("appointments").find().toArray();
        res.json(appointments);
    } catch (error) {
        res.status(500).json({message: "Error retrieving appointments"});
    }
});

// Update appointment
app.put("/api/appointments/:id", async (req, res) => {
    try {
        const result = await db.collection("appointments").updateOne(
            {_id: new ObjectId(req.params.id)},
            {$set: req.body}
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({message: "Appointment not found"});
        }

        res.json({message: "Appointment updated!"});
    } catch (error) {
        res.status(500).json({message: "Error updating appointment"});
    }
});

// Delete appointment
app.delete("/api/appointments/:id", async (req, res) => {
    try {
        const result = await db.collection("appointments").deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({message: "Appointment not found"});
        }

        res.json({message: "Appointment deleted!"});
    } catch (error) {
        res.status(500).json({message: "Error deleting appointment"});
    }
});
console.log("Connected to PetWellness database!");

        app.listen(port, () => {
            console.log("Server running at http://localhost:" +port );
        });
    }catch (error) {
        console.error("Database connection failed:", error);
    }
}

startserver();