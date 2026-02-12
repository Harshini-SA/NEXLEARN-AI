"""
NEXLEARN — Local test script for the Onboarding Guide Agent.
Run: python run_onboarding.py
"""

from agents.onboarding_agent import get_onboarding_hint

if __name__ == "__main__":
    print("=" * 50)
    print("NEXLEARN Onboarding Agent — Local Test")
    print("=" * 50)

    # Test 1: Vague interests
    print("\n--- Test 1: Vague interests ---")
    hint = get_onboarding_hint(
        step="interests",
        data={"selected": ["Computer Science"]}
    )
    print(f"Agent: {hint}")

    # Test 2: Learning style selected
    print("\n--- Test 2: Learning style ---")
    hint = get_onboarding_hint(
        step="learning_style",
        data={"selected": "visual", "interests": ["Physics", "Mathematics"]}
    )
    print(f"Agent: {hint}")

    # Test 3: Strengths without weaknesses
    print("\n--- Test 3: Strengths only ---")
    hint = get_onboarding_hint(
        step="strengths",
        data={"strengths": ["Mathematics", "Physics"], "weaknesses": []}
    )
    print(f"Agent: {hint}")

    print("\n" + "=" * 50)
    print("Tests complete.")