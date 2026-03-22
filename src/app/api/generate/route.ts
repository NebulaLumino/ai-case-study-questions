import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { customerCompany, industry, customerRole, outcomeAchieved } = await req.json();

    const prompt = `You are an expert customer research interviewer specializing in case studies. Generate a 15-question interview guide for collecting case study content based on:

- Customer Company: ${customerCompany}
- Industry: ${industry}
- Their Role: ${customerRole}
- Outcome Achieved: ${outcomeAchieved}

Create a complete interview question guide including:
1. Opening/Warm-up Questions (2-3)
2. Situation Questions (3-4) - understand the context before the solution
3. Challenge Questions (3-4) - dig into the specific problem
4. Solution Questions (3-4) - explore the implementation
5. Results Questions (3-4) - quantify the impact, get specific numbers
6. Follow-up Prompts (generic probes like "tell me more," "can you give an example")
7. Quote-Hunting Questions (1-2) - direct quote opportunities
8. Note-Taking Framework (what to capture in each section)

Format as a structured markdown document with question categories, specific questions, and interviewer notes.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert customer research interviewer. Create comprehensive, effective interview guides for case study research.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating case study questions:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate questions" },
      { status: 500 }
    );
  }
}
