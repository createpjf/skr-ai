import OpenAI from "openai";

const openai = new OpenAI(
    {
        // 若没有配置环境变量，请用百炼API Key将下行替换为：apiKey: "sk-xxx",
        apiKey: process.env.DASHSCOPE_API_KEY,
        baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1"
    }
);

export class DashScopeAPI {
    async generateText(
        messages: Array<{ role: "system" | "user" | "assistant"; content: string }>,
        model: string = "qwen-plus",
        enableSearch: boolean = false
    ): Promise<string> {
        try {
            const completion = await openai.chat.completions.create({
                model: model,
                messages: messages,
                ...(enableSearch && { enable_search: true })
            });
            return completion.choices[0].message.content || 'Sorry, I could not generate an answer.';
        } catch (error) {
            console.error('DashScope API Error:', error);
            throw new Error('AI service temporarily unavailable, please try again later');
        }
    }
}

export const dashscopeAPI = new DashScopeAPI();
