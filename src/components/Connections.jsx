import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux';
import { addConnection } from '../slice/connectionSlice';

function Connections() {
    const dispatch = useDispatch()
    const user = useSelector(store => store.connection)

    const fetchConnection = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/user/connection`, {
                withCredentials: true,
            });
            dispatch(addConnection(res?.data?.data))
        } catch (err) {
            console.log("Error:", err.message);
        }
    };

    useEffect(() => {
        console.log("useEffect executed");
        fetchConnection();
    }, []);


    return (
        <div className="min-h-screen bg-base-200 px-4 py-10">
            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold text-base-content">
                        Connections
                    </h1>
                    <p className="mt-2 text-base-content/60">
                        People you are connected with
                    </p>
                </div>

                {/* Empty state */}
                {user && user.length === 0 && (
                    <div className="alert alert-info justify-center">
                        No connections yet.
                    </div>
                )}

                {/* Cards */}
                <div className="main-connection">
                    {user?.map((connection) => (
                        <div
                            className="card w-full bg-base-100 my-3 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                            key={connection._id}
                        >
                            <div className="card-body flex flex-row flex-wrap items-center gap-5">

                                {/* Profile Image */}
                                <div className="avatar shrink-0">
                                    <div className="w-28 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                                        <img
                                            src={connection?.photoUrl || "/userProfile.png"}
                                            onError={(e) => (e.currentTarget.src = "/userProfile.png")}
                                            alt={connection?.firstName}
                                        />
                                    </div>
                                </div>

                                {/* User Info */}
                                <div className="user-info flex-1 min-w-48">
                                    <h2 className="card-title">
                                        {connection?.firstName} {connection?.lastName}
                                    </h2>

                                    <p className="text-base-content/60">
                                        Connected with you
                                    </p>
                                </div>

                               

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Connections