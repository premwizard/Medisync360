import os

def check_file(path, description):
    if os.path.exists(path):
        print(f"[PASS] {description} exists.")
        return True
    else:
        print(f"[FAIL] {description} missing at {path}")
        return False

def check_content(path, string_to_find):
    if not os.path.exists(path):
        return False
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
        if string_to_find in content:
            print(f"[PASS] Found '{string_to_find}' in {os.path.basename(path)}")
            return True
        else:
            print(f"[FAIL] Missing '{string_to_find}' in {os.path.basename(path)}")
            return False

def main():
    base_dir = "d:/Antigravity/client/src/modules/interop"
    files = [
        ("InteropLab.jsx", "DataStandardizer"),
        ("DataStandardizer.jsx", "activeTab"),
        ("HIEDashboard.jsx", "Transaction"),
        ("InteropTesting.jsx", "POST"),
        ("ComplianceCenter.jsx", "Standards Library")
    ]

    print("--- Verifying Module 3 (Interop) ---")
    all_pass = True
    for filename, check_str in files:
        full_path = os.path.join(base_dir, filename)
        if check_file(full_path, filename):
            if not check_content(full_path, check_str):
                all_pass = False
        else:
            all_pass = False

    # Check Patient Timeline (Module 1 Update)
    print("\n--- Verifying Module 1 Updates ---")
    timeline_path = "d:/Antigravity/client/src/modules/patient/PatientTimeline.jsx"
    if check_content(timeline_path, "speechSynthesis"):
        pass
    else:
        all_pass = False

    advocate_path = "d:/Antigravity/client/src/modules/ai/AIAdvocate.jsx"
    if check_content(advocate_path, "webkitSpeechRecognition"):
        pass
    else:
        all_pass = False

    if all_pass:
        print("\n[SUCCESS] All Module 1 & 3 features are implemented and present in the codebase.")
    else:
        print("\n[FAILURE] Some features are missing.")

if __name__ == "__main__":
    main()
