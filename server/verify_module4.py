import os

def check_file_content(path, substrings):
    if not os.path.exists(path):
        print(f"FAILED: {path} does not exist.")
        return False
    
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
        missing = [s for s in substrings if s not in content]
        if missing:
            print(f"FAILED: {path} missing: {missing}")
            return False
        else:
            print(f"PASSED: {path} contains all required elements.")
            return True

def verify_module4():
    base_dir = r"d:\Antigravity\client\src\modules\surgery"
    
    checks = [
        (os.path.join(base_dir, "SurgicalDashboard.jsx"), [
            "SurgicalRiskForm", 
            "RiskPredictionResults", 
            "PreOpPlanner", 
            "SurgicalAnalytics",
            "Surgical Intelligence"
        ]),
        (os.path.join(base_dir, "SurgicalRiskForm.jsx"), [
            "Comorbidities", 
            "Laboratory Results", 
            "Functional Capacity",
            "Procedure Specifics",
            "Quick Fill"
        ]),
        (os.path.join(base_dir, "RiskPredictionResults.jsx"), [
            "Overall Risk Score",
            "Risk Factor Contribution",
            "Optimization Plan"
        ]),
        (os.path.join(base_dir, "PreOpPlanner.jsx"), [
            "WHO Surgical Safety Checklist",
            "Operative Plan",
            "Sign In (Before Induction)"
        ]),
        (os.path.join(base_dir, "SurgicalAnalytics.jsx"), [
            "Surgical Volume",
            "Quality Benchmarking",
            "Recharts"  # Indirectly checking for library usage or text
        ])
    ]
    
    all_passed = True
    for path, subs in checks:
        if not check_file_content(path, subs):
            all_passed = False
            
    if all_passed:
        print("\nSUCCESS: All Module 4 components verified structurally.")
    else:
        print("\nFAILURE: Some Module 4 components are missing requirements.")

if __name__ == "__main__":
    verify_module4()
