require("dotenv").config();
 
const express = require("express");
const {
  DynamoDBClient
} = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient, PutCommand, GetCommand,
  ScanCommand, UpdateCommand, DeleteCommand
} = require("@aws-sdk/lib-dynamodb");
 
const app = express();
app.use(express.json());
app.use(express.static("public"));
 
const region = process.env.AWS_REGION;
const tableName = process.env.DDB_TABLE;
 
// Local: SDK reads the selected AWS profile. EC2: SDK uses its instance role.
const rawClient = new DynamoDBClient({ region });
const db = DynamoDBDocumentClient.from(rawClient);
 
app.post("/api/students", async (req, res) => {
  try {
    const { studentId, name, email, course, year } = req.body;
    if (!studentId || !name || !email) {
      return res.status(400).json({ message: "studentId, name and email are required." });
    }
    const item = {
      studentId: String(studentId),
      name: String(name),
      email: String(email),
      course: course || "",
      year: year ? Number(year) : null,
      createdAt: new Date().toISOString()
    };
    await db.send(new PutCommand({
      TableName: tableName,
      Item: item,
      ConditionExpression: "attribute_not_exists(studentId)"
    }));
    res.status(201).json({ message: "Student created", student: item });
  } catch (err) {
    console.error("Create failed:", err);
    if (err.name === "ConditionalCheckFailedException") {
      return res.status(409).json({ message: "That studentId already exists." });
    }
    res.status(500).json({ message: "Could not create student." });
  }
});
 
app.get("/api/students/:id", async (req, res) => {
  try {
    const result = await db.send(new GetCommand({
      TableName: tableName,
      Key: { studentId: req.params.id }
    }));
    if (!result.Item) return res.status(404).json({ message: "Student not found." });
    res.json(result.Item);
  } catch (err) {
    console.error("Get failed:", err);
    res.status(500).json({ message: "Could not retrieve student." });
  }
});
 
app.get("/api/students", async (req, res) => {
  try {
    const result = await db.send(new ScanCommand({ TableName: tableName }));
    res.json(result.Items || []);
  } catch (err) {
    console.error("List failed:", err);
    res.status(500).json({ message: "Could not list students." });
  }
});
 
app.put("/api/students/:id", async (req, res) => {
  try {
    const { name, email, course, year } = req.body;
    const result = await db.send(new UpdateCommand({
      TableName: tableName,
      Key: { studentId: req.params.id },
      UpdateExpression: "SET #n = :name, email = :email, course = :course, #y = :year",
      ExpressionAttributeNames: { "#n": "name", "#y": "year" },
      ExpressionAttributeValues: {
        ":name": name, ":email": email, ":course": course || "",
        ":year": year === undefined ? null : Number(year)
      },
      ConditionExpression: "attribute_exists(studentId)",
      ReturnValues: "ALL_NEW"
    }));
    res.json({ message: "Student updated", student: result.Attributes });
  } catch (err) {
    console.error("Update failed:", err);
    if (err.name === "ConditionalCheckFailedException") {
      return res.status(404).json({ message: "Student not found." });
    }
    res.status(500).json({ message: "Could not update student." });
  }
});
 
app.delete("/api/students/:id", async (req, res) => {
  try {
    await db.send(new DeleteCommand({
      TableName: tableName,
      Key: { studentId: req.params.id },
      ConditionExpression: "attribute_exists(studentId)"
    }));
    res.json({ message: "Student deleted" });
  } catch (err) {
    console.error("Delete failed:", err);
    if (err.name === "ConditionalCheckFailedException") {
      return res.status(404).json({ message: "Student not found." });
    }
    res.status(500).json({ message: "Could not delete student." });
  }
});
 
const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => console.log(`Student Manager running on port ${port}`));
