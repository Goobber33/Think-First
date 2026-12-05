# Prompt Log

This file records the prompts used to develop Think First as an AI-assisted university deliverable. The purpose of this project is to explore how AI can help students learn without becoming too dependent on it.

## Prompt 1 - Initial project setup

I want to build a web application called Think First for a university project focused on AI, education, and independent critical thinking.

**Project purpose**

Think First is an AI learning assistant designed to help college students solve problems independently rather than relying on AI to provide complete answers. Unlike traditional AI chatbots, it encourages students to explain their reasoning, work through problems, and understand concepts before receiving a complete solution.

**Technology stack**

- Next.js with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React icons

Use stable, compatible versions of all dependencies.

**Design requirements**

Create a modern, minimal, professional interface that feels like a polished educational SaaS application. Take design inspiration from ChatGPT, Linear, and Notion without directly copying their interfaces.

- Clean typography and generous spacing
- Neutral colors with a subtle indigo accent
- Light and dark mode support
- Fully responsive layout
- Accessible components and keyboard navigation
- Subtle transitions and animations
- Avoid excessive gradients, decorative elements, and unnecessary visual clutter

**Application layout**

Create a collapsible sidebar containing:

- Think First branding
- New learning session button
- Previous learning sessions
- About Think First
- Theme toggle

The main workspace should contain:

- A welcoming heading: "What are you learning today?"
- Supporting text: "Understand the problem. Think it through. Learn the solution."
- A large input where students can describe their problem
- An additional input asking what they have already tried
- Suggested learning topics, including programming, mathematics, science, and general problem-solving
- A button to start a learning session

**Core learning experience**

Design the application around four learning stages:

1. Understand the problem — Ask the student what they are struggling with and what they have already attempted.
2. Explore and receive guidance — Provide progressive hints and conceptual explanations rather than immediately revealing the answer.
3. Explain your reasoning — Encourage the student to describe their thought process and proposed solution.
4. Review and reflect — Allow the student to review a complete solution, understand why it works, and reflect on what they learned.

Students should have options to request a hint, receive a conceptual explanation, view a worked example, or review the full solution. The interface should encourage independent thinking without unnecessarily restricting students who need additional support.

**Prototype requirements**

This is an academic prototype, not a production application. Do not integrate an actual AI API, authentication system, or database yet.

Instead, create a simulated learning experience using predefined responses and local state. Include a small demonstration involving a programming problem where a loop skips the final item in an array.

Clearly identify the application as an interactive educational prototype so users understand that the AI responses are simulated.

**Code quality**

- Use reusable React components.
- Maintain a clean and scalable folder structure.
- Separate mock data, types, components, and application logic.
- Avoid unnecessary dependencies.
- Use semantic HTML and accessible form controls.
- Make sure the application builds successfully without TypeScript or linting errors.

**Documentation**

Create a README.md explaining the project, its purpose, technology stack, folder structure, and local development instructions.

Create a PROMPT_LOG.md file and record this entire initial prompt verbatim. This is required for my university assignment, which evaluates the prompts used to develop AI-assisted deliverables.

**Implementation scope**

For this first phase, focus on initializing the project, establishing the design system, building the application layout, and creating the initial learning workspace.

Do not introduce unnecessary features or expand the project beyond its educational purpose.

Begin by inspecting the current directory, then initialize and implement the application. Run the appropriate build and validation commands when finished, and summarize what was implemented and any remaining issues.


## Prompt 2 - Project structure

**Code organization**

Look through the project and make sure everything is organized properly.

- Keep components separate.
- Remove unnecessary files.
- Make the code easy to understand.
- Keep the project simple enough for a university prototype.


## Prompt 3 - Homepage improvements

**Design requirements**

Can we make the homepage look a little cleaner? I want it to look professional but not have too much going on.

- Improve the spacing between elements.
- Keep the colors simple.
- Make the main input stand out.
- Make it obvious how to start a learning session.


## Prompt 4 - Sidebar improvements

**Application layout**

Improve the sidebar and make sure it works properly.

- Add a button to collapse the sidebar.
- Make starting a new session easy.
- Display previous learning sessions.
- Keep the sidebar design consistent with the rest of the website.


## Prompt 5 - Student input

**Learning experience**

I want students to explain what they have already tried before receiving help from the assistant.

- Add an input for the student's problem.
- Add a separate input for what they have tried.
- Make the instructions easy to understand.
- Allow students to start a session even if they are unsure where to begin.

The main idea is to encourage students to think about the problem before asking AI for an answer.


## Prompt 6 - AI response behavior

**Learning assistant**

Make sure the assistant does not immediately give the student the full answer.

Instead, I want it to:

- Ask questions about the problem.
- Find out what the student already understands.
- Help the student figure out what to do next.
- Encourage the student to attempt a solution.

The goal is to help students learn rather than just complete their work.


## Prompt 7 - Hint system

**Progressive hints**

Can we add different levels of hints to the learning session?

- The first hint should be simple.
- The second hint should provide more information.
- The third hint can be more specific.
- Students should still have the option to review the full answer.

I don't want students to feel like they cannot get help if they are really struggling.


