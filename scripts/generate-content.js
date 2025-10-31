// Auto-generate content daily
const { openai } = require('@ai-sdk/openai');
const { generateObject } = require('ai');
const { z } = require('zod');

const contentSchema = z.object({
  title: z.string(),
  category: z.enum(['community', 'education', 'mental-health', 'entrepreneurship', 'sustainability', 'creativity']),
  content: z.string(),
  actionItems: z.array(z.string()),
  resources: z.array(z.string()),
});

async function generateDailyContent() {
  const categories = ['community', 'education', 'mental-health', 'entrepreneurship', 'sustainability', 'creativity'];
  
  for (const category of categories) {
    const { object } = await generateObject({
      model: openai('gpt-4-turbo'),
      schema: contentSchema,
      prompt: `Generate inspiring, actionable content for ${category} in Detroit tech community.
      
Focus on:
- Practical advice
- Community building
- Positive impact
- Detroit-specific opportunities
- Inclusive language`,
    });
    
    console.log(`Generated content for ${category}:`, object.title);
    // Save to database or file system
  }
}

if (require.main === module) {
  generateDailyContent().catch(console.error);
}
