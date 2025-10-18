import React from 'react';

const ProfileWelcome = () => {
  const currentDate = new Date();
  const options = { 
    weekday: 'short', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  };
  const formattedDate = currentDate.toLocaleDateString('en-US', options);

  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Welcome, Karim
      </h1>
      <p className="text-gray-500 text-lg">
        {formattedDate}
      </p>
    </div>
  );
};

export default ProfileWelcome;
