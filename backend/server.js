import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3006

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is running' })
})

app.get('/api/items', (req, res) => {
    const items = [
        {id: 1, name: "Short sword of ykesha", type: "weapon"},
        {id: 2, name: "Healing potion", type: "consumable"}
    ]
    res.json(items)
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})