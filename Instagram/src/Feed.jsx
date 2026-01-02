import React from 'react'
import Stories from './Stories'
import Posts from './Posts'

function Feed() {
  return (
    // Added 'd-flex flex-column' to stack them neatly
    <div className="d-flex flex-column gap-3">
      
      {/* 1. Stories Section */}
      <div><Stories/></div>
      
      {/* 2. Posts Section */}
      <div><Posts/></div>
    </div>
  )
}

export default Feed