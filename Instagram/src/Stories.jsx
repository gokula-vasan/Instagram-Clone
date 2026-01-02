import React, { useState, useEffect } from 'react' 
import { useNavigate } from 'react-router-dom';

function Stories() {
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/stories?_expand=user')
      .then(data => data.json())
      .then(data => {
        console.log("Stories Data:", data); 
        setStories(data);
      })
      .catch(err => console.log(err))
  }, []);
  
  const tot = stories.length;

  return (
    <div className="d-flex gap-3 p-3 overflow-auto">
      
      {stories.length > 0 ? (
        stories.map((story) => (
          <div 
            key={story.id} 
            className="d-flex flex-column align-items-center"
            style={{ cursor: 'pointer', minWidth: '60px' }} 
            onClick={() => navigate(`/story/${story.id}/${tot}`)} 
          >
            
            <div className="gradient-border">
              <img 
                 // PRIMARY SOURCE
                 src={story.user?.profilePic || "https://placehold.co/60"} 
                 alt="story" 
                 className="rounded-circle border border-danger border-2 p-1"
                 style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                 // FALLBACK: If the image link is broken, switch to a placeholder
                 onError={(e) => {e.target.src = "https://placehold.co/60?text=?"}}
              />
            </div>
            
            <p className="text-truncate mt-1 text-dark fw-bold" 
               style={{ width: "70px", fontSize: "12px", textAlign: "center" }}> 
               {story.user?.username || "User"} 
            </p>
          
          </div>
        ))
      ) : (
        <p>Loading Stories...</p>
      )}
    </div>
  )
}

export default Stories