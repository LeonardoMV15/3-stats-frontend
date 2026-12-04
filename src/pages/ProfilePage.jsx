import { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/auth.context";
import "../style/ProfilePage.css";

function ProfilePage() {
  const { user, isLoading, updateUser } = useContext(AuthContext);
  const [imageUrl, setImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [photoError, setPhotoError] = useState("");

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setPhotoError("Selecciona una imagen JPG o PNG.");
      event.target.value = "";
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      setPhotoError("Inicia sesión para guardar una foto de perfil.");
      event.target.value = "";
      return;
    }

    setPhotoError("");
    setIsUploading(true);

    const uploadData = new FormData();
    uploadData.append("image", file);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/upload`,
        uploadData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.data.imageUrl) {
        throw new Error("El servidor no devolvió la URL de la imagen.");
      }

      const uploadedImageUrl = response.data.imageUrl;

      await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/users/me`,
        { image: uploadedImageUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      updateUser({ image: uploadedImageUrl });
      setImageUrl(uploadedImageUrl);
    } catch (error) {
      console.error(
        "No se pudo guardar la foto en el perfil:",
        error.response?.data ?? error.message
      );
      setPhotoError(
        error.response?.data?.message ??
          "La imagen no se pudo guardar en el perfil. Inténtalo de nuevo."
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  if (isLoading) {
    return <p className="profile-page__status">Loading profile...</p>;
  }

  if (!user) {
    return <p className="profile-page__status">Profile information is unavailable.</p>;
  }

  const displayName = user.username ?? user.name ?? "Name unavailable";
  const displayRole = user.role ?? "Not specified";
  const photoUrl = imageUrl || user.image || "";

  return (
    <div className="profile-page">
      <header className="page-heading">
        <p>Your account</p>
        <h1>Profile</h1>
      </header>

      <section className="profile-card" aria-label="Profile information">
        <div className="profile-card__photo-section">
          <div className="profile-card__avatar">
            {photoUrl ? (
              <img src={photoUrl} alt="Profile preview" />
            ) : (
              <span aria-hidden="true">
                {displayName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <input
            id="profile-photo"
            className="profile-card__file-input"
            type="file"
            name="image"
            accept="image/jpeg,image/png"
            disabled={isUploading}
            onChange={handlePhotoChange}
          />
          <label className="profile-card__photo-button" htmlFor="profile-photo">
            {isUploading ? "Uploading..." : "Choose a photo"}
          </label>
          {isUploading && (
            <p className="profile-card__photo-note" role="status">
              Uploading image...
            </p>
          )}
          {photoError && (
            <p className="profile-card__error" role="alert">
              {photoError}
            </p>
          )}
          {imageUrl && (
            <p className="profile-card__photo-note" role="status">
              Image uploaded successfully.
            </p>
          )}
        </div>

        <dl className="profile-card__details">
          <div>
            <dt>Name</dt>
            <dd>{displayName}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email ?? "Email unavailable"}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{displayRole}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

export default ProfilePage;
