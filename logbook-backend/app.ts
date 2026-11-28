import express from 'express';
import "dotenv/config"
import { connectToMongoDB } from './objects/mongo';
import morgan from "morgan"

const app = express()
app.use(morgan("dev"))

const PORT = process.env.PORT ?? 3000

app.get('/', (request, response) => {
    response.send("Hello!")
})


async function start() {
    if(await connectToMongoDB()) {
        app.listen(PORT, () => {
            console.log(`Server is Listening on ${PORT}`)
        })
    }
}
await start()