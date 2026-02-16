import dbConnect from './src/lib/db.js';
import Merchant from './src/models/Merchant.js';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
    try {
        console.log('Connecting to DB...');
        await dbConnect();
        console.log('Connected!');
        const count = await Merchant.countDocuments();
        console.log('Merchant count:', count);
        process.exit(0);
    } catch (err) {
        console.error('Connection failed:', err);
        process.exit(1);
    }
}

test();
