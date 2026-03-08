# Product Requirements Document

## 1. Problem Statement
Beginner and intermediate developers often struggle to receive high-quality, continuous, and actionable feedback on their code. In traditional educational or self-taught environments, students write code that may compile and run but is riddled with bad practices, performance bottlenecks, invisible logic errors, and security vulnerabilities. 

Many students:
*   Do not understand *why* their code fails or behaves unexpectedly.
*   Cannot identify algorithmic inefficiencies or hardware performance issues.
*   Miss critical security vulnerabilities such as injection flaws or poor input sanitization.
*   Lack access to dedicated mentors or professional code reviews.
*   Develop and reinforce bad coding habits early in their careers.

Existing static analysis tools, such as linters and formatters, only detect superficial syntax issues and enforce styling guidelines. They cannot explain logic errors, evaluate architectural design flaws, correct conceptual misunderstandings, or adapt to the user's learning pace. This gap in the educational toolchain leaves learners frustrated and slows down their technical growth, preventing them from writing production-ready code.

## 2. Project Vision
The long-term vision of Inspectra AI is to democratize high-quality mentorship for software developers globally by providing an intelligent, always-available AI code review assistant. Inspectra AI aims to bridge the gap between amateur coding and professional software engineering. We envision a platform that not only points out what is incrementally wrong with a piece of code but also fundamentally explains *how* to approach coding problems correctly. 

By simulating the experience of a real senior developer providing a thorough code review, Inspectra AI strives to become the default companion for students, bootcamp attendees, and junior developers. Ultimately, Inspectra AI will seamlessly integrate into various development workflows—such as IDEs, GitHub repositories, and classroom dashboards—to foster a generation of developers who instinctively write clean, secure, and optimized code.

## 3. User Personas
To ensure Inspectra AI meets the needs of its target audience, we have identified three primary user personas:

### Persona 1: The University Computer Science Student ("Freshman Fiona")
*   **Background**: A first or second-year undergraduate university student learning foundational languages like Python or Java.
*   **Pain Points**: Fiona spends hours debugging cryptic compiler errors and logical bugs. Teaching assistants are overloaded and unavailable for 1-on-1 help. Her grades suffer because, while her code sometimes works, it fails on edge cases during grading.
*   **Needs**: Clear, step-by-step explanations of logic errors without just being handed the answer. She needs to understand edge cases and how to write basic tests for her assignments.

### Persona 2: The Coding Bootcamp Learner ("Transitioning Tom")
*   **Background**: An adult learner shifting careers into web development via an intensive 12-week bootcamp, focusing on JavaScript, React, and Node.js.
*   **Pain Points**: Tom is overwhelmed by the sheer volume of best practices, design patterns, and security considerations. He relies heavily on static linters but doesn't understand why certain rules exist.
*   **Needs**: Practical, industry-standard recommendations. He needs to know if his code is secure, scalable, and adhering to the "clean code" principles expected in technical interviews.

### Persona 3: The Self-Taught Developer & Competitive Programmer ("Hacker Hassan")
*   **Background**: A self-motivated developer building a personal portfolio and practicing daily algorithmic challenges on platforms like LeetCode. 
*   **Pain Points**: Hassan's solutions are often accepted by online judges, but they run slowly or consume too much memory. He lacks a senior engineer to review his algorithmic approaches.
*   **Needs**: Deep performance profiling, algorithmic efficiency tips (Time/Space complexity), and advanced refactoring suggestions to optimize his code beyond mere functionality.

## 4. System Overview
Inspectra AI is engineered as a modern, lightweight web application designed for instant responsiveness and ease of use. The architecture is composed of a client-side frontend paired with a serverless cloud backend, optimized for hackathon demonstration and future scalability.

*   **Frontend Interface**: A responsive web application utilizing the Microsoft Monaco Editor to provide a rich, IDE-like code editing experience right in the browser, complete with syntax highlighting and line numbering.
*   **Backend Infrastructure**: A lightweight serverless API layer hosted on Amazon Web Services (AWS) using API Gateway and AWS Lambda. This layer serves as the secure intermediary between the user interface and the AI services.
*   **AI Processing Engine**: Integration with Amazon Bedrock, utilizing the Claude Large Language Model. The backend structures user code into specialized prompt chains to extract structured feedback across multiple dimensions (bugs, performance, security, and learning explanations).
*   **Local Storage Mechanism**: For the MVP, user sessions, review history, and cached feedback are stored utilizing the browser's native `localStorage` API, ensuring a fast, database-free data persistence strategy suitable for the hackathon constraints.

## 5. Functional Requirements
The system must provide the following core functionalities, ensuring a seamless user journey from code submission to detailed review.

### 5.1. Code Input Editor
*   **FR-1.1**: The platform must embed the Monaco Editor to allow users to type or paste source code.
*   **FR-1.2**: The editor must support basic syntax highlighting and line indicators.
*   **FR-1.3**: The user interface must include a clear, accessible submission process to trigger the analysis phase.

### 5.2. Instant AI Code Review Processing
*   **FR-2.1**: Upon submission, the system must capture the editor's contents and securely transmit it to the AWS backend.
*   **FR-2.2**: The backend must interface with Amazon Bedrock (Claude model) using precisely engineered system prompts to analyze the code.
*   **FR-2.3**: The application must display a clear processing state while the AI aggregates the code review.

### 5.3. Bug & Logic Detection
*   **FR-3.1**: The AI must output a dedicated section identifying syntax warnings, logical mistakes, and unhandled edge cases.
*   **FR-3.2**: Feedback must specify the exact context or lines where the error is suspected.
*   **FR-3.3**: The system must provide actionable recommendations on how to resolve the identified bugs.

