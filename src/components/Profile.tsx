import { useEffect, useState } from "react";

const Profile = () => {
   const [name,setName]=useState()
   useEffect(()=>{
    const fetchUser = async () => {
    try {
      const response = await fetch('http://localhost:3000/users/1');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();    
      setName(data.name)
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };
  fetchUser()
   },[])
    return (
    <div>
      <h3>Hello {name}</h3>
      <h5>This is Profile</h5>
    </div>
    )
}

export default Profile;