## Prompt 8 - Programming example

**Example learning session**

Add a programming example where a JavaScript loop skips the last item in an array.

Instead of immediately correcting the code, have the assistant guide the student through the problem.

- Ask what the student expected the loop to do.
- Ask what is actually happening.
- Have the student look at the stopping condition.
- Explain how array indexes work if needed.
- Allow the student to review the corrected code.

Make sure the example helps explain why the original code was not working.


## Prompt 9 - Mathematics example

**Additional learning topic**

Add a simple math example to demonstrate that Think First can be used for more than programming.

Use the following equation:

3x + 5 = 20

Have the assistant guide the student through the problem without immediately giving them the answer.

- Ask what operation should be performed first.
- Provide hints if the student is stuck.
- Allow the student to explain their answer.
- Review the correct solution at the end.


## Prompt 10 - Student reasoning

**Independent problem-solving**

Add a section where students can explain what they think the answer is and how they came up with it.

I think this is an important part of the project because getting the correct answer does not always mean someone understands the problem.

Make this section simple and easy to use.


## Prompt 11 - Reviewing the solution

**Full solution option**

Give students the option to review the complete solution when they need it.

- Display the correct answer.
- Explain why the answer is correct.
- Show the steps used to solve the problem.
- Allow students to compare the solution to their own attempt.

I want the website to encourage independent thinking without making it frustrating to use.


## Prompt 12 - Learning reflection

**End of learning session**

Add a small reflection section at the end of each learning session.

Ask the student questions such as:

- What did you learn from this problem?
- What would you do differently next time?
- Could you solve a similar problem on your own?

Keep this section optional so students do not feel forced to complete it.


## Prompt 13 - Dark mode

**Appearance**

Go through the website and make sure dark mode looks good.

- Check text colors.
- Check button colors.
- Check borders and input fields.
- Make sure everything is easy to read.
- Keep the design consistent between light and dark mode.


## Prompt 14 - Mobile responsiveness

**Responsive design**

Make sure the website works properly on smaller screens.

- Adjust the sidebar for mobile devices.
- Make sure text does not overflow.
- Make buttons easy to press.
- Make the learning session easy to navigate.
- Check the layout on desktop, tablet, and mobile.

I want students to be able to use the website regardless of what device they are using.


## Prompt 15 - Accessibility

**Accessibility improvements**

Review the website for basic accessibility issues.

- Make sure buttons have clear labels.
- Make sure text has enough contrast.
- Allow users to navigate with their keyboard.
- Make input fields easy to identify.
- Avoid unnecessary animations.

Not everyone learns or interacts with technology the same way, so I want the website to be easy for different people to use.


## Prompt 16 - About the project

**Project information**

Add an About section explaining why I created Think First.

Explain that the project is focused on helping students use AI without becoming too dependent on it.

Include information about:

- The purpose of the project.
- Independent problem-solving.
- Critical thinking.
- AI in education.
- Why the assistant provides hints before answers.

Mention that the project was inspired by academic research on AI and student learning. Do not make up research findings or sources.


## Prompt 17 - Prototype limitations

**University project disclaimer**

Make it clear that Think First is currently a prototype created for a university project.

- Explain that the responses are simulated.
- Explain that a real AI model is not connected.
- Mention that the website demonstrates how the idea could work.
- Avoid making claims that the website has been proven to improve learning.

Keep this information visible without distracting from the main learning experience.


## Prompt 18 - Website functionality

**Testing**

Go through the website and check that everything works as expected.

Test the following:

- Starting a new learning session.
- Entering a problem.
- Requesting hints.
- Viewing explanations.
- Reviewing a full solution.
- Completing a reflection.
- Starting another session.
- Switching between light and dark mode.

Fix any issues that are found and summarize what was actually tested, what worked, and what needed to be changed.


## Prompt 19 - Final design improvements

**Design cleanup**

Look through the entire website and clean up anything that looks inconsistent.

- Check spacing between components.
- Make font sizes consistent.
- Make buttons look consistent.
- Remove unnecessary elements.
- Make sure the website feels complete.

I want the final website to look clean and professional while still keeping the design simple.


## Prompt 20 - Final build

**Production build**

Run the necessary commands to make sure the website is ready to deploy.

- Check for TypeScript errors.
- Check for build errors.
- Remove unused imports.
- Fix any remaining functionality issues.
- Update the README.md file.
- Make sure the development instructions are correct.

Summarize the changes that were made and identify any remaining limitations.


## Prompt 21 - Final project review

**Project requirements**

Review the completed website and make sure it still follows the original purpose of Think First.

The website should:

- Encourage independent thinking.
- Provide guidance instead of immediately giving answers.
- Allow students to choose how much help they receive.
- Explain why solutions work.
- Encourage students to reflect on what they learned.

Compare the final website to these requirements and identify anything that is missing.

Do not add unnecessary features. The main goal is to demonstrate how AI could be designed to help students learn without doing all of their thinking for them.


## Project Links

**Live website**

https://think-first-blush.vercel.app/

**GitHub repository**

https://github.com/Goobber33/Think-First
