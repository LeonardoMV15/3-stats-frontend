function LeaderBoardCard ({user,index}){

    return(
        <div>
            <li><span>{index}</span>{user.userId.username}</li>

        </div>
    )
}

export default LeaderBoardCard