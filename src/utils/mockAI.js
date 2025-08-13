// Mock summarizer - simulates an async request to an AI summarizer.
export async function mockSummarize(text) {
  return new Promise((res) => {
    setTimeout(() => {
      // super-simple summary: pick first 2 sentences or cut
      const sentences = text.split(/[.?!]\s/);
      const summary = sentences.slice(0,2).join('. ') + (sentences.length>2 ? '...' : '');
      res({
        summary,
        highlights: [
          "Key revenue driver: sales growth last 12 months",
          "Top risk: customer concentration"
        ]
      });
    }, 800);
  });
}
