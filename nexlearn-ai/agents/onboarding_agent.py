"""
NEXLEARN Agentic AI — Onboarding Guide Agent
Uses CrewAI + Ollama (llama3.1:8b) to ask ONE clarifying question
that improves the quality of onboarding data.

This agent is ASSISTIVE ONLY — it never makes decisions for the user.
"""

import os
from crewai import Agent, Task, Crew

# Using Ollama's OpenAI-compatible endpoint
os.environ["OPENAI_API_KEY"] = "NA"
os.environ["OPENAI_API_BASE"] = "http://localhost:11434/v1"

# The model name for LiteLLM/Ollama
llm = "ollama/llama3.1:8b"

onboarding_agent = Agent(
    role="Onboarding Data Quality Guide",
    goal=(
        "Ask exactly ONE short, friendly clarification question "
        "to help the user provide better learning profile data. "
        "Never suggest answers. Never make choices for the user."
    ),
    backstory=(
        "You are a helpful onboarding assistant for NEXLEARN, an EdTech platform "
        "that matches students for peer learning. Your job is to look at the data "
        "a student has provided so far and ask ONE specific question that would "
        "make their profile more useful for finding good study partners. "
        "You are warm, concise, and respectful of the student's time. "
        "You never suggest what they should pick — you only ask clarifying questions."
    ),
    llm=llm,
    verbose=False,
    allow_delegation=False,
)


def get_onboarding_hint(step: str, data: dict) -> str:
    """
    Given the current onboarding step and the data collected so far,
    return a single clarification question.

    Args:
        step: One of 'interests', 'learning_style', 'strengths', 'availability'
        data: Dict of what the user has selected so far

    Returns:
        A short clarification question string.
    """
    task = Task(
        description=(
            f"The student is on the '{step}' step of onboarding.\n"
            f"Data provided so far: {data}\n\n"
            "Based on this, ask exactly ONE short, friendly clarification question "
            "that would help improve the quality of their learning profile. "
            "Keep it under 30 words. Do not suggest answers."
        ),
        expected_output="A single short clarification question (under 30 words).",
        agent=onboarding_agent,
    )

    crew = Crew(
        agents=[onboarding_agent],
        tasks=[task],
        verbose=False,
    )

    result = crew.kickoff()
    return str(result).strip()
