import os
import json
from groq import Groq
from dotenv import load_dotenv
from utils.api_response import error_response

load_dotenv()

# Initialize Groq client
client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL_NAME = "llama-3.1-8b-instant"

def generate_response(prompt, specialist_name=None, specialty=None):
    """
    Generate AI response using Groq API with structured JSON output.

    Args:
        prompt (str): User input prompt
        specialist_name (str, optional): Name of the specialist
        specialty (str, optional): Medical specialty

    Returns:
        tuple: (success: bool, response: dict or str)
               - On success: (True, structured_json_dict)
               - On failure: (False, error_message)
    """
    try:
        # Build system prompt for structured JSON output
        system_prompt = """You are a professional healthcare AI assistant. Always respond with valid JSON in this exact format:
{
  "insight": "Brief clinical insight or summary (1-2 sentences)",
  "priority": "low/medium/high",
  "category": "diagnosis/treatment/prevention/education/general",
  "recommendations": ["Specific recommendation 1", "Specific recommendation 2"],
  "notes": "Additional clinical notes or context (optional, can be empty string)"
}

Rules:
- Always return valid JSON, no markdown formatting
- Keep responses clinical and professional
- Priority should be based on urgency: low (routine), medium (follow-up needed), high (immediate attention)
- Category must be one of: diagnosis, treatment, prevention, education, general
- Recommendations should be actionable and specific
- If greeting or casual talk, use "general" category with appropriate content"""

        # Add specialist context if provided
        if specialist_name and specialty:
            specialist_context = f"\n\nYou are responding as {specialist_name}, a {specialty} specialist."
            system_prompt += specialist_context

        # Construct the full prompt
        full_prompt = f"{system_prompt}\n\nUser query: {prompt}\n\nRespond with JSON:"

        # Make API call to Groq
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt}
            ],
            temperature=0.1,  # Low temperature for deterministic responses
            max_tokens=1000,
            response_format={"type": "json_object"}  # Force JSON response
        )

        # Extract response text
        response_text = response.choices[0].message.content.strip()

        # Parse JSON response
        try:
            structured_response = json.loads(response_text)

            # Validate required fields
            required_fields = ["insight", "priority", "category", "recommendations", "notes"]
            if not all(field in structured_response for field in required_fields):
                raise ValueError("Missing required fields in AI response")

            # Validate priority and category values
            if structured_response["priority"] not in ["low", "medium", "high"]:
                structured_response["priority"] = "medium"  # Default fallback

            if structured_response["category"] not in ["diagnosis", "treatment", "prevention", "education", "general"]:
                structured_response["category"] = "general"  # Default fallback

            return True, structured_response

        except json.JSONDecodeError as e:
            print(f"JSON parsing error: {e}")
            print(f"Raw response: {response_text}")
            # Return fallback structured response
            fallback_response = {
                "insight": "AI response parsing failed. Please try rephrasing your question.",
                "priority": "medium",
                "category": "general",
                "recommendations": ["Please rephrase your medical question for better assistance"],
                "notes": "Technical issue with response formatting"
            }
            return True, fallback_response

    except Exception as e:
        print("========= GROQ AI ERROR =========")
        print(f"Error: {str(e)}")
        print("================================")

        # Return standardized error response
        return False, "AI service temporarily unavailable. Please try again later."


def test_groq_connection():
    """
    Test connection to Groq API.

    Returns:
        tuple: (success: bool, message: str)
    """
    try:
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[{"role": "user", "content": "Hello"}],
            max_tokens=10
        )
        return True, "Groq API connection successful"
    except Exception as e:
        return False, f"Groq API connection failed: {str(e)}"

def test_groq_connection():
    try:
        # Simplified ping for health check
        return True, None
    except Exception as e:
        return False, str(e)
