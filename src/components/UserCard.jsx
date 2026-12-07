import axios from "axios"
import { BASE_URL } from '../utils/constants'
import { useDispatch } from "react-redux"
import { removeFeed } from "../slice/feedSlice"

export default function UserCard({user}) {
    const dispatch = useDispatch()
    const {_id, firstName , lastName , bio , gender , photoUrl} = user
    const handleSendRequest = async (status , userId) =>{
        try{
            const res = await axios.post(BASE_URL + '/request/send/' + status +'/'+ userId , {}, {
                withCredentials: true,
            })
            dispatch(removeFeed(_id))

        }catch(err){
            console.log(err.message)
        }
    }


  return (
    <section className="userCard-wrapper  flex justify-center pt-18">
        <div className="card  w-96 bg-base-300 shadow-sm px-4 py-4">
            <figure>
                <img className="w-50"
                src="/userProfile.png"
                alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{`${firstName}  ${lastName}`}</h2>
                <p>{bio}</p>
                <span>Gender : {gender}</span>
                <div className="card-actions justify-center mt-4">
                <button onClick={()=> handleSendRequest('ignored' , _id)} className="btn btn-primary">ignore</button>
                <button onClick={()=> handleSendRequest('interested' , _id)} className="btn btn-secondary">intrested</button>
                </div>
            </div>
            </div>
    </section>
  )
}
