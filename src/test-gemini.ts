// Test file to verify Gemini API is working
// Run this in browser console to test

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

console.log('API Key exists:', !!apiKey);
console.log('API Key length:', apiKey?.length);
console.log('API Key starts with:', apiKey?.substring(0, 10));

export const testGemini = async () => {
  try {
    console.log('Testing Gemini API...');
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const result = await model.generateContent("Say hello in one sentence");
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ Gemini API working!');
    console.log('Response:', text);
    return text;
  } catch (error) {
    console.error('❌ Gemini API error:', error);
    throw error;
  }
};

// Auto-run test
testGemini();
