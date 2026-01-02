import React, { useState, useEffect } from 'react'

function Posts() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({}); 

  // 1. Fetch Posts AND Comments
  useEffect(() => {
    fetch('http://localhost:3000/posts?_expand=user&_embed=comments')
      .then(data => data.json())
      .then(data => {
        console.log("Posts Data:", data); 
        setPosts(data);
      })
      .catch(err => console.log(err))
  }, []);

  const handleInputChange = (postId, value) => {
    setCommentText(prev => ({
        ...prev,
        [postId]: value
    }));
  }

  // --- FIXED FUNCTION TO HANDLE COMMENTS ---
  const handlePostComment = (postId) => {
    const text = commentText[postId];
    if (!text) return; 

    const newComment = {
        postId: postId,
        username: "me", // Placeholder username
        text: text
    };

    // 1. Save to Database
    fetch('http://localhost:3000/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComment)
    })
    .then(res => res.json())
    .then(savedComment => {
        console.log("Comment Saved:", savedComment);

        // 2. Update React State (Instant visual update)
        setPosts(prevPosts => {
            return prevPosts.map(post => {
                if (post.id === postId) {
                    // Create a safe copy of existing comments or an empty array
                    const currentComments = post.comments ? post.comments : [];
                    return { 
                        ...post, 
                        comments: [...currentComments, savedComment] 
                    };
                }
                return post;
            });
        });

        // 3. Clear Input Box
        setCommentText(prev => ({ ...prev, [postId]: "" }));
    })
    .catch(err => console.log("Error posting comment:", err));
  }

  const handleLike = (postId) => {
      setPosts(prevPosts => {
          return prevPosts.map(post => {
              if (post.id === postId) {
                  return { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 };
              }
              return post;
          });
      });
  }

  return (
    <div className="d-flex flex-column align-items-center">
      {posts.length > 0 ? (
        <div style={{ width: '470px' }}> 
          {posts.map((post) => ( 
            <div className="card mb-3 border rounded bg-white" key={post.id}> 

              {/* Header */}
              <div className="d-flex align-items-center p-2">
                <img 
                   src={post.user?.profilePic || "https://placehold.co/50"} 
                   alt="profile" 
                   className="rounded-circle me-2 border"
                   style={{ width: '35px', height: '35px', objectFit: 'cover' }} 
                />
                <h6 className="m-0 fw-bold text-dark" style={{fontSize: '14px'}}>
                    {post.user?.username || "Unknown User"}
                </h6>
                <i className="bi bi-three-dots ms-auto"></i>
              </div>  

              {/* Image */}
              <img 
                  src={post.image} 
                  alt="post" 
                  className="w-100" 
                  style={{ objectFit: 'cover' }}
              />   

              {/* Footer */}
              <div className="p-3">
                  <div className="d-flex gap-3 fs-4 mb-2">
                    <i 
                        className={`bi ${post.isLiked ? 'bi-heart-fill text-danger' : 'bi-heart'}`} 
                        onClick={() => handleLike(post.id)}
                        style={{cursor: 'pointer'}}
                    ></i>
                    <i className="bi bi-chat hover-icon" style={{cursor: 'pointer'}}></i>
                    <i className="bi bi-send hover-icon" style={{cursor: 'pointer'}}></i>
                    <i className="bi bi-bookmark ms-auto hover-icon"></i>
                  </div>    

                  <div className="fw-bold mb-2 text-dark" style={{fontSize: '14px'}}>
                    {post.likes} likes
                  </div> 
                  
                  <p className="mb-2" style={{fontSize: '14px'}}>
                    <span className="fw-bold me-2">{post.user?.username}</span>
                    {post.caption}
                  </p>

                  {/* --- COMMENTS SECTION (Fixed Logic) --- */}
                  {post.comments && post.comments.length > 0 ? (
                      <div className="mb-2">
                          <div className="text-muted" style={{fontSize: '13px', cursor: 'pointer'}}>
                              View all {post.comments.length} comments
                          </div>
                          {/* Show the LATEST comment */}
                          <div style={{fontSize: '13px'}}>
                              <span className="fw-bold me-1">
                                  {post.comments[post.comments.length - 1].username}
                              </span>
                              {post.comments[post.comments.length - 1].text}
                          </div>
                      </div>
                  ) : (
                      <div className="mb-2 text-muted" style={{fontSize: '13px'}}>
                          No comments yet.
                      </div>
                  )}

                  {/* Input */}
                  <div className="d-flex align-items-center border-top pt-2 mt-2">
                      <input 
                          type="text" 
                          className="form-control border-0 p-0" 
                          placeholder="Add a comment..."
                          style={{fontSize: '14px', boxShadow: 'none'}}
                          value={commentText[post.id] || ""}
                          onChange={(e) => handleInputChange(post.id, e.target.value)}
                      />
                      {commentText[post.id] && (
                          <button 
                              className="btn btn-link text-primary text-decoration-none fw-bold p-0"
                              style={{fontSize: '13px'}}
                              onClick={() => handlePostComment(post.id)}
                          >
                              Post
                          </button>
                      )}
                  </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 text-center">Loading Posts...</div>
      )}
    </div>
  )
}

export default Posts