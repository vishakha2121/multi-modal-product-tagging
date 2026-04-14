import google.generativeai as genai
from PIL import Image
import asyncio
from ..config import config

class GeminiService:
    def __init__(self):
        self.model = None
        if config.GEMINI_API_KEY and config.GEMINI_API_KEY != "your_google_gemini_api_key_here":
            genai.configure(api_key=config.GEMINI_API_KEY)
            try:
                # Try a valid model name – use 'models/gemini-1.5-pro' or 'gemini-1.5-pro'
                self.model = genai.GenerativeModel('models/gemini-1.5-pro')
            except Exception as e:
                print(f"Gemini init error: {e}")

    async def get_tags_from_image_and_text(self, image_path: str, product_name: str, product_description: str) -> list:
        # Fallback keyword-based tagging (no API call)
        def fallback_tags():
            text = (product_name + " " + product_description).lower()
            tags = []
            if "cotton" in text: tags.append("cotton")
            if "leather" in text: tags.append("leather")
            if "vintage" in text: tags.append("vintage")
            if "wireless" in text: tags.append("wireless")
            if "waterproof" in text: tags.append("waterproof")
            if "formal" in text: tags.append("formal")
            if "casual" in text: tags.append("casual")
            if "summer" in text: tags.append("summer")
            if "winter" in text: tags.append("winter")
            if "sports" in text: tags.append("sports")
            if not tags:
                tags = ["modern", "casual"]
            return tags[:6]

        if not self.model:
            print("Gemini not available, using fallback tags")
            return fallback_tags()

        prompt = f"""
        You are a product tagging assistant.
        Product Name: {product_name}
        Description: {product_description}
        Generate relevant tags from this list only: cotton, leather, vintage, wireless, waterproof, formal, casual, summer, winter, sports, luxury, eco-friendly, handmade, digital, organic, vegan, antique, modern, minimalist, colorful.
        Return only comma-separated tags, no extra text.
        """
        try:
            img = Image.open(image_path)
            loop = asyncio.get_event_loop()
            response = await loop.run_in_executor(None, lambda: self.model.generate_content([prompt, img]))
            raw_text = response.text.strip()
            tags = [t.strip().lower() for t in raw_text.split(",") if t.strip()]
            allowed = {"cotton","leather","vintage","wireless","waterproof","formal","casual","summer","winter","sports","luxury","eco-friendly","handmade","digital","organic","vegan","antique","modern","minimalist","colorful"}
            final_tags = [t for t in tags if t in allowed]
            return final_tags[:6]
        except Exception as e:
            print(f"Gemini error: {e}, using fallback")
            return fallback_tags()