### 5.4. Performance Suggestions
*   **FR-4.1**: The AI must analyze the code for algorithmic efficiency, including time and space complexity evaluations.
*   **FR-4.2**: The system must flag memory blockages, redundant loops, or sub-optimal data structure choices.
*   **FR-4.3**: The feedback should outline optimization strategies for heavy operations.

### 5.5. Security Vulnerability Detection
*   **FR-5.1**: The system must scan the provided code for common security flaws such as injection vulnerabilities and insecure patterns.
*   **FR-5.2**: Security feedback must highlight unsafe input handling and validate execution safety.
*   **FR-5.3**: The AI must explain *why* a particular pattern is theoretically insecure to educate the user.

### 5.6. Beginner-Friendly Explanations
*   **FR-6.1**: The user interface must feature a mechanism to request simplification, colloquially framed as "Explain this code like I'm 5".
*   **FR-6.2**: When activated, the AI must dissect the internal code step-by-step using analogies and plain, non-jargon language suitable for an absolute beginner.

### 5.7. Automatic Unit Test Generation
*   **FR-7.1**: Based on the submitted code, the AI must automatically generate a suite of contextual example unit tests.
*   **FR-7.2**: The generated tests must cover both standard expected behaviors and potential edge cases.
*   **FR-7.3**: The code should mirror standard unit testing frameworks indicative of the submitted logic.

### 5.8. Local Review History
*   **FR-8.1**: The platform must automatically save the submitted code snippet and its corresponding AI feedback into the browser's `localStorage`.
*   **FR-8.2**: Users must be able to view a history dashboard listing their past reviews, visually sorted chronologically.
*   **FR-8.3**: Users must be able to access a past review to retrieve and read the historical analysis without triggering a new, redundant AI API call.

## 6. Non-Functional Requirements
The system must adhere to specific performance, security, and usability quality attributes to guarantee a professional user experience.

*   **Performance**: AI analysis and feedback must generally resolve within lightning speeds to preserve momentum; the overall initial page render speed must strictly mimic native IDE applications. 
*   **Scalability**: The serverless AWS architecture must scale intrinsically to handle concentrated traffic, which frequently occurs during testing or hackathon demonstration sessions.
*   **Security**: Internal API and structural Amazon Bedrock keys must securely remain inside the server environment and never leak to the client bundle. Secure, encrypted channels are mandatory for payload transmission.
*   **Reliability**: Robust error capture must be enforced. If the Amazon Bedrock API stalls, the user must be presented with an actionable fallback message rather than encountering an unresponsive application.
*   **Usability**: The layout must enforce rigorous typography, spacing, and structured navigation, allowing a developer to absorb rich multidimensional AI feedback without feeling overwhelmed.
*   **Maintainability**: Codebases must prioritize logical module decoupling, explicitly separating frontend editor implementations from API transport layers to assist in rapid hackathon iterations.

## 7. Constraints
The development and deployment of Inspectra AI are bound by the following technical and operational constraints:

*   **AI Target Rigidity**: The core architecture must strictly bind to Amazon Bedrock representing the Claude model to satisfy primary infrastructure objectives.
*   **Demonstrable Mediums**: The project adheres strictly to hackathon constraints, where robust long-term data schemas are substituted with rapid validation models. 
*   **Database Abstinence**: To bypass the complexities of relational database configurations within brief cycles, operations heavily mandate `localStorage` as the authoritative persistence cache.
*   **Time Limitations**: Development scoping explicitly forbids over-engineering processes; tasks must exclusively align with the core feedback loop timeline.

## 8. Assumptions
During the design and architectural planning of Inspectra AI, the following assumptions have been made:

*   **Connectivity Integrity**: End-users possess a constant active connection required to send source bodies and aggregate remote LLM results.
*   **Submission Payload Limit**: Users submit functional snippets, standalone logic structures, or singular scripts rather than robust, deeply linked multi-file enterprise ecosystems.
*   **Language Auto-Resolution**: The AI is intellectually sophisticated enough to implicitly recognize the active programming dialect based on syntax and standard library usage without aggressive manual declarations. 
*   **Browser Modernity**: Clients are actively operating updated browsers bridging standard support for intricate Monaco injections alongside robust local cache limits.

## 9. Success Criteria
The overall success of the hackathon project will be measured against the following qualitative and quantitative indicators:

*   **Feature Completeness**: The overarching architecture successfully implements 100% of the categorized MVP directives.
*   **Demonstration Stability**: The core system executes predictably throughout continuous judging sessions with absolute zero fatal interaction crashes.
*   **Assessment Accuracy**: Sample vulnerabilities, logic traps, and inefficiencies within test payloads are explicitly acknowledged and conceptually rectified by the generated AI feedback loops.
*   **Execution Latency**: Complete AI-reviewed diagnostic responses maintain an average operational turnover that prevents loss of demonstrative momentum.

## 10. MVP Scope
The Minimum Viable Product delivered by the end of the hackathon will be tightly focused to assert maximum immediate value.

**In Scope for Hackathon:**
*   A responsive interface embedding the Monaco Editor payload engine.
*   Direct linkage translating raw scripts via AWS infrastructure into Amazon Bedrock (Claude).
*   Detailed feedback generation spanning Bug Detection, Algorithm Performance, Security Audits, Beginner Explanations, and automated Unit Tests.
*   Persistent state aggregation achieved exclusively through native Browser `localStorage`.

**Out of Scope for Hackathon (Deferred):**
*   Traditional user identity frameworks (Auth0, JWT, Social Logins).
*   Persistent managed cloud databases (DynamoDB, MongoDB) synchronizing profile sessions across independent workstations.
*   Real-time keystroke generative assistance or intelligent IDE autocompletions.
*   Continuous integration integrations executing direct GitHub commit audits.
