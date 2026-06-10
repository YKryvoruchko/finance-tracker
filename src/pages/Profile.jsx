import MainLayout from "../layouts/MainLayout";
import avatarPlaceholder from "../assets/avatar-placeholder.svg";
import { translations } from "../data/translations";
import { useState, useEffect } from "react";

export default function Profile() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  const t = translations[language];

  const [currentUser, setCurrentUser] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    surname: "",
    password: "",
  });

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const openEditProfile = () => {
    setEditForm({
      name: currentUser.name,
      surname: currentUser.surname,
      password: currentUser.password,
    });
    setIsEditOpen(true);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const photo = reader.result;
      const updatedUser = { ...currentUser, photo };
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const idx = users.findIndex((u) => u.email === currentUser.email);
      if (idx !== -1) {
        users[idx] = updatedUser;
        localStorage.setItem("users", JSON.stringify(users));
      }
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
      alert(t.messages.profileUpdated);
    };
    reader.readAsDataURL(file);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    if (!editForm.name || !editForm.surname || !editForm.password) {
      alert(t.messages.requiredFields);
      return;
    }

    const updatedUser = {
      ...currentUser,
      name: editForm.name,
      surname: editForm.surname,
      password: editForm.password,
    };

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const userIndex = users.findIndex((u) => u.email === currentUser.email);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem("users", JSON.stringify(users));
    }

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    setIsEditOpen(false);
    alert(t.messages.profileUpdated);
  };

  if (!currentUser) {
    return (
      <MainLayout>
        <div className="p-8 text-white min-h-screen bg-panel">
          <div className="w-full mx-auto">
            <h1 className="text-3xl font-bold mb-2">👤 {t.modal.editProfile}</h1>
            <p className="text-gray-400 mb-8">{t.pages.loginRequired}</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-8 text-white min-h-screen bg-[#0b1220]">
        <div className="p-8 text-white min-h-screen bg-panel">
        <div className="w-full mx-auto">
          <h1 className="text-3xl font-bold mb-2">👤 {t.profile.title}</h1>
          <p className="text-gray-400 mb-8">{t.profilePage.manageInfo}</p>

          {/* PROFILE INFO */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-2xl">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <img src={currentUser.photo || avatarPlaceholder} alt="avatar" className="w-20 h-20 rounded-xl object-cover border border-white/10" />
                <div>
                  <p className="text-sm text-gray-400">{t.profile.title}</p>
                  <p className="text-lg font-semibold">{currentUser.name} {currentUser.surname}</p>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400">{t.modal.name}</label>
                <p className="text-xl font-semibold mt-2">{currentUser.name}</p>
              </div>

              <div>
                <label className="text-sm text-gray-400">{t.modal.surname}</label>
                <p className="text-xl font-semibold mt-2">{currentUser.surname}</p>
              </div>

              <div>
                <label className="text-sm text-gray-400">{t.modal.email}</label>
                <p className="text-xl font-semibold mt-2">{currentUser.email}</p>
              </div>

              <div className="flex gap-2 mt-4">
                <label className="flex-1 cursor-pointer">
                  <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                  <div className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-xl text-left hover:bg-white/10 transition">
                    📷 {t.profile.uploadPhoto}
                  </div>
                </label>
                <button
                  onClick={openEditProfile}
                    className="flex-1 bg-gradient-to-r from-accent-orange to-accent-deep px-6 py-3 rounded-xl font-medium transition"
                >
                  ✏️ {t.buttons.editProfile}
                </button>
              </div>
            </div>
          </div>

          {/* EDIT PROFILE MODAL */}
          {isEditOpen && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="relative bg-slate-950/95 border border-white/10 rounded-3xl p-6 w-full max-w-md shadow-2xl backdrop-blur-md">
                <div className="relative bg-panel border border-white/10 rounded-3xl p-6 w-full">

                <button
                  onClick={() => setIsEditOpen(false)}
                  className="absolute top-3 right-3 text-gray-400 bg-white/5 rounded-full p-2 hover:bg-white/10 transition"
                >
                  ✕
                </button>

                <h2 className="text-xl font-bold mb-4">{t.modal.editProfile}</h2>

                <div className="space-y-3">

                  <div>
                    <label className="text-sm text-gray-400">{t.modal.name}</label>
                    <input
                      type="text"
                      name="name"
                      placeholder={t.modal.name}
                      value={editForm.name}
                      onChange={handleEditChange}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-400">{t.modal.surname}</label>
                    <input
                      type="text"
                      name="surname"
                      placeholder={t.modal.surname}
                      value={editForm.surname}
                      onChange={handleEditChange}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-400">{t.modal.password}</label>
                    <input
                      type="password"
                      name="password"
                      placeholder={t.modal.password}
                      value={editForm.password}
                      onChange={handleEditChange}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 mt-1"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleSaveProfile}
                      className="flex-1 bg-gradient-to-r from-emerald-400 to-cyan-500 py-2 rounded-xl font-medium"
                    >
                      {t.buttons.save}
                    </button>
                    <button
                      onClick={() => setIsEditOpen(false)}
                      className="flex-1 bg-white/10 py-2 rounded-xl font-medium hover:bg-white/20"
                    >
                      {t.buttons.cancel}
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
    </MainLayout>
  );
}
