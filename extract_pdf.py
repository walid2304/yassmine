import sys
try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber

pdf_path = r"c:\Users\HP\Documents\GitHub\tourism-platform\cahier des charges ELAATIFI.KBABRA.pdf"
try:
    with pdfplumber.open(pdf_path) as pdf:
        print(f"PDF loaded successfully. Total pages: {len(pdf.pages)}\n")
        all_text = ""
        for i, page in enumerate(pdf.pages):
            print(f"--- PAGE {i+1} ---")
            text = page.extract_text()
            print(text)
            print("\n")
            all_text += text + "\n"
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
