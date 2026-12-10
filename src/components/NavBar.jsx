import { useDispatch, useSelector } from "react-redux"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { removeUser } from "../slice/userSlice"
import { clearFeed } from "../slice/feedSlice"   // add this
import axios from "axios"
import { BASE_URL } from "../utils/constants"


export default function NavBar() {
    const user = useSelector((store) => store.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const closeMenu = () => document.activeElement?.blur()
    const handleLogout = async () => {
    try {
        await axios.post(BASE_URL + '/logout', {}, { withCredentials: true })
        dispatch(removeUser())
        dispatch(clearFeed())
        return navigate('/login')
    } catch (err) {
        console.log(err.message)
    }
}
  return (
    <section className="nav-wrapper bg-base-300 shadow-sm px-4">
     <div className="navbar">
        <div className="flex-1">
            <Link to="/" className="logo">
                <img src="/dev-tinder.png" alt="DevTinder" width=' 60px' />
            </Link>
        </div>
        {user && <div className="flex gap-2">
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                     
                    <div className="w-10 rounded-full">
                    <img alt="Profile" src={user.photoUrl || "/userProfile.png"} />
                    </div>
                   
                </div>
                <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li><Link to="/profile" onClick={closeMenu}>Profile</Link></li>
                    <li><Link to="/connections" onClick={closeMenu}>Connections</Link></li>
                    <li><Link to="/requests" onClick={closeMenu}>Requests</Link></li>
                    <li><a onClick={() => { closeMenu(); handleLogout() }}>Logout</a></li>
                </ul>
                </div>
            </div> 
            }
        </div>
    </section>
  )
}
