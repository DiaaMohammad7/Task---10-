import 'dotenv/config';
import { createServer } from 'node:http';
import app from './app.js';
import { connectDB } from './config/db.js';
import { setupSocket } from './config/socket.js';
async function main(){
 for(const key of ['MONGO_URI','CLOUDINARY_CLOUD_NAME','CLOUDINARY_API_KEY','CLOUDINARY_API_SECRET']) if(!process.env[key]) throw new Error(`Missing ${key}`);
 await connectDB(); const server=createServer(app); app.set('io',setupSocket(server));
 const port=Number(process.env.PORT||3000); server.listen(port,()=>console.log(`http://localhost:${port}`));
}
main().catch(e=>{console.error(e.message);process.exit(1);});
