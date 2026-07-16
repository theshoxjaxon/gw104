import React from 'react'
import user from "../assets/user.png";

const Profile = () => {
    return (
        <div className='card'>
            <div className='box'>
                <span className='img'><img src={user} alt="user" width={200} height={200} /></span>
                <h1>Shoxjaxon (Sean) Jones</h1>
                <p>Full Stack Developer</p>
                <button>Click Me</button>
            </div>
        </div>
    )
}

export default Profile