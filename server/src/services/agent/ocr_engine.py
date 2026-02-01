import sys
import easyocr
import warnings

# Suppress warnings
warnings.filterwarnings("ignore")

import os

# Context manager to suppress stdout/stderr
class QuietContext:
    def __enter__(self):
        self._original_stdout = sys.stdout
        self._original_stderr = sys.stderr
        sys.stdout = open(os.devnull, 'w')
        sys.stderr = open(os.devnull, 'w')

    def __exit__(self, exc_type, exc_val, exc_tb):
        sys.stdout.close()
        sys.stderr.close()
        sys.stdout = self._original_stdout
        sys.stderr = self._original_stderr

def ocr_with_easyocr(image_path):
    try:
        # Suppress initialization logs
        with QuietContext():
            reader = easyocr.Reader(['en'], gpu=False) 
            result = reader.readtext(image_path, detail=0, paragraph=True)
        
        # 'result' with paragraph=True is a list of strings
        full_text = " ".join(result)
        # Print ONLY the result to the real stdout
        print(full_text, flush=True)

    except Exception as e:
        # We can print errors to stderr even if suppressed earlier (context exited)
        print(f"OCR Error: {str(e)}", file=sys.stderr, flush=True)
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python ocr_engine.py <image_path>")
        sys.exit(1)
        
    ocr_with_easyocr(sys.argv[1])
