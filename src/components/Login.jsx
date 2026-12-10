import axios from 'axios';
import  { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addUser } from '../slice/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';

export default function Login() {
    const [emailId , setEmailId] = useState("");
    const [password , setPassword] = useState("");
    const [firstName , setFirstName] = useState("");
    const [lastName , setLastName] = useState("");
    const  [signupFlag , setSignupFlag] = useState(true)
    const [error , setError] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate()
   

    const loginHandler = async (e)=>{
         try{
            const res = await axios.post( BASE_URL + '/login' , {
                email : emailId,
                password},
                { withCredentials: true }
            )
            dispatch(addUser(res.data))
            return navigate('/')

         }catch(err){
            console.log(err.response?.data || err.message)
            setError(err.response?.data || err.message)
         }

          
        
    }

    const signupHandler = async (e) =>{
        console.log(firstName , lastName, emailId , password)
       try{
         const res = await axios.post(BASE_URL + '/signup', {firstName, lastName, email: emailId, password } , {
            withCredentials: true
        })
        dispatch(addUser(res.data.data))
        return navigate('/profile')
       }catch(err){
             console.log(err.response?.data || err.message)
            setError(err.response?.data || err.message)
       }
    }

  return (
    <section className='login-wrapper flex justify-center pt-8'>
        <div className="card bg-base-300 w-96 shadow-sm">
            <div className="card-body">
                {signupFlag && <><fieldset className="fieldset">
                    <legend className="fieldset-legend">First Name</legend>
                    <input value={firstName} onChange={ (e)=>setFirstName(e.target.value)}  type="text" className="input" placeholder="Enter Your First Name" />
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Last Name</legend>
                    <input value={lastName} onChange={ (e)=>setLastName(e.target.value)}  type="text" className="input" placeholder="Enter Your Last Name" />
                </fieldset>
                
                </>}
                
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Email</legend>
                    <input value={emailId} onChange={ (e)=>setEmailId(e.target.value)}  type="text" className="input" placeholder="Type here" />
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Password</legend>
                    <input value={password} onChange={ (e)=>setPassword(e.target.value)} type="password" className="input" placeholder="Type here" />
                </fieldset>
                {error && <p className='text-red-500'> {error}</p>}
                <div className="card-actions justify-center mt-4">
                    <button onClick={signupFlag ? signupHandler : loginHandler} className="btn btn-primary">{signupFlag ? 'Signup' : 'Login'}</button>
                </div>

                <p className='mt-4 mb-4 m-auto underline cursor-pointer' onClick={() => { setSignupFlag(v => !v); setError(false) }}>{signupFlag ?  "Existing User? Login Here" : "New User? Signup Here"}</p>
            </div>
        </div>
    </section>
  )
}
