import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import mongoose from 'mongoose';
import ExpressMongoSanitize from 'express-mongo-sanitize';
import protect from './middleware/authMiddleware.js';


import authRoute from './route/authRoute.js';
import quotationRoute from './route/quotationRoute.js';
import paysheetRoute from './route/paysheetRoute.js'
import companyRoute from './route/companyRoute.js'
import invoiceRoute from './route/invoiceRoute.js'

dotenv.config();
const port = process.env.PORT || 3000;

const app = express();


app.use(helmet())
//app.use(ExpressMongoSanitize())
app.use(cors({
    origin: [
        process.env.ADMIN_URL,
        process.env.CLIENT_URL,
        'http://localhost:5174',
    'http://localhost:5173',
    'http://192.168.8.103:5174',
    'http://192.168.8.103:5173',
    ],
    credentials:true,
    methods:["GET", "POST", "DELETE", "PUT"]
}))

app.use(cookieParser())
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api/v1/auth', authRoute);
app.use('/api/v1/quotation', quotationRoute);
app.use('/api/v1/paysheet', paysheetRoute)
app.use('/api/v1/invoice', invoiceRoute)
app.use('/api/v1/company', companyRoute)

app.get('/api/v1/check-internet',protect, (req, res)=>{
    return res.status(200).json({msg:"internet is working"})
})

app.get('/api/v1/health', (req, res)=>{
    return res.status(200).json({msg:"healthy"})
})

// not found middleware
app.use((req, res, next) => {
  res.status(404).send('404 - Route Not Found');
});


// error middleware
app.use((err, req, res, next)=>{
    console.log(err)
    res.status(500).json({msg:"Internal Server Error"});
})

const startApp = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to MongoDB");
        app.listen(port, '0.0.0.0',()=>{
        console.log(`Server is running on port ${port}...`);
})
        
    } catch(err){
        console.log(err);
    }
}
startApp();
