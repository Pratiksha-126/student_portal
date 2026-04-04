import { useState } from "react";
import "../App.css";

function StudentCard({ name, course }) {
    const [likes, setLikes] = useState(0);
    const [liked, setLiked] = useState(false);

    function handleLike() {
        if (!liked) {
            setLikes(likes + 1);
            setLiked(true);
        } else {
            setLikes(likes - 1);
            setLiked(false);
        }
    }

    return (
        <div className="student-card">
            <div className="card-header">
                <div className="avatar">{name.charAt(0)}</div>
                <div className="info">
                    <h3>{name}</h3>
                    <span>{course} Student</span>
                </div>
            </div>

            <div className="card-footer">
                <p className="like-count">{likes} {likes === 1 ? "like" : "likes"}</p>
                <button
                    className={`like-btn ${liked ? "liked" : ""}`}
                    onClick={handleLike}
                >
                    {liked ? "❤️ Liked" : "🤍 Like"}
                </button>
            </div>
        </div>
    );
}

export default StudentCard;