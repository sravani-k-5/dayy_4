import React from 'react';

function ProfileCard({ name, image, bio, showBio, toggleBio }) {

  return (
    <div className="profile-card">
      <img src={image} alt="Profile" className="profile-image" />
      <h2 className="profile-name">{name}</h2>
      {showBio && <p className="profile-bio">{bio}</p>}
      <button className="toggle-button" onClick={toggleBio}>
        {showBio ? 'Hide Bio' : 'Show Bio'}
      </button>
    </div>
  );
}

export default ProfileCard;
