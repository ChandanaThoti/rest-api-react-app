import { useEffect, useState } from "react";

const Home = () => {
  const [email, setEmail] = useState()
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('http://localhost:3000/users/1');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setEmail(data.email)
      } catch (error) {
        console.error('Fetch error:', error);
      }
    };
    fetchUser()
  }, [])
  return (
    <div>
      <h3>Hello {email}</h3>
      <h5>This is Home</h5>
    </div>
  )
}

export default Home;