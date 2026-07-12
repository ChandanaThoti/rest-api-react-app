import { useEffect, useState } from "react";
import { User } from "../userType";

const useUser=()=>{
    const [user,setUser]=useState<User[] >();
    const fetchUser = async () => {
    try {
      const response = await fetch('http://localhost:3000/users');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      console.log("fetched data",data)
      setUser(data);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };
    useEffect(()=>{
        fetchUser();
    },[])


   return{user, fetchUser}
}
export default useUser;