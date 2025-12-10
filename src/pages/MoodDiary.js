import React, { useState } from 'react';
import { useMoodStore } from '../store';

const MoodDiary = () => {
  const [moodText, setMoodText] = useState('');
  const [mood, setMood] = useState('neutral');
  const [moods, setMoods] = useState([]);
  const addMood = useMoodStore((state) => state.addMood);

  const moodEmojis = {
    happy: '😊',
    sad: '😢',
    anxious: '😰',
    neutral: '😐',
    excited: '🤩',
  };

  const moodLabels = {
    happy: '開心',
    sad: '難過',
    anxious: '焦慮',
    neutral: '平常',
    excited: '興奮',
  };

  const handleSubmit = () => {
    if (moodText.trim()) {
      const newMood = {
        id: Date.now(),
        text: moodText,
        emotion: mood,
        timestamp: new Date(),
      };
      addMood(newMood);
      setMoods([newMood, ...moods]);
      setMoodText('');
      setMood('neutral');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 標題 */}
        <div className="text-white text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">💭 AI 靈魂捕手</h1>
          <p className="text-lg opacity-90">
            記錄今天的心情，AI 會幫你找到志同道合的人
          </p>
        </div>

        {/* 心情輸入卡片 */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            今天的你怎麼樣？
          </h2>

          {/* 情緒選擇 */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              選擇你現在的心情
            </label>
            <div className="grid grid-cols-5 gap-4">
              {Object.entries(moodEmojis).map(([key, emoji]) => (
                <button
                  key={key}
                  onClick={() => setMood(key)}
                  className={`p-4 rounded-lg transition-all text-center ${
                    mood === key
                      ? 'bg-purple-100 ring-4 ring-purple-600 scale-110'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-3xl mb-2">{emoji}</div>
                  <div className="text-xs font-semibold text-gray-600">
                    {moodLabels[key]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 文字輸入 */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              告訴 AI 發生了什麼事
            </label>
            <textarea
              value={moodText}
              onChange={(e) => setMoodText(e.target.value)}
              placeholder="例如：今天數學考試很難，覺得有點沮喪。不過同學陪我一起複習，感覺好多了。"
              className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none resize-none"
            />
          </div>

          {/* 提交按鈕 */}
          <button
            onClick={handleSubmit}
            disabled={!moodText.trim()}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            💾 保存心情紀錄
          </button>
        </div>

        {/* 歷史紀錄 */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            📔 你的心情日記
          </h2>

          {moods.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p className="text-lg">還沒有心情紀錄呢</p>
              <p className="text-sm mt-2">開始記錄你的日常，AI 會逐漸了解你</p>
            </div>
          ) : (
            <div className="space-y-4">
              {moods.map((m) => (
                <div
                  key={m.id}
                  className="border-l-4 border-purple-600 bg-gray-50 p-4 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">
                      {moodEmojis[m.emotion]}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(m.timestamp).toLocaleString('zh-TW')}
                    </span>
                  </div>
                  <p className="text-gray-700">{m.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodDiary;
