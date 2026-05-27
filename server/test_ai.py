import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

try:
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": "Hello, respond with a clinical greeting"}],
        temperature=0.1,
        max_tokens=200
    )

    print("Success! Response text:")
    print(response.choices[0].message.content)
except Exception as e:
    print("========= GROQ AI ERROR =========")
    print(str(e))
    print("================================")
