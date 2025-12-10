import React, { useState } from 'react';
import { useAuthStore } from '../store';

const Profile = () => {
  const { user, isLoggedIn, login, logout, updateProfile } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(
    user || {
      name: '',
      age: '',
      grade: '',
      bio: '',
      interests: [],
    }
  );

  const handleLogin = () => {
    const newUser = {
      id: Date.now(),
      name: formData.name || '新用戶',
      age: formData.age,
      grade: formData.grade,
      bio: formData.bio,
      interests: formData.interests,
      avatar: '👤',
      joinDate: new Date(),
    };
    login(newUser);
    setIsEditing(false);
  };

  const handleUpdate = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleInterest = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const interests = ['讀書', '運動', '音樂', '藝術', '遊戲', '電影', '寫作', '攝影'];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-white text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">👤 建立你的檔案</h1>
            <p className="text-lg opacity-90">
              讓別人更了解你，才能找到心靈的共鳴者
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
              className="space-y-6"
            >
              {/* 基本信息 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  你的名字
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="例如：小芯"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
                  required
                />
              </div>

              {/* 年齡與年級 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    年齡
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="16"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    年級
                  </label>
                  <select
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
                  >
                    <option value="">選擇年級</option>
                    <option value="高一">高一</option>
                    <option value="高二">高二</option>
                    <option value="高三">高三</option>
                  </select>
                </div>
              </div>

              {/* 自我介紹 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  簡短的自我介紹
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="例如：數學困難戶，喜歡讀小說和看電影"
                  className="w-full px-4 py-2 h-20 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none resize-none"
                />
              </div>

              {/* 興趣 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  你的興趣（可複選）
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`p-3 rounded-lg transition-all text-center ${
                        formData.interests.includes(interest)
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              {/* 提交 */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-lg hover:shadow-lg transition-all"
              >
                ✅ 建立檔案，開始尋找同頻者
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 個人檔案卡片 */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-6xl">👤</span>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
                <p className="text-gray-600">{user.grade} • {user.age} 歲</p>
                <p className="text-sm text-purple-600 mt-1">
                  加入於 {new Date(user.joinDate).toLocaleDateString('zh-TW')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-purple-100 text-purple-600 font-semibold rounded-lg hover:bg-purple-200 transition-all"
            >
              {isEditing ? '取消' : '編輯'}
            </button>
          </div>

          {isEditing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUpdate();
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  自我介紹
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 h-20 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  興趣
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`p-3 rounded-lg transition-all text-center ${
                        formData.interests.includes(interest)
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-lg transition-all"
              >
                💾 保存變更
              </button>
            </form>
          ) : (
            <div>
              <p className="text-gray-700 mb-4">{user.bio}</p>
              <div className="flex flex-wrap gap-2">
                {user.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-semibold"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 使用統計 */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-xl p-6 text-center">
            <p className="text-3xl font-bold text-purple-600 mb-1">5</p>
            <p className="text-sm text-gray-600">心情紀錄</p>
          </div>
          <div className="bg-white rounded-lg shadow-xl p-6 text-center">
            <p className="text-3xl font-bold text-pink-600 mb-1">2</p>
            <p className="text-sm text-gray-600">讀書次數</p>
          </div>
          <div className="bg-white rounded-lg shadow-xl p-6 text-center">
            <p className="text-3xl font-bold text-cyan-600 mb-1">1</p>
            <p className="text-sm text-gray-600">正在聊天</p>
          </div>
        </div>

        {/* 登出 */}
        <button
          onClick={logout}
          className="w-full py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-all"
        >
          🚪 登出
        </button>
      </div>
    </div>
  );
};

export default Profile;
