import { db } from "../../DB/connectionDB.js";


export const createCapped = async (req, res) => {
  try {
    
    const data = req.body; 

    const result = await db.createCollection("logs" ,{ capped: true, size: 100000 });

    return res.status(201).json({ ok:1 });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const addLog  = async (req, res) => {
  try {
    const data = req.body
     const result = await db.collection("logs").insertOne(data)
       return res.status(201).json({ acknowledged: true, insertedIds:result.insertedId });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};