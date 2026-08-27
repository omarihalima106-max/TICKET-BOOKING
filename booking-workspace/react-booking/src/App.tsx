import { useState } from 'react'
import './App.css'

const routes = [
  { id: 'lagos-ibadan', from: 'Lagos', to: 'Ibadan', time: '08:30 AM', duration: '2h 15m', price: 850 },
  { id: 'abuja-kaduna', from: 'Abuja', to: 'Kaduna', time: '10:00 AM', duration: '2h 05m', price: 1200 },
  { id: 'enugu-onitsha', from: 'Enugu', to: 'Onitsha', time: '01:45 PM', duration: '1h 30m', price: 700 },
]

function App() {
  const [selectedRoute, setSelectedRoute] = useState(routes[0].id)
  const [passengers, setPassengers] = useState(1)
  const [booked, setBooked] = useState(false)
  const route = routes.find((item) => item.id === selectedRoute) ?? routes[0]
  const total = route.price * passengers

  return (
    <main>
      <header className="topbar"><div className="brand"><span className="brand-mark">↗</span> Go<span>Swift</span></div><span className="help">Need help? <b>0800-GOSWIFT</b></span></header>
      <section className="intro"><div><p className="eyebrow">YOUR JOURNEY STARTS HERE</p><h1>Move freely.<br /><em>Arrive happy.</em></h1><p className="subcopy">Book comfortable, reliable rides across Nigeria in a few simple steps.</p></div><div className="route-art" aria-hidden="true"><div className="sun"></div><div className="road"></div><span className="pin pin-one">●</span><span className="pin pin-two">●</span><span className="route-line"></span></div></section>
      <section className="booking-grid">
        <div className="booking-panel">
          <div className="panel-heading"><div><p className="eyebrow">PLAN YOUR TRIP</p><h2>Where are you headed?</h2></div><span className="step">01 / 02</span></div>
          <label>ROUTE<select value={selectedRoute} onChange={(event) => { setSelectedRoute(event.target.value); setBooked(false) }}>{routes.map((item) => <option key={item.id} value={item.id}>{item.from} to {item.to}</option>)}</select></label>
          <div className="field-row"><label>TRAVEL DATE<input type="date" defaultValue="2026-09-05" /></label><label>PASSENGERS<div className="stepper"><button type="button" aria-label="Remove passenger" onClick={() => setPassengers(Math.max(1, passengers - 1))}>−</button><strong>{passengers}</strong><button type="button" aria-label="Add passenger" onClick={() => setPassengers(Math.min(8, passengers + 1))}>+</button></div></label></div>
          <div className="route-preview"><div><span className="station-dot"></span><strong>{route.from}</strong><small>Departure · {route.time}</small></div><span className="arrow">→</span><div className="align-right"><span className="station-dot arrival"></span><strong>{route.to}</strong><small>Arrival · {route.duration}</small></div></div>
          <button className="primary" type="button" onClick={() => setBooked(true)}>{booked ? 'Ticket reserved ✓' : 'Reserve my seat  →'}</button>
        </div>
        <aside className="summary"><p className="eyebrow">YOUR TICKET</p><h2>{route.from} <span>→</span> {route.to}</h2><div className="ticket-divider"></div><div className="summary-line"><span>Ticket type</span><b>Standard seat</b></div><div className="summary-line"><span>Passengers</span><b>{passengers} {passengers === 1 ? 'adult' : 'adults'}</b></div><div className="summary-line"><span>Fare per seat</span><b>₦{route.price.toLocaleString()}</b></div><div className="total"><span>Total fare</span><strong>₦{total.toLocaleString()}</strong></div>{booked && <p className="success">Your seat is held for 15 minutes. See you on the road.</p>}</aside>
      </section>
      <footer><span>© 2026 GoSwift Transit</span><span>Safe journeys, always.</span><span>Terms & support</span></footer>
    </main>
  )
}

export default App
