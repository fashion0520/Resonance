import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full">
        {/* 英雄區 */}
        <div className="text-center text-white mb-12">
          <div className="text-6xl mb-4">🎵</div>
          <h1 className="text-5xl font-bold mb-4">同頻</h1>
          <p className="text-xl mb-2">懂你的焦慮，陪你的努力。</p>
          <p className="text-lg opacity-90">為高中生設計的情感交友應用</p>
        </div>

        {/* 核心功能卡片 */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* 功能一 */}
          <div className="bg-white rounded-lg shadow-xl p-6 hover:shadow-2xl transition-all">
            <div className="text-4xl mb-4">💭</div>
            <h3 className="text-xl font-bold text-purple-600 mb-3">
              AI 靈魂捕手
            </h3>
            <p className="text-gray-600 mb-4">
              記錄你的心情，AI 幫你找到有共鳴的人。不再獨自承受。
            </p>
            <Link
              to="/mood-diary"
              className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              開始傾訴
            </Link>
          </div>

          {/* 功能二 */}
          <div className="bg-white rounded-lg shadow-xl p-6 hover:shadow-2xl transition-all">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-pink-600 mb-3">
              圖書館偶遇
            </h3>
            <p className="text-gray-600 mb-4">
              一起讀書 30 分鐘，努力換來的聊天機會。把戀愛融入課業。
            </p>
            <Link
              to="/study-match"
              className="inline-block px-4 py-2 bg-gradient-to-r from-pink-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              開始讀書
            </Link>
          </div>

          {/* 功能三 */}
          <div className="bg-white rounded-lg shadow-xl p-6 hover:shadow-2xl transition-all">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-cyan-600 mb-3">
              AI 助攻對話
            </h3>
            <p className="text-gray-600 mb-4">
              不知道說什麼？AI 幫你鋪梗，降低社交焦慮。
            </p>
            <button className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all opacity-50 cursor-not-allowed">
              解鎖聊天後使用
            </button>
          </div>
        </div>

        {/* 核心邏輯 */}
        <div className="bg-white bg-opacity-95 rounded-lg shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            同頻的三步流程
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl mb-4">1️⃣</div>
              <h4 className="text-lg font-bold text-purple-600 mb-2">
                共頻 — AI 了解你
              </h4>
              <p className="text-gray-600">
                透過心情紀錄，AI 學習你的喜好、焦慮和夢想
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">2️⃣</div>
              <h4 className="text-lg font-bold text-pink-600 mb-2">
                共同專注 — 一起讀書
              </h4>
              <p className="text-gray-600">
                掛機讀書，系統配對有相同課業煩惱的人
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">3️⃣</div>
              <h4 className="text-lg font-bold text-cyan-600 mb-2">
                共鳴 — 解鎖對話
              </h4>
              <p className="text-gray-600">
                完成讀書後，才能聊天。AI 助攻話題，降低尬聊
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/profile"
            className="inline-block px-8 py-4 bg-white text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 border-2 border-white rounded-lg hover:bg-white hover:text-purple-600 transition-all font-bold text-lg"
          >
            立即開始 →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
