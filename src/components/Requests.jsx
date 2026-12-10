import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../slice/requestSlice";

function Requests() {
    const dispatch = useDispatch()
    const userRequest = useSelector(store => store.request)
    const fetchRequest = async () => {
        try {
            const res = await axios.get(
                BASE_URL + "/user/request/recived",
                {
                    withCredentials: true,
                }
            );

            dispatch(addRequests(res?.data?.data || []))
            console.log(res.data.data);
        } catch (err) {
            console.log("Error fetching requests:", err.message);
        }
    };

    const reviewRequest = async (status , _id) =>{
        try{
            const res = await axios.post(BASE_URL + '/request/review/' + status +'/'+ _id , {} ,{
                withCredentials : true,
            })
            dispatch(removeRequest(_id))
        }catch(err){
            console.log(err.message)
        }
    }

    useEffect(() => {
        fetchRequest();
    }, []);

    return (
        <div className="min-h-screen bg-base-200 px-4 py-10">
            <div className="mx-auto max-w-4xl">

                {/* Heading */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold">
                        Connection Requests
                    </h1>

                    <p className="mt-2 text-base-content/60">
                        People who are interested in connecting with you
                    </p>
                </div>

                {/* Requests */}
                <div className="flex flex-col gap-4">

                    {userRequest.length === 0 ? (
                        <div className="alert alert-info justify-center">
                            No connection requests found.
                        </div>
                    ) : (
                        userRequest.map((request) => (
                            <div
                                className="card bg-base-100 shadow-lg transition-all hover:shadow-xl"
                                key={request._id}
                            >
                                <div className="card-body flex flex-row flex-wrap items-center gap-4">

                                    {/* Profile Image */}
                                    <div className="avatar shrink-0">
                                        <div className="w-20 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                                            <img
                                                src={request?.fromUserId?.photoUrl || "/userProfile.png"}
                                                onError={(e) => (e.currentTarget.src = "/userProfile.png")}
                                                alt={request?.fromUserId?.firstName}
                                            />
                                        </div>
                                    </div>

                                    {/* User Details */}
                                    <div className="flex-1 min-w-48">
                                        <h2 className="card-title">
                                            {request?.fromUserId?.firstName}{" "}
                                            {request?.fromUserId?.lastName}
                                        </h2>

                                        <p className="text-sm text-base-content/60">
                                            Interested in connecting with you
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    <div className="card-actions flex w-full gap-3 sm:w-auto">
                                        <button onClick={()=> reviewRequest('accepted', request._id)} className="btn btn-success flex-1 sm:flex-none">  Accept</button>

                                        <button onClick={()=> reviewRequest('rejected', request._id)} className="btn btn-error flex-1 sm:flex-none">
                                            Reject
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))
                    )}

                </div>
            </div>
        </div>
    );
}

export default Requests;