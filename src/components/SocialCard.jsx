import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import "../style/SocialCard.css";

const API_URL = import.meta.env.VITE_API_URL;

const getId = (value) => {
  if (!value) return "";
  if (typeof value === "object") {
    return String(value._id ?? value.id ?? value.userId ?? "");
  }
  return String(value);
};

function SocialCard({ post, currentUser, onUpdated, onDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState(post.title ?? "");
  const [text, setText] = useState(post.text ?? "");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");
  const imagePreviewUrl = useRef("");
  const postId = post._id ?? post.id;
  const author = post.userId ?? post.author ?? post.createdBy ?? post.owner;
  const authorId = getId(author);
  const currentUserId = getId(
    currentUser?._id ?? currentUser?.id ?? currentUser?.userId
  );
  const isOwner = Boolean(authorId && currentUserId && authorId === currentUserId);
  const isAdmin = String(currentUser?.role ?? "").toLowerCase() === "admin";
  const canEdit = isOwner;
  const canDelete = isOwner || isAdmin;
  const token = localStorage.getItem("authToken");

  useEffect(
    () => () => {
      if (imagePreviewUrl.current) {
        URL.revokeObjectURL(imagePreviewUrl.current);
      }
    },
    []
  );

  const handleEditStart = async () => {
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.get(`${API_URL}/api/forum/${postId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const fullPost = response.data.post ?? response.data;
      setTitle(fullPost.title ?? "");
      setText(fullPost.text ?? "");
      setIsEditing(true);
    } catch (requestError) {
      console.error(
        "Could not load forum post:",
        requestError.response?.data ?? requestError.message
      );
      setError(
        requestError.response?.data?.message ?? "Could not load this post."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (event) => {
    event.preventDefault();
    if (!postId || isLoading) return;
    if (!token) {
      setError("Log in to edit this post.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      let image = post.image ?? "";
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);
        const uploadResponse = await axios.post(
          `${API_URL}/api/upload`,
          uploadData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        image = uploadResponse.data.imageUrl;

        if (!image) {
          throw new Error("The image upload response did not include imageUrl.");
        }
      }

      const response = await axios.put(
        `${API_URL}/api/forum/${postId}`,
        { title, text, image },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updatedPost = response.data.post ?? response.data;
      onUpdated({ ...post, ...updatedPost, title, text, image });
      setImageFile(null);
      setImagePreview("");
      if (imagePreviewUrl.current) {
        URL.revokeObjectURL(imagePreviewUrl.current);
        imagePreviewUrl.current = "";
      }
      setIsEditing(false);
    } catch (requestError) {
      console.error(
        "Could not update forum post:",
        requestError.response?.data ?? requestError.message
      );
      setError(
        requestError.response?.data?.message ?? "Could not update this post."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!postId || isLoading) return;
    if (!token) {
      setError("Log in to delete this post.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await axios.delete(`${API_URL}/api/forum/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onDeleted(String(postId));
    } catch (requestError) {
      console.error(
        "Could not delete forum post:",
        requestError.response?.data ?? requestError.message
      );
      setError(
        requestError.response?.data?.message ?? "Could not delete this post."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const cancelEdit = () => {
    setTitle(post.title ?? "");
    setText(post.text ?? "");
    setImageFile(null);
    setImagePreview("");
    if (imagePreviewUrl.current) {
      URL.revokeObjectURL(imagePreviewUrl.current);
      imagePreviewUrl.current = "";
    }
    setError("");
    setIsEditing(false);
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    if (imagePreviewUrl.current) {
      URL.revokeObjectURL(imagePreviewUrl.current);
    }
    imagePreviewUrl.current = file ? URL.createObjectURL(file) : "";
    setImageFile(file);
    setImagePreview(imagePreviewUrl.current);
  };

  return (
    <article className="social-card">
      {!isEditing && (
        <div className="social-card__actions">
          {canEdit && (
            <button
              type="button"
              onClick={handleEditStart}
              disabled={isLoading}
              aria-label={`Edit ${post.title}`}
              title="Edit post"
            >
              <FaEdit aria-hidden="true" />
            </button>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isLoading}
              aria-label={`Delete ${post.title}`}
              title="Delete post"
            >
              <FaTrash aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {isEditing ? (
        <form className="social-card__form" onSubmit={handleEdit}>
          <label htmlFor={`post-title-${postId}`}>Title</label>
          <input
            id={`post-title-${postId}`}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={160}
            required
          />
          <label htmlFor={`post-text-${postId}`}>Text</label>
          <textarea
            id={`post-text-${postId}`}
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={4}
            required
          />
          <label htmlFor={`post-image-${postId}`}>Replace image (optional)</label>
          <input
            id={`post-image-${postId}`}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleImageChange}
          />
          {(imagePreview || post.image) && (
            <img
              className="social-card__image-preview"
              src={imagePreview || post.image}
              alt="Post preview"
            />
          )}
          <div className="social-card__form-actions">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={cancelEdit} disabled={isLoading}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <h2>{post.title}</h2>
          <p className="social-card__text">{post.text}</p>
          {post.image && (
            <img className="social-card__image" src={post.image} alt={post.title} />
          )}
          {author?.username && (
            <p className="social-card__author">Posted by {author.username}</p>
          )}
        </>
      )}

      {error && (
        <p className="social-card__error" role="alert">
          {error}
        </p>
      )}
    </article>
  );
}

export default SocialCard;
