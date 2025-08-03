import React from 'react'

const Card = ({user}) => {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <div className="bg-white shadow p-6 rounded-md">
         <h2 className="text-xl font-bold mb-2">User Details</h2>
        <p>Name: {user.username}</p>
        <p>Email: {user.email}</p>
        <p>Mobile: {user.mobile}</p>
      </div>
    </div>
  );
}

export default Card