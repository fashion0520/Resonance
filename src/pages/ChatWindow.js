import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useStudyStore, useChatStore } from '../store';

const ChatWindow = () => {
  const { userId } = useParams();
  const { matchedUser } = useStudyStore();
  const { conversations, addMessage, triggerAIAssist } = useChatStore();
  const [inputText, setInputText] = useState('');
  const [silenceTimer, setSilenceTimer] = useState(null);
  const conversationId = `conv_${userId}`;
  const messages = conversations[conversationId] || [];

  // 監測沈默時間
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length > 0 && messages[messages.length - 1].sender !== 'ai') {
        // 超過 1 分鐘無人發言
        const lastMessageTime = new Date(messages[messages.length - 1].timestamp);
        const now = new Date();
        if ((now - lastMessageTime) > 60000) {
          triggerAIAssist(conversationId);
        }
      }
    }, 60000);

    return () => clearTimeout(timer);
  }, [messages, conversationId, triggerAIAssist]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      addMessage(conversationId, {
        id: Date.now(),
        sender: 'user',
        content: inputText,
        timestamp: new Date(),
      });
      setInputText('');
    }
  };

  const handleAIAssist = () => {
    triggerAIAssist(conversationId);
  };

  if (!matchedUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <p className="text-gray-600 text-lg">
              請先完成讀書配對，才能聊天！
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 py-8 px-4 flex flex-col">
      <div className="max-w-2xl mx-auto w-full flex flex-col flex-1">
        {/* 聊天頭部 */}
        <div className="bg-white rounded-t-lg shadow-xl p-4 border-b-2 border-purple-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{matchedUser.avatar}</span>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {matchedUser.name}
                </h2>
                <p className="text-sm text-gray-500">{matchedUser.bio}</p>
              </div>
            </div>
            <span className="text-sm text-green-500 font-semibold">🟢 線上</span>
          </div>
        </div>

        {/* 聊天區域 */}
        <div className="bg-white flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-400">
                <p className="text-lg mb-2">👋 開始聊天吧！</p>
                <p className="text-sm">
                  {matchedUser.commonTopic}
                </p>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : msg.isAI
                      ? 'bg-yellow-100 text-gray-800 border-2 border-yellow-400'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className="text-xs mt-1 opacity-75">
                    {new Date(msg.timestamp).toLocaleTimeString('zh-TW', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* AI 助攻按鈕 */}
        {messages.length > 0 && (
          <div className="bg-white p-4 border-t-2 border-purple-200">
            <button
              onClick={handleAIAssist}
              className="w-full py-2 bg-yellow-400 text-gray-800 font-semibold rounded-lg hover:bg-yellow-500 transition-all"
            >
              💡 AI 給我話題建議
            </button>
          </div>
        )}

        {/* 輸入區域 */}
        <div className="bg-white rounded-b-lg shadow-xl p-4 border-t-2 border-purple-200">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="輸入你的訊息..."
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              📤 發送
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
