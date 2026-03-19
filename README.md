# 🧠 AI Text Summarizer CLI

A simple command-line tool that converts unstructured text into a structured summary using an LLM API (Cohere).

---

## 🚀 Features

- Accepts input via:
  - Direct text argument
  - File path
  - Standard input (stdin)
- Generates:
  - One-sentence summary
  - Three key points
  - Sentiment (Positive / Neutral / Negative)
- Clean, readable terminal output
- Graceful error handling for empty inputs, invalid files, or API errors

---

## 🛠️ Setup

1. Clone the repository:

```bash
git clone https://github.com/karthi-reddy-z/ai-text-summarizer.git
cd ai-text-summarizer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
COHERE_API_KEY=your_api_key_here
```

---

## ▶️ Usage

### 1. Direct text input

```bash
node index.js "AI is transforming industries by automating tasks and improving efficiency."
```

---

### 2. File input

```bash
node index.js test.txt
```

---

### 3. Standard input (stdin)

**Windows (CMD):**

```bash
type test.txt | node index.js
```

**PowerShell:**

```powershell
Get-Content test.txt | node index.js
```

**macOS/Linux:**

```bash
cat test.txt | node index.js
```

---

## ✅ Example Output

```
=== RESULT ===

Summary:
AI is revolutionizing industries through automation, efficiency improvements, and enhanced decision-making capabilities.

Key Points:
1. Automation of tasks
2. Improved efficiency
3. Enhanced decision-making

Sentiment:
POSITIVE
```

## ✅ Output Screenshot

<img src="https://img.sanishtech.com/u/cb823f4ff74c3496aedd0fb87ae8c822.png" 
     alt="Screenshot 2026-03-19 234554" 
     loading="lazy" 
     style="max-width:100%;height:auto;">

```

```
## 🤖 LLM Used

This project uses the **Cohere API** for text generation.

### Why Cohere?

* Fast and lightweight API
* Strong performance for structured text generation
* Simple integration for rapid prototyping

---

## 🧠 Prompt Design

The prompt is designed to:

* Enforce strict JSON output
* Define a clear schema for consistency
* Minimize ambiguity in responses

Example structure:

```
{
  "summary": "one sentence",
  "key_points": ["point1", "point2", "point3"],
  "sentiment": "positive | neutral | negative"
}
```

Additionally:

* The model is instructed to return **only JSON**
* Temperature is set to **0.3** to improve reliability

---

## ⚖️ Trade-offs

* No retry mechanism for failed API calls
* Assumes valid JSON output from the model
* No handling for very large inputs (token limits)

---

## 🔮 Future Improvements

* Add retry + JSON validation
* Support batch processing of multiple files
* Add confidence scoring
* Allow custom output schema
* Build a minimal web UI

---

## ⚠️ Notes

During development, some model endpoints were deprecated.
The implementation was adjusted to use currently supported models, demonstrating flexibility in handling API changes.

---

## 📌 Conclusion

This project focuses on:

* Clean implementation
* Effective prompt design
* Practical LLM integration

---

## 👤 Author

Medagam Venkata Karthik Reddy
