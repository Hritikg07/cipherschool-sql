const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const getHintFromLLM = async (assignment, userQuery = null, errorMessage = null) => {
  try {
    // Build context-aware prompt
    let prompt = `You are a helpful SQL tutor. Provide hints to help students solve SQL problems, but NEVER give the complete solution.

Assignment Title: ${assignment.title}
Difficulty: ${assignment.difficulty}
Question: ${assignment.question}

Relevant Tables and Schemas:
${JSON.stringify(assignment.sampleData, null, 2)}

`;

    if (userQuery) {
      prompt += `Student's Current Query:\n${userQuery}\n\n`;
    }

    if (errorMessage) {
      prompt += `Error Message:\n${errorMessage}\n\n`;
    }

    prompt += `Instructions:
- Provide a helpful hint that guides the student toward the solution
- Do NOT provide the complete SQL query
- Focus on concepts, SQL functions, or approaches that might help
- If there's an error, explain what might be wrong without giving the fix directly
- Keep the hint concise (2-3 sentences maximum)
- Be encouraging and educational

Hint:`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful SQL tutor. Provide hints, not solutions.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('LLM API error:', error);
    
    // Fallback hint if LLM fails
    if (errorMessage) {
      return `There seems to be an error in your query. Review the SQL syntax and make sure all table and column names are correct. Check the sample data schema above for reference.`;
    }
    
    return `Think about what data you need to retrieve and which tables might be involved. Consider using JOINs if you need data from multiple tables, and WHERE clauses to filter results.`;
  }
};

module.exports = {
  getHintFromLLM,
};

