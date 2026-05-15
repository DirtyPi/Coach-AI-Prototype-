import type { CoachingReport } from "@/lib/types";

// This fixture mirrors the "Enhanced Supervision-Level Report" sample that
// shipped with the assignment brief. In production this object would be
// returned by POST /api/v1/evaluate. For the prototype we hand-author it so
// the UI can be designed against realistic content end to end.

export const sampleReport: CoachingReport = {
  id: "rep_demo_001",
  meta: {
    assessor: "CoachBetter.ai",
    generatedAt: "2026-02-10T10:00:00Z",
    client: "Not specified",
    sessionLengthMinutes: 90,
    sessionTitle: "Career schedule decision (0.8 vs 0.9 FTE)",
    language: "Dutch",
  },
  executiveSummary: {
    overallLevel: "Practitioner",
    overallConfidence: "Moderate-High",
    confidenceRationale:
      "Consistent practitioner-level behaviours observed in relationship building, insight enabling and outcome orientation. Foundation-level evidence in contracting, evaluation and self-development.",
    keySessionOutcome:
      "Client moved from decision paralysis (0.8 vs 0.9 FTE) to a clear commitment to try 0.9 FTE, with a reframe that 'making the best of a choice' matters more than the 'perfect choice.'",
    majorInsights: [
      "Client identified energy-giving vs. energy-draining activities.",
      "Recognised a pattern of saying yes to too many responsibilities.",
      "Acknowledged overthinking as a barrier to decision-making.",
    ],
    topPriorities: [
      "Strengthen session-level contracting and success criteria.",
      "Deepen pattern exploration to belief-level.",
      "Build structured evaluation and accountability practices.",
    ],
    keyRisk:
      "Over-exploration without explicit contracting — the session moved organically but lacked structural anchors (goals, measures, mid-session checks), risking drift and making impact harder to measure.",
    highLeverageChange:
      "Open every session with an explicit contracting question: 'What would make this session most valuable for you, and how will we know we've achieved it?'",
  },
  competencies: [
    {
      id: "understanding-self",
      number: 1,
      name: "Understanding Self",
      level: "No Violation Detected",
      confidence: "High",
      summary:
        "The coach demonstrated appropriate self-awareness throughout the session without concerning behaviours. They maintained professional boundaries while showing genuine interest in the client's situation. The coach appeared comfortable with the client's indecision and processing style, allowing space for exploration without rushing to solutions. No significant issues were observed regarding the coach's values, beliefs or behaviours that would negatively impact the coaching relationship or process. The coach managed their own need to provide solutions and instead supported the client's self-discovery process effectively.",
      developmentSuggestions: [],
    },
    {
      id: "self-development",
      number: 2,
      name: "Commitment to Self-Development",
      level: "Foundation",
      confidence: "Moderate",
      summary:
        "The coach mentioned that this session was being recorded for accreditation purposes, indicating engagement with professional development requirements. They demonstrated willingness to receive feedback from the client and showed some reflective capacity when acknowledging the client's feedback about their summarising technique and pacing. However, there was limited evidence of deeper self-evaluation or systematic reflection on their practice during the session. The coach appeared open to learning but didn't demonstrate advanced self-development practices.",
      developmentSuggestions: [
        {
          title: "Structured self-reflection practice",
          description:
            "Implement a post-session reflection protocol: 'What patterns did I notice in my questioning today? Which interventions felt most natural versus challenging? What would I do differently?' This moves beyond relying on client feedback toward self-generated insight.",
          expectedImpact:
            "Builds the muscle of critical self-observation, accelerating growth and making supervision conversations richer.",
        },
        {
          title: "Active supervision engagement",
          description:
            "Bring specific moments from sessions to supervision — e.g., 'When the client was stuck in overthinking, I chose the activity cards. Was there a more direct intervention I missed?' This demonstrates intentional, targeted development rather than general participation in accreditation.",
          expectedImpact:
            "Transforms supervision from a compliance exercise into a genuine learning partnership.",
        },
      ],
    },
    {
      id: "managing-contract",
      number: 3,
      name: "Managing the Contract",
      level: "Foundation",
      confidence: "Moderate-High",
      summary:
        "The coach appropriately managed recording consent and demonstrated awareness of session boundaries by checking time periodically. They maintained focus on the client's stated goal while allowing natural exploration of related topics. However, there was limited evidence of explicit contract management beyond initial consent. The coach didn't clearly establish session objectives, success measures, or explicitly check if the client's needs were being met throughout the process.",
      developmentSuggestions: [
        {
          title: "Explicit session contracting",
          description:
            "Open with: 'What would make this session most valuable for you today? How will we know we've been successful?' This creates a shared anchor to return to, keeps the session focused, and enables meaningful evaluation at close.",
          expectedImpact:
            "Gives both coach and client a reference point, reducing drift and increasing the client's ownership of outcomes.",
        },
        {
          title: "Mid-session check-in",
          description:
            "At the halfway point, pause to ask: 'We've been exploring X — is this the most useful direction, or is there something else we should focus on?' This simple intervention demonstrates contract management in action.",
          expectedImpact:
            "Prevents over-exploration of comfortable topics at the expense of the client's core need.",
        },
      ],
    },
    {
      id: "building-relationship",
      number: 4,
      name: "Building the Relationship",
      level: "Practitioner",
      confidence: "High",
      summary:
        "The coach demonstrated strong relationship-building skills, creating a warm and supportive atmosphere. They showed genuine interest, maintained consistent empathy, and adapted their communication style to the client's processing needs. The relationship appeared collaborative and trusting, with the client feeling comfortable sharing personal details. The client's positive feedback about feeling heard and not pressured confirms the coach successfully established psychological safety and trust.",
      developmentSuggestions: [
        {
          title: "Emotional attunement enhancement",
          description:
            "When the client expressed frustration about overthinking, go beyond acknowledgment to explicit emotional reflection: 'I can hear some frustration — what's that like for you right now?' This shifts from cognitive empathy to affective resonance.",
          expectedImpact:
            "Deepens the client's felt sense of being understood and can unlock emotional material that drives the presenting issue.",
        },
        {
          title: "Relationship process checks",
          description:
            "Periodically check in on the coaching dynamic itself: 'How is this exploration feeling for you right now?' This meta-communication demonstrates advanced relational skill and gives the client agency over the process.",
          expectedImpact:
            "Catches misalignments early and models reflective communication for the client.",
        },
      ],
    },
    {
      id: "enabling-insight",
      number: 5,
      name: "Enabling Insight and Learning",
      level: "Practitioner",
      confidence: "High",
      summary:
        "The coach effectively used open-ended questions to help the client explore their situation from multiple angles. They demonstrated good listening skills and helped the client make connections between values, energy patterns and work preferences. The coach showed skill in helping the client recognise patterns — particularly around taking on too many responsibilities and the importance of saying no. They facilitated important insights and used effective summarising to consolidate thinking. The session resulted in clear insights and a concrete decision.",
      developmentSuggestions: [
        {
          title: "Deeper pattern exploration",
          description:
            "When the client mentions always saying yes, explore the belief system beneath: 'What do you imagine might happen if you said no? What does saying yes protect you from?' This moves from pattern recognition to pattern understanding.",
          expectedImpact:
            "Creates more durable behavioural change because the client understands the 'why' behind their pattern, not just the 'what.'",
        },
        {
          title: "Insight integration",
          description:
            "After a key insight surfaces, help the client connect it forward: 'How does this realisation about saying no change how you'll approach your first month at 0.9 FTE?' This transforms isolated insight into applied learning.",
          expectedImpact:
            "Bridges the gap between session-level awareness and real-world behavioural change.",
        },
      ],
    },
    {
      id: "outcome-action",
      number: 6,
      name: "Outcome and Action Orientation",
      level: "Practitioner",
      confidence: "Moderate-High",
      summary:
        "The coach maintained clear focus on the client's stated goal and helped them systematically explore options including financial implications, work-life balance, and values alignment. They supported the client in moving from analysis paralysis to decision-making and helped reframe the search for a 'perfect' choice. The session resulted in a clear outcome — the client decided to try 0.9 FTE with the understanding that adjustments could be made later.",
      developmentSuggestions: [
        {
          title: "Specific action planning",
          description:
            "After the decision, develop concrete implementation steps: 'What specific steps will you take in your first month to monitor how this feels? What will be your early warning signs that adjustment is needed?' This converts a decision into a testable experiment.",
          expectedImpact:
            "Increases the likelihood the client will follow through and builds their capacity for self-directed monitoring.",
        },
        {
          title: "Accountability structures",
          description:
            "Help the client establish support: 'Who in your life could help you maintain boundaries around saying no? What would you like to commit to trying differently this month?' This embeds the session's insights into the client's daily environment.",
          expectedImpact:
            "Translates coaching insights into sustainable behavioural change beyond the session.",
        },
      ],
    },
    {
      id: "models-techniques",
      number: 7,
      name: "Use of Models and Techniques",
      level: "Practitioner",
      confidence: "Moderate-High",
      summary:
        "The coach effectively utilised multiple tools including a talent passport and activity cards, well-integrated into the conversation. They showed good timing judgment, introducing activity cards toward the end when the client had already done significant exploration. Techniques were used to support the client's process rather than driving it, and the coach demonstrated familiarity with strengths-based approaches.",
      developmentSuggestions: [
        {
          title: "Model integration and transparency",
          description:
            "When introducing a tool, briefly share the rationale: 'This exercise helps us get past analytical thinking and tap into what naturally energises you — sometimes that reveals preferences we can't access through logic alone.' This increases client buy-in and demonstrates theoretical grounding.",
          expectedImpact:
            "Elevates tool use from 'activity' to 'intentional intervention,' strengthening both the coach's credibility and the client's learning.",
        },
        {
          title: "Technique customisation for client pattern",
          description:
            "For an analytical overthinker, consider introducing a somatic or future-self visualisation: 'Imagine yourself one year from now, having chosen each option. What do you notice in your body?' This directly addresses the client's pattern by offering an alternative processing channel.",
          expectedImpact:
            "Breaks the cognitive loop by engaging a different way of knowing, often producing faster and more embodied decisions.",
        },
      ],
    },
    {
      id: "evaluation",
      number: 8,
      name: "Evaluation",
      level: "Foundation",
      confidence: "Moderate",
      summary:
        "The coach demonstrated basic evaluation practices by seeking feedback about their approach. The client provided positive feedback about feeling heard and not rushed. The coach monitored engagement and adjusted accordingly. However, the evaluation approach was primarily informal and reactive rather than systematic. The coach didn't use structured evaluation methods or establish clear success criteria that could be measured at session close.",
      developmentSuggestions: [
        {
          title: "Systematic outcome measurement",
          description:
            "Establish criteria at the start and measure at the close: 'On a scale of 1–10, how clear do you feel about your decision now compared to when we started? What specifically contributed to that shift?' This provides concrete data about coaching effectiveness.",
          expectedImpact:
            "Creates a feedback loop that identifies which interventions are most valuable, enabling deliberate skill refinement over time.",
        },
        {
          title: "Multi-level evaluation",
          description:
            "Implement a brief structured close: 'What will you do differently as a result of our conversation today? What was most and least useful in our process?' This captures both outcome and process evaluation in a natural way.",
          expectedImpact:
            "Generates richer data about both immediate and longer-term coaching impact, supporting continuous improvement.",
        },
      ],
    },
  ],
  impactAnalysis: [
    {
      name: "Reflective summarising",
      clientResponse:
        "Client moved from scattered, circular thinking to consolidated statements.",
      observedShift:
        "Language evolved from expressions of confusion toward clearer preference statements.",
      assessment: "Effective",
      rationale: "Directly contributed to decision-making momentum.",
    },
    {
      name: "Talent passport review",
      clientResponse:
        "Client engaged actively, connecting strengths to current work context.",
      observedShift:
        "Increased self-awareness about what energises vs. drains; linked findings to schedule decision.",
      assessment: "Effective",
      rationale:
        "Provided a structured anchor for values-based exploration.",
    },
    {
      name: "Activity cards exercise",
      clientResponse:
        "Client sorted activities with visible engagement; generated 'aha' moments about patterns.",
      observedShift:
        "Recognised tendency to say yes to energy-draining tasks; connected this to boundary-setting needs.",
      assessment: "Highly effective",
      rationale:
        "Unlocked the deepest insight of the session (saying no).",
    },
    {
      name: "Reframing — 'best of choice' vs. 'perfect choice'",
      clientResponse:
        "Client visibly relaxed; accepted that both options were viable.",
      observedShift:
        "Shifted from paralysis to forward motion, committing to 0.9 FTE.",
      assessment: "Effective",
      rationale: "Broke the perfectionism loop and enabled closure.",
    },
  ],
  turningPoints: [
    {
      title: "Recognition of overthinking pattern",
      description:
        "The client acknowledged that they were going in circles. The coach allowed this moment to land rather than rushing past it, creating space for self-awareness. This marked the shift from problem-cycling to self-reflection.",
    },
    {
      title: "Activity cards — the energy insight",
      description:
        "During the activity cards exercise, the client discovered that their most draining activities were ones they habitually agreed to take on. This connected the FTE decision to a deeper pattern around boundary-setting and people-pleasing.",
    },
    {
      title: "Reframe to 'good enough' decision-making",
      description:
        "The coach helped the client see that making the best of either option mattered more than finding the perfect answer. This broke the analytical loop and enabled the client to commit to 0.9 FTE with confidence.",
    },
  ],
  missedOpportunities: [
    {
      title: "Belief exploration behind 'saying yes'",
      description:
        "When the client recognised their pattern of taking on too many tasks, the coach acknowledged it but did not explore the underlying belief system. A deeper question such as exploring what the client fears might happen if they say no could have uncovered core drivers (e.g. fear of rejection, identity tied to being helpful) and led to more durable behavioural change.",
    },
    {
      title: "Somatic checking during decision paralysis",
      description:
        "The client was visibly stuck in an analytical loop. The coach stayed in the cognitive domain. Inviting the client to notice what they felt physically when imagining each option could have bypassed the overthinking and accessed intuitive preference — a powerful technique for analytical clients.",
    },
    {
      title: "Exploring the 'overthinking' label",
      description:
        "The client and coach used 'overthinking' as a shared shorthand, but never unpacked it. Questions like 'What is the overthinking protecting you from?' or 'What would happen if you trusted your first instinct?' could have revealed deeper meaning and given the client a new relationship with their analytical nature.",
    },
  ],
  developmentLevers: [
    {
      rank: 1,
      title: "Explicit session contracting",
      pattern:
        "Sessions begin without clearly agreed objectives or success criteria, leading to organic but unanchored exploration.",
      whyItMatters:
        "Without a contract, it is impossible to evaluate success meaningfully. It also increases the risk of coach-led drift and reduces client ownership. This single change elevates performance across contracting, evaluation and outcome orientation simultaneously.",
      whatToDo:
        "Open every session with: 'What would make this session most valuable for you? How will we know we've succeeded?' Return to this contract at mid-point and close.",
      expectedClientImpact:
        "The client gains clarity on what they're working toward, feels more ownership of the process, and leaves with a measurable sense of progress.",
    },
    {
      rank: 2,
      title: "Belief-level pattern exploration",
      pattern:
        "The coach identifies surface patterns (overthinking, saying yes too much) but does not explore the beliefs, fears or identity structures underneath them.",
      whyItMatters:
        "Surface-level pattern recognition leads to short-term behavioural changes that don't stick. Exploring 'What does saying yes protect you from?' or 'What would it mean about you if you made the wrong choice?' accesses the material that drives lasting transformation.",
      whatToDo:
        "When a pattern is named, ask one 'What's underneath that?' question before moving on. Practice staying with discomfort rather than resolving it prematurely.",
      expectedClientImpact:
        "Clients experience deeper self-understanding and make changes that are internally motivated rather than coach-prompted.",
    },
    {
      rank: 3,
      title: "Structured evaluation practice",
      pattern:
        "Evaluation relies on informal, end-of-session client feedback rather than systematic measurement.",
      whyItMatters:
        "Without structured evaluation, the coach cannot identify which interventions are most effective, track their own development over time, or demonstrate impact to accreditation bodies. It also models a standard of rigor that clients internalise in their own lives.",
      whatToDo:
        "Implement a simple opening/closing scale (e.g. clarity 1–10) and a structured close: 'What was most useful? What will you do differently? What should I adjust next time?'",
      expectedClientImpact:
        "The client consolidates learning in the final minutes, increasing retention and follow-through.",
    },
  ],
  ifOnlyOneChange:
    "Open with an explicit contract. Ask what would make the session valuable and how you'll both know it succeeded. This single practice elevates contracting, evaluation and outcome orientation in one move.",
  risks: [
    {
      title: "Over-exploration without contracting",
      severity: "Medium-High",
      evidence:
        "The session covered financial implications, values, energy patterns and boundary-setting — all valuable topics — but without an explicit agreement on what the client most needed from the session. The coach allowed extended exploration of related topics without checking alignment with the client's priority.",
      whyItMatters:
        "Without a contract, the coach cannot distinguish between productive exploration and comfortable drift. The client may leave satisfied by rapport but without targeted progress.",
      monitorNextTime:
        "Check whether a clear session goal is established in the first 5 minutes of the next session.",
    },
    {
      title: "Surface insight without belief-level exploration",
      severity: "Medium",
      evidence:
        "The client identified patterns of overthinking and saying yes to too much, but neither was explored to the level of underlying beliefs, fears or identity. The session stayed at the 'what' level rather than reaching the 'why.'",
      whyItMatters:
        "Surface insights feel satisfying in the moment but rarely produce lasting change. Without understanding what drives the pattern, the client is likely to repeat it.",
      monitorNextTime:
        "Track whether the coach asks at least one belief-level question per session when a pattern is identified.",
    },
    {
      title: "Excessive summarising as comfort strategy",
      severity: "Low-Medium",
      evidence:
        "The client praised the coach's summarising, and the coach received this positively. While summarising was effective, there is a risk that it becomes the coach's default intervention — particularly when the client is stuck — rather than a tool used alongside more challenging interventions.",
      whyItMatters:
        "Summarising consolidates but does not deepen. Over-reliance can create a comfortable loop where the client feels heard but is not challenged to go further.",
      monitorNextTime:
        "Notice if summarising is being used to resolve tension rather than to launch into deeper questioning.",
    },
    {
      title: "Weak accountability structure",
      severity: "Medium",
      evidence:
        "The session ended with a decision (0.9 FTE) and a general awareness about saying no, but no specific commitments, timelines or support structures were established.",
      whyItMatters:
        "Decisions without implementation plans have a high attrition rate. The client may revert to old patterns without external scaffolding.",
      monitorNextTime:
        "Ensure every session ends with at least one specific, time-bound action step and an identified accountability mechanism.",
    },
  ],
  goldStandardQuestions: [
    {
      pattern: "Analytical overthinking",
      questions: [
        "What belief about making the wrong choice is operating here?",
        "If no one judged this decision, what would you choose?",
        "Where do you feel the tension in your body when you imagine each option?",
      ],
    },
    {
      pattern: "Difficulty saying no / boundary weakness",
      questions: [
        "What do you imagine would happen if you said no next time?",
        "What does being the person who always says yes give you? What does it cost you?",
        "If you fully trusted that saying no was safe, what would change in your life?",
      ],
    },
    {
      pattern: "Perfectionism in decision-making",
      questions: [
        "What would 'good enough' look like — and what makes that feel insufficient?",
        "What are you afraid of losing by committing to one option?",
        "If you knew you could change course in six months, what would you choose right now?",
      ],
    },
  ],
  evidenceNote:
    "Timestamp-anchored transcript evidence is not included in this report because the original session transcript with timestamps was not provided. To fully implement evidence-anchored evaluation in future reports, supply the timestamped transcript alongside the assessment.",
};
