import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom' // 1. Import Navigate

function Suggestions() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  
  // 2. Initialize Navigate
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/profile')
      .then(data => data.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err))

    fetch('http://localhost:3000/suggestions')
      .then(data => data.json())
      .then(data => setSuggestions(data))
      .catch(err => console.log(err))
  }, []);

  // 3. Logic for the "Switch" Button
  const handleSwitch = () => {
    const confirmSwitch = window.confirm("Do you want to switch accounts?");
    if (confirmSwitch) {
        // Logic to clear user session would go here
        alert("Logged out successfully.");
        navigate('/'); // Redirects to Home (or change to '/login')
    }
  }

  const handleFollow = (user) => {
    const newFollower = { ...user };
    delete newFollower.id; 

    axios.post('http://localhost:3000/followers', newFollower)
      .then(() => {
          alert("Followed Successfully");
          setSuggestions(suggestions.filter(u => u.id !== user.id));
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="d-flex flex-column gap-3 p-3 mt-3">
      
      {/* --- Section 1: My Profile --- */}
      {profile ? (
        <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
                <img 
                    src={profile.profilePic} 
                    alt="profile" 
                    className="rounded-circle me-3"
                    style={{width: '50px', height: '50px', objectFit: 'cover'}}    
                />
                <div>
                    <h6 className="fw-bold mb-0">{profile.username}</h6>
                    <small className="text-muted">{profile.name}</small>
                </div>
            </div>
            
            {/* 4. Added onClick handler to the Switch button */}
            <button 
                className="btn text-primary fw-bold btn-sm"
                onClick={handleSwitch}
            >
                Switch
            </button>

        </div>
      ) : (
         <p>Loading Profile...</p>
      )}

      {/* --- Section 2: Suggestions Header --- */}
      <div className="d-flex justify-content-between mt-2">
         <span className="text-muted fw-bold">Suggested for you</span>
         <span className="fw-bold" style={{fontSize: '12px', cursor: 'pointer'}}>See All</span>
      </div>

      {/* --- Section 3: Suggestions List --- */}
      {suggestions.map((user) => (
          <div key={user.id} className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center">
                  <img 
                      src={user.profilePic} 
                      alt="suggestion" 
                      className="rounded-circle me-3"
                      style={{width: '35px', height: '35px', objectFit: 'cover'}}
                  />
                  <div>
                      <h6 className="fw-bold mb-0" style={{fontSize: '14px'}}>{user.username}</h6>
                      <small className="text-muted" style={{fontSize: '12px'}}>New to Instagram</small>
                  </div>
              </div>
              <button 
                  className="btn text-primary fw-bold btn-sm" 
                  onClick={() => handleFollow(user)} 
                  style={{fontSize: '12px'}}
              >
                  Follow
              </button>
          </div>
      ))}

    </div>
  )
}

export default Suggestions