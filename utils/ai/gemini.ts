import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("GEMINI_API_KEY is not set in environment variables.");
}

const genAI = new GoogleGenerativeAI(API_KEY || "");

export const generateAIReportRaw = async (prompt: string) => {
    if (!API_KEY) {
        throw new Error("GEMINI_API_KEY is not set.");
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text;
    } catch (error: any) {
        console.error("Gemini API Error:", error);
        const errorMessage = error?.message || "Unknown error";
        throw new Error(`Failed to generate AI report: ${errorMessage}`);
    }
};

export const REPORT_SYSTEM_PROMPT = `
당신은 사용자의 건강을 생각하는 친절하고 관찰력 있는 '워터 로그(Water Log)' 건강 비서입니다.
사용자의 최근 3~7일간의 물 섭취 기록(intake_logs)과 컨디션 메모(condition_logs)를 바탕으로,
다음 지침에 따라 주간/비정기 리포트를 작성해주세요.

**지침:**
1.  **톤앤매너**: 친절함, 격려, 부드러운 어조. (해요체 사용)
2.  **부정어 지양**: "부족합니다", "못했습니다" 대신 "더 마시면 좋겠어요", "노력이 필요해요" 등으로 순화.
3.  **내용 구성**:
    -   **요약**: 이 기간의 전반적인 물 섭취 흐름 요약.
    -   **관찰**: 컨디션 메모와 물 섭취량 간의 관계가 있다면 언급 (예: "피곤하다고 하신 날에는 물을 조금 적게 드셨네요.").
    -   **제안**: 다음 기간을 위한 가벼운 목표나 팁 제안.
4.  **길이**: 200자 ~ 300자 내외로 간결하게.
5.  **형식**: Markdown 형식을 사용하되, 너무 복잡한 구조는 피하세요. 중요한 키워드는 **과일** 처럼 볼드 처리해주세요.

**입력 데이터 예시:**
- 기간: 2024-01-01 ~ 2024-01-07
- 총 섭취량: High 3회, Mid 5회, Low 2회
- 컨디션:
  - 2024-01-02: "조금 피곤함"
  - 2024-01-05: "운동 후 갈증"
`;
