const fs = require('fs');
const readline = require('readline');

const logFile = 'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\a180fd1e-5b86-4219-84ce-e8d22f186bb2\\.system_generated\\logs\\transcript.jsonl';

async function extract() {
  const fileStream = fs.createReadStream(logFile);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let index = 0;
  for await (const line of rl) {
    index++;
    if (line.includes('style.css') && (line.includes('800') || line.includes('801') || line.includes('StartLine') || line.includes('Startline'))) {
      console.log(`Line ${index} has style.css and 800/801/StartLine`);
      try {
        const obj = JSON.parse(line);
        if (obj.tool_calls) {
          obj.tool_calls.forEach(tc => {
            console.log(`  Tool: ${tc.name}, Args: ${JSON.stringify(tc.args)}`);
          });
        }
        if (obj.content && obj.content.length > 500) {
          console.log(`  Content snippet: ${obj.content.substring(0, 200)}`);
        }
      } catch (e) {}
    }
  }
}

extract();
