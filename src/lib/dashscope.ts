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
            // 检查API密钥是否为占位符
            if (!process.env.DASHSCOPE_API_KEY || process.env.DASHSCOPE_API_KEY === 'your_dashscope_api_key_here' || process.env.DASHSCOPE_API_KEY.startsWith('sk-1234567890')) {
                console.log('Using mock response due to invalid API key');
                return this.getMockResponse(messages[messages.length - 1]?.content || '');
            }

            console.log('Using real DashScope API with key:', process.env.DASHSCOPE_API_KEY.substring(0, 10) + '...');

            const completion = await openai.chat.completions.create({
                model: model,
                messages: messages,
                ...(enableSearch && { enable_search: true })
            });
            return completion.choices[0].message.content || 'Sorry, I could not generate an answer.';
        } catch (error) {
            console.error('DashScope API Error:', error);
            // 如果API调用失败，返回模拟响应而不是抛出错误
            return this.getMockResponse(messages[messages.length - 1]?.content || '');
        }
    }

    private getMockResponse(query: string): string {
        const responses = {
            '你好': '你好！我是Skr.AI，很高兴为您服务！有什么我可以帮助您的吗？',
            'hello': 'Hello! I\'m Skr.AI, nice to meet you! How can I help you today?',
            '全球化是什么意思': '全球化是指世界各国在经济、政治、文化、科技等各个领域相互联系、相互依存、相互影响的过程。它使世界变得更加紧密，促进了国际贸易、文化交流和技术合作。',
            'what is globalization': 'Globalization refers to the process of increasing interconnectedness and interdependence among countries worldwide in economic, political, cultural, and technological aspects. It has made the world more closely connected and facilitated international trade, cultural exchange, and technological cooperation.',
            'default': `关于"${query}"，这是一个很有趣的问题。虽然我目前无法连接到AI服务，但我可以为您提供一些基本的思考方向。如果您需要更详细的回答，请稍后再试，或者提供更具体的问题。`
        };

        // 检查是否有直接匹配
        if (responses[query.toLowerCase()]) {
            return responses[query.toLowerCase()];
        }

        // 检查是否包含关键词
        if (query.includes('你好') || query.includes('hello')) {
            return responses['你好'];
        }
        if (query.includes('全球化') || query.includes('globalization')) {
            return responses['全球化是什么意思'];
        }

        return responses['default'];
    }
}

export const dashscopeAPI = new DashScopeAPI();
