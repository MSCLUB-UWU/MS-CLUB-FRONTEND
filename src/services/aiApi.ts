import { API_BASE_URL } from './api';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'model';
  content: string;
  cards?: Array<{
    type: 'event' | 'hackathon' | 'link' | 'registration';
    data: any;
  }>;
  suggestedQuestions?: string[];
  timestamp?: number;
}

export interface ChatResponseData {
  reply: string;
  cards?: Array<{
    type: 'event' | 'hackathon' | 'link' | 'registration';
    data: any;
  }>;
  suggestedQuestions?: string[];
}

export interface VoiceResponseData {
  audio?: string;
  available: boolean;
}

export interface HealthResponseData {
  assistantName: string;
  status: string;
  features: {
    chat: boolean;
    voiceOutput: boolean;
    voiceInput: boolean;
  };
  voiceNotice?: string;
}

export const aiApi = {
  /**
   * Send chat message to MS Club AI
   */
  async sendMessage(
    message: string,
    conversationHistory: ChatMessage[] = [],
    pageContext?: { pathname?: string; title?: string }
  ): Promise<ChatResponseData> {
    const formattedHistory = conversationHistory.map((m) => ({
      role: m.role === 'assistant' ? 'model' : m.role,
      content: m.content,
    }));

    const response = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversationHistory: formattedHistory,
        pageContext,
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.success) {
      const errorMsg = data?.message || 'Failed to communicate with MS Club AI';
      throw new Error(errorMsg);
    }

    return data.data;
  },

  /**
   * Synthesize voice using ElevenLabs
   */
  async synthesizeVoice(
    text: string,
    voiceId?: string,
    modelId?: string
  ): Promise<{ success: boolean; audio?: string; available: boolean; error?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/voice`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, voiceId, modelId }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        return {
          success: false,
          available: !!data?.available,
          error: data?.message || 'Voice currently unavailable',
        };
      }

      return {
        success: true,
        available: true,
        audio: data.data?.audio,
      };
    } catch (err: any) {
      return {
        success: false,
        available: false,
        error: err.message || 'Voice request failed',
      };
    }
  },

  /**
   * Check status of AI services (Gemini & ElevenLabs)
   */
  async checkHealth(): Promise<HealthResponseData> {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/health`);
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success) {
        return data.data;
      }
    } catch (_) { }

    return {
      assistantName: 'MS Club AI',
      status: 'offline',
      features: {
        chat: true,
        voiceOutput: false,
        voiceInput: true,
      },
      voiceNotice: 'Voice service unavailable',
    };
  },
};
