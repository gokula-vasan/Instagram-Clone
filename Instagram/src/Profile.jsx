import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Profile() {
  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [unfollowed, setUnfollowed] = useState(0);

  // 1. Fetch Data (Profile AND Followers)
  useEffect(() => {
    // Fetch Profile
    axios.get('http://localhost:3000/profile')
      .then(res => {
         setProfile(res.data); 
         console.log(res.data);
      })
      .catch(err => console.log(err));

    // Fetch Followers (FIX 1: Closed the syntax correctly)
    axios.get('http://localhost:3000/followers')
      .then(res => {
         setFollowers(res.data); 
      })
      .catch(err => console.log(err));
      
  }, [unfollowed]); // Re-run this when 'unfollowed' changes

  // 2. Handle Input Changes
  function handleOnChange(e) {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // 3. Handle Update (Save Profile)
  function handleUpdate() {
      axios.put('http://localhost:3000/profile', profile)
        .then(() => alert("Profile Updated Successfully!"))
        .catch(err => console.log(err));
  }

  // 4. Handle Unfollow (Delete Follower)
  const handleUnfollow = (id) => {
    axios.delete(`http://localhost:3000/followers/${id}`)
    .then(() => {
        alert("Unfollowed Successfully");
        // Update state to trigger useEffect re-fetch
        setUnfollowed(prev => prev + 1); 
    })
    .catch(err => console.log(err));
  }

  return (
    <div className="container mt-5">
      
      {/* --- SECTION 1: USER PROFILE --- */}
      {profile ? (
        <div className="card p-4 shadow-sm mx-auto mb-4" style={{ maxWidth: '500px' }}>
          
          <div className="text-center mb-4">
             <img 
                src={profile.profilePic} 
                className="rounded-circle border" 
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                alt="Profile"
             />
             <h3 className="mt-2">{profile.username}</h3>
          </div>
      
          <label className="form-label fw-bold">Username</label>
          <input 
             type="text" 
             name="username"
             value={profile.username}
             className="form-control mb-3"
             onChange={handleOnChange}
          />

          <label className="form-label fw-bold">Image URL</label>
          <input 
             type="text" 
             name="profilePic" 
             value={profile.profilePic}
             className="form-control mb-4"
             onChange={handleOnChange}
          />

          <button onClick={handleUpdate} className="btn btn-primary w-100">
             Update Profile
          </button>
        </div>
      ) : (
        <div className="text-center mt-5">Loading Profile...</div>
      )}
     
     {/* --- SECTION 2: FOLLOWERS LIST --- */}
     <div className="card p-3 mx-auto shadow-sm" style={{ maxWidth: '500px' }}>
        <h5 className="fw-bold mb-3">Followers</h5>
        
        {followers.length > 0 ? (
          // FIX 2: Used ( ) for map, not { }
          followers.map((follower) => (
            <div key={follower.id} className='d-flex align-items-center my-2 border-bottom pb-2'>
              <img 
                  src={follower.profilePic} 
                  alt="follower"
                  className="rounded-circle me-3"
                  style={{ width: '40px', height: '40px', objectFit: 'cover'}} 
              />
              <span className="fw-bold">{follower.username}</span>
             
              <button 
                  className="btn btn-sm btn-outline-danger ms-auto" 
                  onClick={() => handleUnfollow(follower.id)}
              >
                  Unfollow
              </button>
            </div>
          ))
        ) : (
          <div>No followers found.</div>
        )}
     </div>

    </div>
  )
}

export default Profile