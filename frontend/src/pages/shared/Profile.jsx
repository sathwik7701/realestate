import React, { useState } from 'react';
import { profileStyles as s } from '../../assets/dummyStyles';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/common/Navbar';
import axios from 'axios';
import API_URL from '../../config';
import { HiOutlineUser, HiX, HiMail, HiPhone, HiLocationMarker, HiCheck, HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';

const Profile = () => {

  const { user, setUser, token } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [removeProfilePic, setRemoveProfilePic] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  // handle text input change
  const handelInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // handle image file change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setRemoveProfilePic(false);
    }
  };

  // update profile
  const handelUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phone", formData.phone);
      // FIX: Ensure address is sent as a string, not undefined
      data.append("address", formData.address);
      
      if (imageFile) {
        data.append("profilePic", imageFile);
      }
      if (removeProfilePic) {
        data.append("removeProfilePic", "true");
      }
      
      const res = await axios.put(`${API_URL}/api/user/profile`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      
      if (res.data.success) {
        const updateUser = res.data.user;
        setUser(updateUser);
        localStorage.setItem("user", JSON.stringify(updateUser));
        setIsEditing(false);
        setImageFile(null);
        setImagePreview(null);
        
        
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setImageFile(null);
    setImagePreview(null);
    setRemoveProfilePic(false);
    setFormData({
      name: user?.name || "",
      phone: user?.phone || "",
      address: user?.address || "",
    });
  };

  return (
    <div className={s.containerWrapper(user?.role)}>
      {user?.role !== "seller" && <Navbar />}
      <div className={s.mainContainer(user?.role)}>
        <header className={s.header}>
          <h1 className={s.pageTitle}>Personal Profile</h1>
          <p className={s.pageSubtitle}>
            Manage your personal information and account settings
          </p>
        </header>

        <div className={s.card}>
          <div className={s.profileHeader}>
            <div className={s.avatarSection}>
              <div className={s.avatarWrapper}>
                {imagePreview ? (
                  <img src={imagePreview} alt='preview' className={s.avatarImage} />
                ) : !removeProfilePic && user?.profilePic ? (
                  <img src={user.profilePic} alt='pic' className={s.avatarImage} />
                ) : (
                  <span className={s.avatarPlaceholder}>
                    {user?.name?.[0]?.toUpperCase() || "U"}
                  </span>
                )}
              </div>
              {isEditing && (
                <>
                  <label className={s.uploadButton}>
                    <input
                      type='file'
                      onChange={handleImageChange}
                      className='hidden'
                      accept='image/*'
                    />
                    <HiOutlineUser size={20} />
                  </label>
                  {(imagePreview ||
                    (!removeProfilePic && user?.profilePic)) && (
                    <button
                      type='button'
                      onClick={() => {
                        setImagePreview(null);
                        setImageFile(null);
                        setRemoveProfilePic(true);
                      }}
                      className={s.removeButton}
                      title='Remove Profile Picture'
                    >
                      <HiX size={20} />
                    </button>
                  )}
                </>
              )}
            </div>

            <div>
              <h2 className={s.userName}>{user?.name}</h2>
              <span className={s.roleBadge}>{user?.role?.toUpperCase()}</span>
            </div>
          </div>

          {error && <div className={s.errorMessage}>{error}</div>}

          {isEditing ? (
            <form onSubmit={handelUpdate} className={s.editForm}>
              <div>
                <label className={s.label}>Full Name</label>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handelInputChange}
                  className={s.input}
                  required
                />
              </div>
              <div>
                <label className={s.label}>Phone Number</label>
                <input
                  type='tell'
                  name='phone'
                  value={formData.phone}
                  onChange={handelInputChange}
                  pattern='\d*'
                  className={s.input}
                  placeholder='10-digit phone number'
                />
              </div>
              <div>
                <label className={s.label}>Address</label>
                <textarea
                  name='address'
                  value={formData.address}
                  onChange={handelInputChange}
                  placeholder='Enter your full address'
                  className={s.textarea}
                  
                />
              </div>
              <div className={s.formActions}>
                <button type='submit' className={s.saveButton} disabled={loading}>
                  <HiCheck size={20}/>
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button type='button' onClick={() => {
                  setIsEditing(false);
                  setImagePreview(null);
                  setImageFile(null);
                  setRemoveProfilePic(false);
                }} className={s.cancelButton}>
                  <HiX size={20}/>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className={s.infoSection}>
              <div className={s.infoItem}>
                <div className={s.infoIcon}>
                  <HiOutlineMail size={20} />
                </div>
                <div>
                  <p className={s.infoLabel}>Email</p>
                  <p className={s.infoValue}>{user?.email}</p>
                </div>
              </div>
              <div className={s.infoItem}>
                <div className={s.infoIcon}>
                  <HiOutlinePhone size={20} />
                </div>
                <div>
                  <p className={s.infoLabel}>Phone</p>
                  <p className={s.infoValue}>{user?.phone || "Not provided"}</p>
                </div>
              </div>
              <div className={s.infoItem}>
                <div className={s.infoIcon}>
                  <HiLocationMarker size={20} />
                </div>
                <div>
                  <p className={s.infoLabel}>Address</p>
                  <p className={s.infoValue}>{user?.address || "Not provided"}</p>
                </div>
              </div>

              <div className={s.editButtonWrapper}>
                <button onClick={() => setIsEditing(true)} className={s.editProfileButton}>
                  Edit Profile
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;