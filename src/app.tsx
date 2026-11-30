
import { useState } from 'preact/hooks'

export function App() {
  const [active, setActive] = useState('Dashboard')
  const [listening, setListening] = useState(false)

  const menu = ['Dashboard', 'Udhaar', 'Stock', 'Sales']

  return (
    <div class="min-h-screen bg-gray-100 text-gray-800">
      <header class="bg-green-800 text-white p-5">
        <h1 class="text-2xl font-bold">BolKhata</h1>
        <p class="text-green-100 text-sm">Speak + Ledger</p>
      </header>

      <main class="max-w-6xl mx-auto p-5">

        <h2 class="text-2xl font-bold mb-5">
          {active}
        </h2>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

          {[
            ['Today Sales', '₹0'],
            ['Total Udhaar', '₹0'],
            ['Stock Items', '0'],
            ['Transactions', '0']
          ].map(([title, value]) => (
            <div class="bg-white rounded-xl p-5 shadow-sm">
              <p class="text-gray-500 text-sm">{title}</p>
              <h3 class="text-2xl font-bold mt-2">{value}</h3>
            </div>
          ))}

        </div>

        <div class="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h3 class="font-bold text-lg mb-3">
            Voice Assistant
          </h3>

          <button
            onClick={() => setListening(!listening)}
            class="w-full bg-green-700 hover:bg-green-800 text-white rounded-xl p-6 text-xl font-bold"
          >
            {listening ? 'Listening...' : '🎙 Hold to Speak'}
          </button>

          <p class="text-gray-500 text-center mt-3 text-sm">
            {listening
              ? 'Voice interface demo is active'
              : 'Tap to try the voice interface'}
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {menu.map(item => (
            <button
              onClick={() => {
                setActive(item)
                setListening(false)
              }}
              class={`p-4 rounded-xl font-semibold ${
                active === item
                  ? 'bg-green-700 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6 mt-6">
          {active === 'Dashboard' && (
            <>
              <h3 class="font-bold text-lg">Welcome to BolKhata</h3>
              <p class="text-gray-500 mt-2">
                Manage your shop sales, customer credit and stock
                from one simple application.
              </p>
            </>
          )}

          {active === 'Udhaar' && (
            <>
              <h3 class="font-bold text-lg">Customer Credit</h3>
              <p class="text-gray-500 mt-2">
                Customer credit records will appear here.
              </p>
            </>
          )}

          {active === 'Stock' && (
            <>
              <h3 class="font-bold text-lg">Inventory</h3>
              <p class="text-gray-500 mt-2">
                Your shop products and quantities will appear here.
              </p>
            </>
          )}

          {active === 'Sales' && (
            <>
              <h3 class="font-bold text-lg">Sales Records</h3>
              <p class="text-gray-500 mt-2">
                Your daily sales records will appear here.
              </p>
            </>
          )}
        </div>

      </main>
    </div>
  )
}
