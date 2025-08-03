import React, { useState } from "react";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Card from "./Components/Card";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [usersData, setUsersData] = useState([]);

  return (
    <div className="flex min-h-screen bg-gray-100 p-8 gap-6">
      {toggle ? (
        <Login setToggle={setToggle} usersData={usersData} />
      ) : (
        <Register
          usersData={usersData}
          setUsersData={setUsersData}
          setToggle={setToggle}
        />
      )}
      
      <div className="w-1/2 bg-white p-4 rounded shadow overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Registered Users</h2>
        {/*usersData.map((item, index) => {
          return <Card user={registeredUser} item={item} key={index} />;
        })*/}
        {usersData.length === 0 ? (
          <p className="text-gray-500">No users registered yet.</p>
        ) : (
          usersData.map((user, index) => <Card key={index} user={user} />)
        )}
      </div>
    </div>
  )
}

export default App;
