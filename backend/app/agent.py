from groq import Groq

client = Groq(
    api_key="GROQ_API_KEY"
)

def run_agent(text: str):
    try:
        res = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are Pharma CRM AI assistant. Extract insights."
                },
                {
                    "role": "user",
                    "content": text
                }
            ],
            temperature=0.3
        )

        return {
            "ai_response": res.choices[0].message.content
        }

    except Exception as e:
        return {
            "error": str(e)
        }