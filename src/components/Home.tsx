import useUser from "../hooks/useUser";

const Home =()=>{
    const {user}=useUser();
  
    const firstUser=user ? user[0] : null;
    console.log("user",user)
    console.log("first user",firstUser)
    return(
        <div>
            <center>
                Hello {firstUser ? firstUser.name : "Guest"} This is Home 
            </center>
        </div>
    )
}

export default Home;