📄 DESIGN DOCUMENT
🎯 Project: [Your Project Name] – Online Examination System
🎨 Design Inspiration: Exam.net
1. 📌 Design Philosophy

The design follows a “distraction-free assessment interface” philosophy.

Focus is on clarity, readability, and zero cognitive load
UI should never distract from the exam content
Every element must support focus, speed, and accuracy

👉 Good UI ensures clarity, consistency, and usability across elements

2. 🎨 Visual Identity & Aesthetic Direction
Aesthetic Style:
Minimal Academic Interface
Calm, neutral, non-distracting
“Focus-first” environment (similar to exam halls)
3. 🎨 Color System

Exam.net-style UI uses a neutral + accent approach

🎯 Color Strategy (60-30-10 Rule)
60% → Neutral background
30% → Secondary UI elements
10% → Accent color (CTA, timer, highlights)

👉 This ratio improves readability and hierarchy

🎨 Recommended Palette
Role	Color	Hex
Background	Light Gray / White	#F9FAFB
Primary Text	Dark Gray	#111827
Secondary Text	Gray	#6B7280
Primary Accent	Blue	#2563EB
Success	Green	#16A34A
Error	Red	#DC2626
Border	Light Gray	#E5E7EB
Design Insight:
Blue = trust & focus (commonly used in professional tools)
Avoid bright colors → reduces distraction
4. 🔤 Typography System
Font Style:
Sans-serif (clean and readable)
Recommended Fonts:
Primary: Inter / Roboto
Secondary: Open Sans
Typography Scale
Element	Size	Weight
Heading	20–24px	Bold
Subheading	16–18px	Medium
Body	14–16px	Regular
Small Text	12px	Light
Design Principle:

Typography directly affects readability and comprehension

5. 📐 Layout System
Layout Type:
Centered content layout
Fixed-width container for focus
No clutter, lots of whitespace
Grid System:
12-column responsive grid
Spacing: 8px system (8, 16, 24, 32…)
Key Layout Pattern:
Left → Question navigation (optional)
Center → Question content
Top → Timer + status
Bottom → Actions (Next, Submit)
Design Insight:

Whitespace improves clarity and reduces cognitive load

6. 🧩 Component Design System
6.1 Buttons
Rounded corners (6–8px)
Primary button: solid blue
Secondary: outline

States:

Default
Hover (slightly darker)
Disabled (gray)
6.2 Question Card
White background
Soft border (#E5E7EB)
Padding: 16–24px
Clear separation between questions
6.3 Options (MCQ)
Radio-style selection
Highlight selected option:
Border: Blue
Background: Light blue
6.4 Timer Component
Fixed at top-right
High visibility
Color changes:
Normal → Blue
Warning → Orange
Critical → Red
6.5 Navigation Panel
Numbered questions
Status indicators:
Attempted → Green
Not attempted → Gray
Current → Blue
7. 🧭 User Flow Design
Student Flow
Enter exam key / login
Start exam
Read instructions
Attempt questions
Submit exam
View results
Admin Flow
Login
Create exam
Add questions
Publish exam
Monitor students
View results
8. 🖥️ Screen Design Breakdown
8.1 Dashboard
Card-based layout
Each exam = card
Minimal details:
Title
Duration
Start button
8.2 Exam Interface (MOST IMPORTANT)
Structure:
-----------------------------------
| Timer        | User Info        |
-----------------------------------
| Question Navigation (left)      |
| Question Content (center)       |
| Options                         |
-----------------------------------
| Next | Previous | Submit        |
-----------------------------------
8.3 Result Page
Large score display
Visual feedback:
Green (pass)
Red (fail)
Breakdown of answers
9. 🛡️ UX & Interaction Design
Key UX Principles:
1. Zero Distraction Mode
No unnecessary animations
No popups during exam
2. Clear Visual Hierarchy
Important elements stand out
Use contrast to guide attention
3. Feedback System
Instant response on actions
Highlight selected answers
4. Error Prevention
Confirm before submit
Warn before leaving page
10. 📱 Responsive Design
Desktop-first (primary use case)
Tablet supported
Mobile (limited exam usability)

👉 Responsive design ensures usability across devices

11. 🧠 Accessibility
High contrast text
Keyboard navigation
Screen reader support
Minimum font size: 14px
12. 🔥 Design Tokens (For Development)
:root {
  --primary: #2563EB;
  --bg: #F9FAFB;
  --text-primary: #111827;
  --text-secondary: #6B7280;
  --border: #E5E7EB;
  --success: #16A34A;
  --error: #DC2626;
  --radius: 8px;
}
13. 🚀 Final Design Summary

Your system should feel like:

✅ Clean
✅ Focused
✅ Professional
✅ Distraction-free
✅ Fast and responsive