import React, { useState, useEffect } from 'react' // 1. Added imports
import { useParams, Link, useNavigate } from 'react-router-dom'

function ViewStory() {
  const { id, tot } = useParams();
  const [story, setStory] = useState(null); // 2. Fixed capitalization
  const navigate = useNavigate();

  // --- Effect 1: Validation ---
  useEffect(() => {
    const currentId = Number(id);
    const total = Number(tot);

    // 5. Moved navigation inside useEffect to prevent render errors
    if (currentId > total || currentId <= 0) {
      navigate('/');
    }
  }, [id, tot, navigate]);

  // --- Effect 2: Fetching Data ---
  useEffect(() => {
    // 3. Use backticks (`) and correct endpoint 'stories'
    fetch(`http://localhost:3000/stories/${id}?_expand=user`) 
      .then(data => data.json())
      .then(data => setStory(data))
      .catch(err => console.log(err))
  }, [id]);

  // 4. Loading State: Return early to prevent crashes
  if (!story) {
    return <div className="text-white p-5">Loading Story...</div>;
  }

  return (
    <div className="vh-100 d-flex flex-column bg-black text-white">
      
      {/* Header: Username */}
      <div className="p-3 d-flex align-items-center">
         <img 
            src={story.user?.profilePic || "https://placehold.co/50"} 
            className="rounded-circle me-2" 
            style={{width: '40px', height: '40px'}} 
            alt="profile"
         />
         <span className="fw-bold">{story.user?.username}</span>
      </div>

      {/* Main Body: Image and Navigation Arrows */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-between px-3">
          
          {/* Left Arrow (Previous) */}
          {/* 6. Use Backticks (`) and remove localhost domain */}
          <Link to={`/story/${Number(id) - 1}/${tot}`} className="text-white fs-1">
             <i className="bi bi-arrow-left-circle"></i>
          </Link>

          {/* Story Image */}
          <img 
             src={story.image} 
             alt="story" 
             style={{ maxHeight: '80vh', maxWidth: '80%' }} // Keeps image responsive
          />

          {/* Right Arrow (Next) */}
          {/* 7. Fixed $(tot) to ${tot} */}
          <Link to={`/story/${Number(id) + 1}/${tot}`} className="text-white fs-1">
             <i className="bi bi-arrow-right-circle"></i>
          </Link>

      </div>
    </div>
  )
}

export default ViewStory