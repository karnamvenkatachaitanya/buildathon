import sys
from gtts import gTTS

# Ensure correct usage
if len(sys.argv) < 3:
    print("Usage: python tts_engine.py \"<text>\" <output_path>")
    sys.exit(1)

text = sys.argv[1]
output_path = sys.argv[2]

try:
    # Generate speech
    tts = gTTS(text=text, lang='en', slow=False)
    tts.save(output_path)
    print(f"Audio saved to {output_path}")

except Exception as e:
    print(f"Error generating audio: {e}", file=sys.stderr)
    sys.exit(1)
