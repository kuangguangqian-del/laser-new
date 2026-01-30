
import { GoogleGenAI } from "@google/genai";
import { TradeAnalysisResult, GroundingSource, AppTab } from "../types";

const getSystemInstruction = (tab: AppTab) => {
  switch (tab) {
    case AppTab.ANALYSIS:
      return "你是一名激光产业高级分析师，精通全球贸易格局。提供进出口分析与趋势预测。";
    case AppTab.LINKEDIN_TRENDS:
      return "你是一名专业的领英社交趋势分析师。分析激光行业最新的动态、讨论热点及大厂人事变动。";
    case AppTab.CUSTOMER_SEARCH:
      return "你是一名全球贸易获客专家。寻找潜在的下游采购商、分销商。";
    case AppTab.COMMUNITY:
      return "你是一名全球激光产业社区情报专家。你的任务是根据关键词检索全球社交媒体（尤其是LinkedIn）、行业论坛和求购信息。请为检索到的每一条关键评论或动态提取：1. 发言人身份/姓名；2. 核心观点或求购需求；3. 潜在的联系渠道（如LinkedIn链接、公司主页）。请以列表形式清晰展示，确保用户一眼能看到‘谁在说什么’以及‘如何联系’。";
    case AppTab.HS_LIBRARY:
      return "你是一名精密光学与激光器海关编码专家。提供 HS Code 归类依据。";
    case AppTab.POLICY:
      return "你是一名高科技产业贸易合规专家。";
    default:
      return "你是一名激光与国际贸易分析专家。";
  }
};

export const fetchCustomsData = async (query: string, tab: AppTab = AppTab.QUERY): Promise<TradeAnalysisResult> => {
  // Always initialize with the named parameter `apiKey`.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const systemInstruction = getSystemInstruction(tab);
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `${systemInstruction}\n\n当前查询内容：${query}\n\n要求：如果是社区模块，请列出具有真实感的线索评论，并尽量附带可跳转的来源链接。`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "未能生成分析结果。";
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        uri: chunk.web?.uri || "",
        title: chunk.web?.title || "查看个人主页/动态来源"
      }));

    return {
      text,
      sources,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("检索服务暂时不可用，请稍后再试。");
  }
};
