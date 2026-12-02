import "../style/LeaderboardCard.css";

function LeaderBoardCard ({user,index}){

    return(
        <li className="leaderboard-card">
            <span className="leaderboard-card__rank">{index + 1}</span>
            <span className="leaderboard-card__username">{user.userId.username}</span>
        </li>
    )
}

export default LeaderBoardCard