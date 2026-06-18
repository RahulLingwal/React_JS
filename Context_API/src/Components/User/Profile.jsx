import React from "react";
import "./User.css";
import { useContext } from "react";
import UserContext from "../../Context/Context";

function Profile() {
  const { user } = useContext(UserContext);

  if (!user)
    return (
      <div className="profile-cont">
        <div className="profile-text">Please login</div>
      </div>
    );

  return (
    <div className="profile-cont">
      <div className="profile-text">Welcome {user.username}</div>
    </div>
  );
}

export default Profile;
