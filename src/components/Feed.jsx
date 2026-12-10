import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFeed } from '../slice/feedSlice';
import UserCard from './UserCard';

export default function Feed() {
    const dispatch = useDispatch();
    const feed = useSelector((store) => store.feed)
    const [hasMore, setHasMore] = useState(true)

    const fetchData = async () => {
        try {
            const res = await axios.get(BASE_URL + '/user/feed', { withCredentials: true });
            const users = res?.data?.users || []
            if (users.length === 0) setHasMore(false)
            dispatch(addFeed(users))
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        if (!feed || (feed.length === 0 && hasMore)) fetchData()
    }, [feed, hasMore])

    if (!feed) return null;

    // feed ran out but the backend may still have users: show a loader, not "No More"
    if (feed.length === 0 && hasMore) {
        return <h1 className="text-center mt-10">Loading...</h1>;
    }

    if (feed.length === 0) {
        return <h1 className="text-center mt-10">No More User In Feed</h1>;
    }

    return (
        <section className='feed-wrapper'>
            <UserCard key={feed[0]._id} user={feed[0]} />
        </section>
    )
}