Voice Call Simulator

Overview

Voice Call Simulator is an AI-powered interview and conversation simulation platform that enables users to practice real-world interactions through voice-based conversations.
The application uses Google Gemini to generate intelligent responses and simulates various conversational scenarios such as technical interviews, recruiter screenings, customer support interactions, and manager feedback discussions.
The system captures user speech, generates AI responses, provides voice output, and presents conversation analytics after the session.

Users can choose from multiple scenarios:

Technical Interview
Recruiter Screening
Customer Support
Manager Feedback

Each scenario follows a different conversational flow and objective.

The application uses Google Gemini to:

Understand user responses
Generate contextual replies
Continue conversations naturally
Ask relevant follow-up questions

AI responses are converted to speech using browser speech synthesis.
Users can interact through voice input.
Conversations are displayed as transcripts in real time.

After the session, users receive a performance report containing:

User Turns
AI Turns
Total Messages
Communication Score
Filler Word Analysis
Performance Summary

Tech Stack:

Frontend
React.js
Vite
Axios

Backend
FastAPI
Python

AI Model
Google Gemini 2.5 Flash

Workflow
User selects a scenario.
AI initiates the conversation.
User responds through voice.
Speech is converted into text.
Gemini generates a contextual response.
AI response is spoken aloud.
Conversation transcript is maintained.
Analytics report is generated after the call ends.