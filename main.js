const { Client } = require('pg')

const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 5433,
    password: "lizalachtar12",
    database: "cafe_Db"
})

con.connect()
    .then(() => {
        console.log("Connected to PostgreSQL")
    })
    .catch((err) => {
        console.error("Connection error:", err)
    })