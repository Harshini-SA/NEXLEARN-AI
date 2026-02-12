"""
NEXLEARN Agentic AI — Match Explanation Agent
Converts numeric match factors into human-readable explanations.
"""

import os
from crewai import Agent, Task, Crew

# Using Ollama's OpenAI-compatible endpoint
os.environ["OPENAI_API_KEY"] = "NA"
os.environ["OPENAI_API_BASE"] = "http://localhost:11434/v1"

llm = "ollama/llama3.1:8b"

match_agent = Agent(
    role="Peer Match Explanation Generator",
    goal=(
        "Convert match score factors into a concise, trustworthy, "
        "human-readable explanation of why two students were matched."
    ),
    backstory=(
        "You explain why two students on the NEXLEARN platform were recommended "
        "as study partners. You are transparent, factual, and concise. "
        "You never fabricate reasons — you only explain the factors you are given. "
        "Keep explanations friendly and under 2 sentences."
    ),
    llm=llm,
    verbose=False,
    allow_delegation=False,
)


def explain_match(factors: dict) -> str:
    """
    Given match factors, return a human-readable explanation.

    Args:
        factors: {
            "score": 94,
            "shared_subjects": ["Physics", "Calculus"],
            "style_match": "Visual",
            "availability_overlap": 6  # hours per week
        }

    Returns:
        A 1-2 sentence explanation string.
    """
    task = Task(
        description=(
            f"Two students were matched with these factors:\n"
            f"- Match score: {factors.get('score', 'N/A')}%\n"
            f"- Shared subjects: {', '.join(factors.get('shared_subjects', []))}\n"
            f"- Learning style compatibility: {factors.get('style_match', 'N/A')}\n"
            f"- Availability overlap: {factors.get('availability_overlap', 'N/A')} hours/week\n\n"
            "Write a concise, friendly 1-2 sentence explanation of why this is a good match. "
            "Be factual — only reference the factors above."
        ),
        expected_output="A 1-2 sentence match explanation.",
        agent=match_agent,
    )

    crew = Crew(
        agents=[match_agent],
        tasks=[task],
        verbose=False,
    )

    result = crew.kickoff()
    return str(result).strip()
