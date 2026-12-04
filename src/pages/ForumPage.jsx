import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/auth.context";
import SocialCard from "../components/SocialCard";
import "../style/ForumPage.css";

const API_URL = import.meta.env.VITE_API_URL;

function ForumPage() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const imagePreviewUrl = useRef("");
  const imageInput = useRef(null);
  const createDialog = useRef(null);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    axios
      .get(`${API_URL}/api/forum/`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((response) => {
        const postList = Array.isArray(response.data)
          ? response.data
          : response.data.posts;
        if (!Array.isArray(postList)) {
          throw new Error("The forum API did not return a posts list.");
        }
        setPosts(postList);
      })
      .catch((requestError) => {
        console.error(
          "Could not load forum posts:",
          requestError.response?.data ?? requestError.message
        );
        setError("Could not load posts. Please try again later.");
      })
      .finally(() => setIsLoading(false));
  }, [token]);

  useEffect(
    () => () => {
      if (imagePreviewUrl.current) {
        URL.revokeObjectURL(imagePreviewUrl.current);
      }
    },
    []
  );

  useEffect(() => {
    const dialog = createDialog.current;
    if (!dialog) return;

    if (isCreateModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isCreateModalOpen && dialog.open) {
      dialog.close();
    }
  }, [isCreateModalOpen]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    if (imagePreviewUrl.current) {
      URL.revokeObjectURL(imagePreviewUrl.current);
    }

    imagePreviewUrl.current = file ? URL.createObjectURL(file) : "";
    setImageFile(file);
    setImagePreview(imagePreviewUrl.current);
  };

  const handleCreatePost = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!token) {
      setError("Log in to create a post.");
      return;
    }
    if (!imageFile) {
      setError("Choose an image for your post.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const uploadData = new FormData();
      uploadData.append("image", imageFile);
      const uploadResponse = await axios.post(
        `${API_URL}/api/upload`,
        uploadData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const image = uploadResponse.data.imageUrl;

      if (!image) {
        throw new Error("The image upload response did not include imageUrl.");
      }

      const response = await axios.post(
        `${API_URL}/api/forum/post`,
        { title, text, image },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const createdPost = response.data.post ?? response.data;
      setPosts((currentPosts) => [createdPost, ...currentPosts]);
      setTitle("");
      setText("");
      setImageFile(null);
      setImagePreview("");
      if (imageInput.current) imageInput.current.value = "";
      if (imagePreviewUrl.current) {
        URL.revokeObjectURL(imagePreviewUrl.current);
        imagePreviewUrl.current = "";
      }
      setIsCreateModalOpen(false);
    } catch (requestError) {
      console.error(
        "Could not create forum post:",
        requestError.response?.data ?? requestError.message
      );
      setError(
        requestError.response?.data?.message ??
          "Could not create the post. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updatePost = (updatedPost) => {
    const updatedId = updatedPost._id ?? updatedPost.id;
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        (post._id ?? post.id) === updatedId ? { ...post, ...updatedPost } : post
      )
    );
  };

  const removePost = (postId) => {
    setPosts((currentPosts) =>
      currentPosts.filter((post) => (post._id ?? post.id) !== postId)
    );
  };

  return (
    <main >
      

      <section className="forum-posts" aria-label="Community posts">
        <div className="forum-posts__heading">
          <button
            className="forum-posts__create-button"
            type="button"
            onClick={() => {
              setError("");
              setIsCreateModalOpen(true);
            }}
          >
            Create a post
          </button>
        </div>
        {isLoading ? (
          <p className="forum-page__status">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="forum-page__status">There are no posts to show yet.</p>
        ) : (
          posts.map((post) => (
            <SocialCard
              key={post._id ?? post.id}
              post={post}
              currentUser={user}
              onUpdated={updatePost}
              onDeleted={removePost}
            />
          ))
        )}
      </section>

      <dialog
        ref={createDialog}
        className="forum-modal"
        aria-labelledby="forum-modal-title"
        onCancel={() => setIsCreateModalOpen(false)}
        onClick={(event) => {
          if (event.target === createDialog.current) {
            setIsCreateModalOpen(false);
          }
        }}
      >
        <form className="forum-create" onSubmit={handleCreatePost}>
          <div className="forum-create__heading">
            <h2 id="forum-modal-title">Create a post</h2>
            <button
              className="forum-create__close"
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              disabled={isSubmitting}
              aria-label="Close dialog"
            >
              ×
            </button>
          </div>
          <label htmlFor="forum-title">Title</label>
          <input
            id="forum-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={160}
            required
          />
          <label htmlFor="forum-text">Text</label>
          <textarea
            id="forum-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={4}
            required
          />
          <label htmlFor="forum-image">Image</label>
          <input
            ref={imageInput}
            id="forum-image"
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleImageChange}
            required
          />
          {imagePreview && (
            <img
              className="forum-create__preview"
              src={imagePreview}
              alt="Selected post preview"
            />
          )}
          {error && (
            <p className="forum-page__error" role="alert">
              {error}
            </p>
          )}
          <div className="forum-create__actions">
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Publishing..." : "Publish post"}
            </button>
            <button
              className="forum-create__cancel"
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </main>
  );
}

export default ForumPage;
