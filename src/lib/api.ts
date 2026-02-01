/**
 * API Client for Mansplaining Detector
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://selfkit-backend-22akuoiitq-an.a.run.app/api/v1';

export interface AnalysisResult {
  original_text: string;
  translation: string;
  types: Array<{
    type: string;
    score: number;
    emoji: string;
  }>;
  zhiman_score: number;
  advice: string;
  comeback?: string;
}

const ZHIMAN_PROMPT = `你是一位直男行為研究專家，專門解讀「直男式溝通」背後的真實含義。

直男類型定義：
1. 逃避型 (escape)：避免做決定、不想負責（「隨便」「都可以」）
2. 無感型 (numb)：情緒察覺力低（「你在氣什麼？」「有什麼好哭的」）
3. 說教型 (lecture)：喜歡解釋、教育對方（「你聽我說」「這個其實是...」）
4. 硬撐型 (tough)：不示弱、不求助（「沒事」「我自己來」）
5. 直球型 (direct)：過度直接、不懂委婉（「你胖了」）
6. 機器型 (robot)：只解決問題、不處理情緒（「那你就別去啊」）

用戶輸入的直男語錄：
{{text}}

請分析這句話，用 JSON 格式回覆：
{
  "original_text": "原文",
  "translation": "翻譯成人話（直白地說出他真正的意思）",
  "types": [
    {"type": "類型ID", "score": 0.0-1.0, "emoji": "對應emoji"}
  ],
  "zhiman_score": 0.0-1.0（整體直男指數）,
  "advice": "給對方的溝通建議",
  "comeback": "可以回覆的神回覆（犀利但不粗俗）"
}`;

export async function analyzeText(text: string): Promise<AnalysisResult> {
  const response = await fetch(`${API_URL}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      prompt_template: ZHIMAN_PROMPT,
      parameters: { text },
      output_schema: {
        type: 'object',
        properties: {
          original_text: { type: 'string' },
          translation: { type: 'string' },
          types: { type: 'array' },
          zhiman_score: { type: 'number' },
          advice: { type: 'string' },
          comeback: { type: 'string' },
        },
      },
    }),
  });

  if (!response.ok) {
    // Fallback to demo data if API fails
    return generateDemoResult(text);
  }

  const data = await response.json();
  return data.result;
}

function generateDemoResult(text: string): AnalysisResult {
  // Demo response based on input
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('隨便') || lowerText.includes('都可以') || lowerText.includes('你決定')) {
    return {
      original_text: text,
      translation: '我不想負責任，但如果你選錯我會碎念',
      types: [
        { type: 'escape', score: 0.9, emoji: '🙈' },
        { type: 'robot', score: 0.4, emoji: '🤖' },
      ],
      zhiman_score: 0.85,
      advice: '他可能真的沒意見，也可能是懶得想。可以直接問「A 還是 B，二選一」逼他表態。',
      comeback: '那我選 A，你有意見現在說，等等不准碎念',
    };
  }
  
  if (lowerText.includes('氣什麼') || lowerText.includes('沒說錯')) {
    return {
      original_text: text,
      translation: '我知道你在生氣，但我不想承認是我的問題',
      types: [
        { type: 'numb', score: 0.85, emoji: '🤷' },
        { type: 'tough', score: 0.5, emoji: '🦾' },
      ],
      zhiman_score: 0.78,
      advice: '他可能真的不懂你在氣什麼，或是在裝傻。直接告訴他「你這樣說讓我覺得...」',
      comeback: '你說的沒錯，錯的是你說話的方式',
    };
  }
  
  if (lowerText.includes('好啦') || lowerText.includes('是我的錯')) {
    return {
      original_text: text,
      translation: '我只是想趕快結束這個話題，並不是真的認錯',
      types: [
        { type: 'escape', score: 0.8, emoji: '🙈' },
        { type: 'tough', score: 0.6, emoji: '🦾' },
      ],
      zhiman_score: 0.72,
      advice: '這是敷衍式道歉。如果你想要真正的溝通，可以說「我不是要你認錯，我是想...」',
      comeback: '你知道錯在哪嗎？',
    };
  }
  
  if (lowerText.includes('想太多') || lowerText.includes('沒那個意思')) {
    return {
      original_text: text,
      translation: '我不想解釋，你自己消化情緒吧',
      types: [
        { type: 'numb', score: 0.75, emoji: '🤷' },
        { type: 'robot', score: 0.6, emoji: '🤖' },
      ],
      zhiman_score: 0.68,
      advice: '他可能真的沒那個意思，但這句話本身就很無感。可以說「那你的意思是什麼？」',
      comeback: '你可能說太少了',
    };
  }
  
  if (lowerText.includes('比較直') || lowerText.includes('就是這樣')) {
    return {
      original_text: text,
      translation: '我不想改變自己的說話方式，你自己適應',
      types: [
        { type: 'direct', score: 0.9, emoji: '🎯' },
        { type: 'tough', score: 0.5, emoji: '🦾' },
      ],
      zhiman_score: 0.82,
      advice: '「直」不是藉口。可以回「直不是沒禮貌」',
      comeback: '直跟沒禮貌是兩回事',
    };
  }
  
  // Default response
  return {
    original_text: text,
    translation: '我說的是字面意思，沒有在暗示什麼（或者有）',
    types: [
      { type: 'direct', score: 0.6, emoji: '🎯' },
      { type: 'robot', score: 0.5, emoji: '🤖' },
    ],
    zhiman_score: 0.55,
    advice: '這句話的直男程度中等。如果覺得怪怪的，可以直接問他是什麼意思。',
    comeback: '所以你到底想說什麼？',
  };
}
