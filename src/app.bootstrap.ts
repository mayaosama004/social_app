import express, { Request, Response, NextFunction, Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from "express-rate-limit";
import { AppError, GlobalErrorHandling } from './common/utils/globalErorrHandling.js';
import authRouter from './modules/auth/auth.controller.js';
import { PORT } from './config/config.service.js';
import connectionDB from './DB/connectionDB.js';
import  RedisService  from './DB/redis.connection.js';

const app = express()
const port = Number(process.env.PORT) || 3000;
const limiter =rateLimit({

    windowMs:60*5*1000,
    limit:20,
    message:{
        success:false,
        message:"Too many Request, Game Over... "
    }

})

const bootstrap= async ()=>{

    app.use(express.json(), cors(), helmet(), limiter)

    await connectionDB();
    await RedisService.connect()

app.get('/', (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({message:"Hello on my App..."})
})
    
    app.use('/auth',authRouter)


    app.use("{/*demo}",(req: Request, res: Response, next: NextFunction) => {

        throw new AppError(`Url:${req.originalUrl} with method:${req.method} not found`,404);
        
    //res.status(404).json({message:`Url:${req.originalUrl} with method:${req.method} not found`})
})


    app.use(GlobalErrorHandling)

app.listen(port, () => console.log(`Example app listening on port ${port}!`))

}

export default bootstrap;