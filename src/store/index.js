import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isLoggedIn: false,
  
  login: (userData) => set({ user: userData, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
  updateProfile: (updates) =>
    set((state) => ({
      user: { ...state.user, ...updates },
    })),
}));

export const useMoodStore = create((set) => ({
  moods: [],
  
  addMood: (mood) =>
    set((state) => ({
      moods: [mood, ...state.moods],
    })),
  
  getMoods: () => (state) => state.moods,
}));

export const useStudyStore = create((set) => ({
  currentStudySession: null,
  matchedUser: null,
  studyHistory: [],
  
  startStudySession: (duration) =>
    set({
      currentStudySession: {
        id: Date.now(),
        startTime: new Date(),
        duration,
        status: 'active',
      },
    }),
  
  setMatchedUser: (user) => set({ matchedUser: user }),
  
  endStudySession: () =>
    set((state) => ({
      studyHistory: [
        ...state.studyHistory,
        {
          ...state.currentStudySession,
          endTime: new Date(),
          status: 'completed',
        },
      ],
      currentStudySession: null,
    })),
}));

export const useChatStore = create((set) => ({
  conversations: {},
  currentConversation: null,
  
  addMessage: (conversationId, message) =>
    set((state) => ({
      conversations: {
        ...state.conversations,
        [conversationId]: [
          ...(state.conversations[conversationId] || []),
          message,
        ],
      },
    })),
  
  setCurrentConversation: (conversationId) =>
    set({ currentConversation: conversationId }),
  
  triggerAIAssist: (conversationId) =>
    set((state) => {
      const topics = [
        '你們都喜歡同樣的課程嗎？',
        '你最近在讀什麼書？',
        '你是如何平衡課業和休閒時間的？',
        '你有什麼特別的興趣愛好嗎？',
        '你的夢想是什麼？',
      ];
      const randomTopic = topics[Math.floor(Math.random() * topics.length)];
      
      return {
        conversations: {
          ...state.conversations,
          [conversationId]: [
            ...(state.conversations[conversationId] || []),
            {
              id: Date.now(),
              sender: 'ai',
              content: `💡 AI 話題建議：${randomTopic}`,
              timestamp: new Date(),
              isAI: true,
            },
          ],
        },
      };
    }),
}));
