import MainLayout from "../layouts/MainLayout";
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
        <div className="p-8 text-white min-h-screen bg-[#0b1220]">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">👤 {t.modal.editProfile}</h1>
            <p className="text-gray-400 mb-8">You need to login to view your profile</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-8 text-white min-h-screen bg-[#0b1220]">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">👤 {t.profile.title}</h1>
          <p className="text-gray-400 mb-8">Manage your personal information</p>

          {/* PROFILE INFO */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-2xl">
            <div className="space-y-4">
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

              <button
                onClick={openEditProfile}
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 rounded-xl font-medium hover:shadow-lg transition mt-6"
              >
                ✏️ {t.buttons.editProfile}
              </button>
            </div>
          </div>

          {/* EDIT PROFILE MODAL */}
          {isEditOpen && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
              <div className="relative bg-[#0b1220] border border-white/10 rounded-2xl p-6 w-96">

                <button
                  onClick={() => setIsEditOpen(false)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-400"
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
          )}
        </div>
      </div>
    </MainLayout>
  );
}
