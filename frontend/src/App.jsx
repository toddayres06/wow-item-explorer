import { useEffect, useState } from 'react'

function App() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState("")

  useEffect(() => {
    // Health Check
    fetch(`${import.meta.env.VITE_API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
  // Fetch example Items
    fetch(`${import.meta.env.VITE_API_URL}/api/items`)
      .then((res) => res.json())
      .then((data) => setItems(data))
}, [])

return (
  <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
    <h1>WoW Items App</h1>
    <p>Backend Status: {status}</p>
    <h2>Items:</h2>
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} ({item.type})
        </li>
      ))}
    </ul>
  </div>
)
}

export default App