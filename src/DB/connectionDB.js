import { MongoClient } from 'mongodb';


const client = new MongoClient('mongodb://localhost:27017');


export const db = client.db("library");


export const checkConnectionDB = async()=> {
    try {
        await client.connect();
        console.log('Connected successfully to server ✅');
    } catch (error) {
        console.log('Connection Failed ❌' , error);
        
    }
}