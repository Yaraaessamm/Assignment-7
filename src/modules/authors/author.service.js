import { db } from "../../DB/connectionDB.js";


export const createAuthorsCollection = async (req, res) => {
  try {
     const data = req.body; 

    const result = await db.collection("authors").insertOne(data);

 return res.status(201).json({ acknowledged: true, insertedIds:result.insertedId });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};