import axios from "axios"
import { useRef, useState } from "react"
import { BASE_URL } from '../utils/constants'
import { useDispatch } from "react-redux"
import { removeFeed } from "../slice/feedSlice"

const SWIPE_THRESHOLD = 120   // px the card must travel to count as a swipe
const EXIT_DURATION = 350     // ms for the fly-off animation
const MAX_ROTATE = 25         // deg

export default function UserCard({ user }) {
    const dispatch = useDispatch()
    const { _id, firstName, lastName, bio, gender } = user

    const [dragX, setDragX] = useState(0)
    const [isDragging, setIsDragging] = useState(false)
    const [exitDir, setExitDir] = useState(null) // 'left' | 'right' | null
    const startX = useRef(0)

    const handleSendRequest = async (status, userId) => {
        if (exitDir) return // block double clicks mid-animation
        setExitDir(status === 'interested' ? 'right' : 'left')
        try {
            // run the API call and the animation together, wait for both
            await Promise.all([
                axios.post(BASE_URL + '/request/send/' + status + '/' + userId, {}, {
                    withCredentials: true,
                }),
                new Promise(resolve => setTimeout(resolve, EXIT_DURATION)),
            ])
            dispatch(removeFeed(userId))
        } catch (err) {
            console.log(err.response?.data || err.message)
            // bring the card back if the request failed
            setExitDir(null)
            setDragX(0)
        }
    }

    // ---- drag / swipe handlers ----
    const onPointerDown = (e) => {
        if (exitDir || e.target.closest('button')) return
        startX.current = e.clientX
        setIsDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e) => {
        if (!isDragging) return
        setDragX(e.clientX - startX.current)
    }

    const onPointerUp = () => {
        if (!isDragging) return
        setIsDragging(false)
        if (dragX > SWIPE_THRESHOLD) handleSendRequest('interested', _id)
        else if (dragX < -SWIPE_THRESHOLD) handleSendRequest('ignored', _id)
        else setDragX(0) // not far enough, snap back
    }

    // ---- computed styles ----
    const x = exitDir === 'right' ? window.innerWidth
            : exitDir === 'left' ? -window.innerWidth
            : dragX
    const rotate = Math.max(-MAX_ROTATE, Math.min(MAX_ROTATE, x / 15))

    const cardStyle = {
        transform: `translateX(${x}px) rotate(${rotate}deg)`,
        transition: isDragging
            ? 'none'
            : `transform ${EXIT_DURATION}ms ease-out, opacity ${EXIT_DURATION}ms ease-out`,
        opacity: exitDir ? 0 : 1,
    }

    const clamp01 = (n) => Math.min(Math.max(n, 0), 1)
    const likeOpacity = exitDir === 'right' ? 1 : clamp01(dragX / SWIPE_THRESHOLD)
    const nopeOpacity = exitDir === 'left' ? 1 : clamp01(-dragX / SWIPE_THRESHOLD)

    return (
        <section className="userCard-wrapper flex justify-center pt-18 overflow-hidden">
            <div
                className="card relative w-96 bg-base-300 shadow-sm px-4 py-4 select-none touch-pan-y cursor-grab active:cursor-grabbing"
                style={cardStyle}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
            >
                {/* swipe stamps */}
                <span
                    className="absolute top-6 left-6 z-10 -rotate-12 rounded-md border-4 border-success px-3 py-1 text-3xl font-extrabold text-success pointer-events-none"
                    style={{ opacity: likeOpacity }}
                >
                    LIKE
                </span>
                <span
                    className="absolute top-6 right-6 z-10 rotate-12 rounded-md border-4 border-error px-3 py-1 text-3xl font-extrabold text-error pointer-events-none"
                    style={{ opacity: nopeOpacity }}
                >
                    NOPE
                </span>

                <figure>
                    <img className="w-50" src={user.photoUrl || "/userProfile.png"} alt="Profile" draggable={false} />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{`${firstName} ${lastName}`}</h2>
                    <p>{bio}</p>
                    <span>Gender : {gender}</span>
                    <div className="card-actions justify-center mt-4">
                        <button
                            disabled={!!exitDir}
                            onClick={() => handleSendRequest('ignored', _id)}
                            className="btn btn-primary"
                        >
                            Ignore
                        </button>
                        <button
                            disabled={!!exitDir}
                            onClick={() => handleSendRequest('interested', _id)}
                            className="btn btn-secondary"
                        >
                            Interested
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}