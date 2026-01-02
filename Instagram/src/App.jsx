import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'         
import Suggestions from './Suggestions' 

function App() {
  return (
    <div className="d-flex vh-100">
      
      {/* Sidebar: Force 20% width */}
      <div style={{ width: '20%' }}>
        <Sidebar />
      </div>

      {/* Feed: 50% width (Standard Bootstrap class works here) */}
      <div className="w-50 ">
        <Feed />
      </div>

      {/* Suggestions: Force 30% width */}
      <div style={{ width: '30%' }}>
        <Suggestions /> 
      </div>
      
    </div>
  )
}

export default App