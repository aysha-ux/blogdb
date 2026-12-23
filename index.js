require('dotenv').config()
require('./config/db')

const express = require('express')
const cors = require('cors')
const routes = require('./routes/allRoutes')
const { notFound, errorHandler } = require('./middlewares/errorMiddleware')

const server = express()

server.use(cors())
server.use(express.json())
server.use(routes)

server.use(notFound)
server.use(errorHandler)

const PORT = process.env.PORT || 3000
server.listen(PORT, () => console.log(`Server started on ${PORT}`))