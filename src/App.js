import React, { useState } from 'react';
import ProfileCard from './components/ProfileCard';
function App() {

  const [showBio, setShowBio] = useState(false);

  const toggleBio = () => {
    setShowBio(!showBio);
  };
  return (
    <div className="App">
      <ProfileCard
        name="John Doe"
        image="https://plus.unsplash.com/premium_photo-1669613319370-27dfba7c6ce0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybCUyMGtpZHxlbnwwfHwwfHx8MA%3D%3D" 
        bio="React Developer with 2 years of experience."
        showBio={showBio}
        toggleBio={toggleBio}
      />
    </div>
  );
}

export default App;
