import { db } from "../../DB/connectionDB.js";


//-1
export const createBooks = async (req, res) => {
  try {
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1,
              description: "title must be a non-empty string"
            }
          }
        }
      }
    });

    res.status(201).json({ ok: 1 });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


//-4
export const createBookIndex  = async (req, res) => {
  try {
   
     const result = await db.collection("books").createIndex({ title: 1 }); 

    return res.status(201).json({
      ok: 1,
      message: "Index created successfully on 'title' field",
      indexName: result
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-5
export const addBook  = async (req, res) => {
  try {
   
    const data = req.body
     const result = await db.collection("books").insertOne(data)

    return res.status(201).json({ acknowledged: true, insertedIds:result.insertedId });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


//-6
export const addBatch  = async (req, res) => {
  try {
    const data = req.body
     const result = await db.collection("books").insertMany(data)
     const insertedIds = {};
    for (const key in result.insertedIds) {
      insertedIds[key] = result.insertedIds[key].toString();
    }
    return res.status(201).json({ acknowledged: true, insertedIds:insertedIds});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


//-8
export const updateFutureBook  = async (req, res) => {
  try {
    const {title , year} =req.body
     const result = await db.collection("books").updateOne(
      { title: title },         
      { $set: { year: year } }
     )

    
    return res.status(201).json({ acknowledged:true ,modifiedCount:1, matchedCount:1});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


//-9
export const findByTitle  = async (req, res) => {
  try {
    const {title} =req.query
     const result = await db.collection("books").findOne({ title: title } )
    return res.status(201).json({ result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-10
export const findBetweenYears  = async (req, res) => {
  try {
    
    let {from , to} =req.query
    from = parseInt(from);
    to = parseInt(to);
     const result = await db.collection("books").find({ year: { $gte: from, $lte: to } }).toArray();
    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-11
export const findByGenre  = async (req, res) => {
  try {
    
    let {genres} =req.query
   
     const result = await db.collection("books").find({ genres: { $in:[genres] } }).toArray();
    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


//-12
export const skipLimit  = async (req, res) => {
  try {
     const result = await db.collection("books").find({}).sort({ year: -1 }).skip(2).limit(3).toArray();
    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-13
export const yearInteger  = async (req, res) => {
  try {
     const result = await db.collection("books").find({ year: { $type: "int" } }).toArray();

    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


//-14
export const excludeGenres  = async (req, res) => {
  try {
     const result = await db.collection("books").find({ genres: { $nin: ["Horror", "Science Fiction"] } }).toArray();

    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-15
export const deleteBeforeYear  = async (req, res) => {
  try {
     let {year} =req.query
     const result = await db.collection("books").deleteMany({year:{$lt:2000}})

    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-16
export const aggregate1  = async (req, res) => {
  try {
     let {year} =req.query
     const result = await db.collection("books").aggregate([{ $match: { year: { $gt: 2000 } } },{ $sort: { year: -1 } }]).toArray();


    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }}
  
  //-17
  export const aggregate2  = async (req, res) => {
  try {
     const result = await db.collection("books").aggregate([{ $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: { $ifNull: ["$author", "Unknown"] }, year: 1 } }  ]).toArray();

    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

    export const aggregate3  = async (req, res) => {
  try {
     const result = await db.collection("books").  aggregate([
      { $unwind: "$genres" },       
      { $project: { _id: 0,title: 1, genres: 1}}]).toArray();

    return res.status(201).json({ message:"done" ,  result});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//-18
export const aggregate4 = async (req, res) => {
  try {
    const result = await db.collection("books").aggregate([
      {
        $lookup: {
          from: "logs",        // collection التانية
          localField: "_id",   // _id بتاع الكتاب
          foreignField: "bookId", // موجود في logs
          as: "logs"
        }
      },
      {
        $project: {
          title: 1,
          author: 1,
          year: 1,
          genres: 1,
          logs: 1
        }
      }
    ]).toArray();

    return res.status(201).json({
      message: "done",
      result
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};