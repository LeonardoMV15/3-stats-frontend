

import "../style/ForumPage.css";

function Forum() {
    return (
        <main className="forum-page">
            <header className="page-heading">
                <p>Community</p>
                <h1>Posts</h1>
                <span>Share your training journey with the community.</span>
            </header>
            <section className="forum-empty">
                <h2>Community posts</h2>
                <p>There are no posts to show yet.</p>
            </section>
        </main>
    );
}

export default Forum;