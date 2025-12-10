import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudyStore, useChatStore } from '../store';

const StudyMatch = () => {
  const navigate = useNavigate();
  const { currentStudySession, matchedUser, startStudySession, setMatchedUser, endStudySession } = useStudyStore();
  const { setCurrentConversation } = useChatStore();
  const [selectedDuration, setSelectedDuration] = useState(30);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // 模擬配對用戶
  const mockUsers = [
    { id: 1, name: '李小芯', avatar: '👩', bio: '高二，數學很難QQ', commonTopic: '都覺得這次數學段考很難' },
    { id: 2, name: '王子軒', avatar: '👨', bio: '高二，喜歡讀書', commonTopic: '都在忙著準備段考' },
    { id: 3, name: '陳思妤', avatar: '👩', bio: '高三，壓力大', commonTopic: '都在為課業焦慮' },
  ];

  // 計時器邏輯
  useEffect(() => {
    if (!currentStudySession) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((new Date() - new Date(currentStudySession.startTime)) / 1000);
      const remaining = currentStudySession.duration * 60 - elapsed;
      
      if (remaining <= 0) {
        setTimeRemaining(0);
        setIsRunning(false);
      } else {
        setTimeRemaining(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentStudySession]);

  const handleStartStudy = () => {
    // 隨機配對用戶
    const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
    setMatchedUser(randomUser);
    startStudySession(selectedDuration);
    setTimeRemaining(selectedDuration * 60);
    setIsRunning(true);
  };

  const handleCompleteStudy = () => {
    endStudySession();
    setIsRunning(false);
    setTimeRemaining(null);
    
    // 跳轉到聊天頁面
    if (matchedUser) {
      setCurrentConversation(`conv_${matchedUser.id}`);
      navigate(`/chat/${matchedUser.id}`);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 讀書中的界面
  if (currentStudySession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* 計時器卡片 */}
          <div className="bg-white rounded-lg shadow-xl p-8 text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">
              📚 與 {matchedUser?.name} 一起讀書中
            </h1>

            {/* 虛擬形象 */}
            <div className="flex justify-center gap-8 mb-12">
              <div className="text-center">
                <div className="text-8xl mb-4">👤</div>
                <p className="font-semibold text-gray-700">你</p>
              </div>
              <div className="flex items-center text-4xl text-purple-600">
                📖
              </div>
              <div className="text-center">
                <div className="text-8xl mb-4">{matchedUser?.avatar}</div>
                <p className="font-semibold text-gray-700">{matchedUser?.name}</p>
              </div>
            </div>

            {/* 倒計時 */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 mb-8">
              <p className="text-sm font-semibold mb-2">剩餘時間</p>
              <p className="text-6xl font-bold font-mono">{formatTime(timeRemaining)}</p>
            </div>

            {/* 進度條 */}
            <div className="mb-8">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-full transition-all duration-1000"
                  style={{
                    width: `${((selectedDuration * 60 - timeRemaining) / (selectedDuration * 60)) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* 提示文字 */}
            <p className="text-gray-600 mb-8">
              💬 讀書時間內禁止聊天，一起認真，才能解鎖對話！
            </p>

            {/* 完成按鈕 */}
            {timeRemaining === 0 ? (
              <button
                onClick={handleCompleteStudy}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-cyan-500 text-white font-bold text-lg rounded-lg hover:shadow-lg transition-all"
              >
                ✅ 完成讀書 — 解鎖對話！
              </button>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-gray-400 text-white font-bold text-lg rounded-lg cursor-not-allowed opacity-50"
              >
                ⏳ 認真讀書中...
              </button>
            )}
          </div>

          {/* 相似點卡片 */}
          <div className="bg-white bg-opacity-90 rounded-lg shadow-xl p-6">
            <h3 className="font-bold text-gray-800 mb-4">
              🎯 為什麼配對給你？
            </h3>
            <p className="text-gray-700">
              <span className="font-semibold">{matchedUser?.commonTopic}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 選擇讀書時間的界面
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 標題 */}
        <div className="text-white text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">📚 圖書館偶遇模式</h1>
          <p className="text-lg opacity-90">
            一起讀書，才能解鎖對話。把戀愛融入課業。
          </p>
        </div>

        {/* 選擇卡片 */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            你想讀多久？
          </h2>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[15, 30, 60].map((duration) => (
              <button
                key={duration}
                onClick={() => setSelectedDuration(duration)}
                className={`p-6 rounded-lg transition-all text-center ${
                  selectedDuration === duration
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white ring-4 ring-purple-300 scale-105'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <div className="text-3xl mb-2">⏱️</div>
                <div className="font-bold text-lg">{duration} 分鐘</div>
              </button>
            ))}
          </div>

          {/* 說明 */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded">
            <h3 className="font-bold text-blue-900 mb-2">📋 讀書模式規則</h3>
            <ul className="text-blue-800 space-y-1 text-sm">
              <li>✅ 系統隨機配對一位異性使用者</li>
              <li>✅ 讀書時間內禁止聊天</li>
              <li>✅ 只能看到對方的虛擬形象和倒計時</li>
              <li>✅ 雙方都完成後，聊天視窗解鎖</li>
            </ul>
          </div>

          {/* 開始按鈕 */}
          <button
            onClick={handleStartStudy}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-lg hover:shadow-lg transition-all"
          >
            🚀 開始讀書配對
          </button>
        </div>

        {/* 配對後如何交友 */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            💡 為什麼這樣設計？
          </h3>
          <div className="space-y-3 text-gray-700">
            <p>
              <span className="font-bold text-purple-600">⏱️ 時間有限</span>
              — 高中生課業忙，透過讀書時間直接融合
            </p>
            <p>
              <span className="font-bold text-pink-600">💪 增加珍惜感</span>
              — 聊天機會是「努力換來的」，雙方更認真對待
            </p>
            <p>
              <span className="font-bold text-cyan-600">🎯 篩選真心人</span>
              — 願意認真讀書的人，通常不是隨便玩的
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyMatch;
