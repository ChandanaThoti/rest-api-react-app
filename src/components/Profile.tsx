import useUser from "../hooks/useUser";
const Profile = () => {
     const {user}=useUser();

    const firstUser=user ? user[0] : null;
    return (<div>
  <h3>Hello {firstUser ? firstUser.email : "Guest"} </h3>
  

    </div>)
}

export default Profile;