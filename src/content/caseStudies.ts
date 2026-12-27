export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: { lead?: string; text: string }[] }
  | { kind: "steps"; items: { lead: string; text: string }[] }
  | { kind: "cards"; items: { title: string; text: string }[] }
  | {
      kind: "diagram";
      caption: string;
      tiers: { note?: string; nodes: { name: string; detail: string }[] }[];
    }
  | { kind: "stack"; rows: { label: string; value: string }[] };

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  title: string;
  description: string;
  lede: string;
  tags: string[];
  liveUrl: string;
  liveLabel: string;
  color: string;
  tint: string;
  stats: { value: string; label: string }[];
  sections: { id: string; title: string; blocks: Block[] }[];
  faq?: { q: string; a: string }[];
  cta: { title: string; text: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "omidnetcare-emr",
    client: "Omidnetcare EMR",
    sector: "Healthcare",
    // Word joiners keep "18–20" from breaking across lines.
    title: "Building a hospital EMR on 18\u2060–\u206020 microservices",
    description:
      "How Consoliae built Omidnetcare, an AI-enabled EMR and hospital management platform: 18–20 microservices, 5,000–10,000 daily active users, HL7, FHIR and DICOM interoperability.",
    lede: "Omidnetcare is an AI-enabled EMR and hospital management platform. We built it from zero to production and led the engineering throughout.",
    tags: ["Microservices", "FHIR", "HL7", "DICOM", "AI"],
    liveUrl: "https://omidnetcare.com/",
    liveLabel: "omidnetcare.com",
    color: "var(--c-teal)",
    tint: "var(--t-teal)",
    stats: [
      { value: "18–20", label: "microservices" },
      { value: "5,000–10,000", label: "daily active users" },
      { value: "HL7 · FHIR · DICOM", label: "interoperability" },
    ],
    sections: [
      {
        id: "problem",
        title: "What the platform had to do",
        blocks: [
          {
            kind: "p",
            text: "Hospitals and clinics needed one system across departments. A patient record starts at the appointment, then moves through admission, prescriptions, lab work and billing. Each step has different users and different access rules.",
          },
        ],
      },
      {
        id: "built",
        title: "What we built",
        blocks: [
          {
            kind: "list",
            items: [
              {
                lead: "Clinical and admin modules",
                text: "appointments, admissions, patient records, prescriptions, billing, inventory and digital lab requisitions.",
              },
              {
                lead: "Interoperability",
                text: "HL7, FHIR and DICOM, so records and imaging can be exchanged with other healthcare systems.",
              },
              {
                lead: "Clinical decision support",
                text: "Omid AI, built into the same platform.",
              },
              {
                lead: "Infrastructure",
                text: "in the first engagement in 2022, AWS CDK in TypeScript, Jenkins CI/CD, Auto Scaling and automated S3 backups.",
              },
            ],
          },
        ],
      },
      {
        id: "security",
        title: "Security and compliance",
        blocks: [
          { kind: "p", text: "The controls are aligned with HIPAA and PIPEDA:" },
          {
            kind: "list",
            items: [
              { text: "Role-based access control" },
              { text: "Encryption in transit and at rest" },
              { text: "Configurable data residency" },
              { text: "Auditable activity logs" },
            ],
          },
        ],
      },
      {
        id: "quality",
        title: "Keeping quality steady",
        blocks: [
          {
            kind: "p",
            text: "We set the coding standards and SonarQube quality gates, and prepared the estimates and technical proposals for the client.",
          },
        ],
      },
      {
        id: "engagement",
        title: "The engagement",
        blocks: [
          {
            kind: "p",
            text: "Lead engineering, remote: July to December 2022, then August 2025 to June 2026. The product is live at omidnetcare.com.",
          },
        ],
      },
    ],
    cta: {
      title: "Building healthcare software?",
      text: "Send us a short note about the product, the problem and your timeline. An engineer replies within one working day.",
    },
  },
  {
    slug: "aurasolveai-voice-ai",
    client: "AuraSolveAI",
    sector: "Voice AI · SaaS",
    title: "Building a multi-tenant voice AI SaaS from zero",
    description:
      "How Consoliae built AuraSolveAI: four voice AI products on one account and one bill — an AI receptionist, voice screening, outreach and a CRM — on a multi-tenant NestJS platform.",
    lede: "AuraSolveAI gives businesses AI agents that answer calls, book appointments, run screening interviews and handle outreach. We built it from zero for Omidnetcare: the product backends, the web apps, and the platform that signs customers up, bills them and switches products on.",
    tags: ["Voice AI", "NestJS", "Multi-tenant", "ElevenLabs", "LLM agents"],
    liveUrl: "https://aurasolveai.com/",
    liveLabel: "aurasolveai.com",
    color: "var(--c-indigo)",
    tint: "var(--t-indigo)",
    stats: [
      { value: "4 products", label: "one account and one bill" },
      { value: "Inbound + outbound", label: "AI phone calls" },
      { value: "Multi-tenant", label: "isolated data for each customer" },
    ],
    sections: [
      {
        id: "problem",
        title: "The problem",
        blocks: [
          {
            kind: "p",
            text: "Small service businesses lose customers when nobody picks up the phone. Clinics, salons and repair shops are busy with the person in front of them, and calls after closing time go to voicemail.",
          },
          {
            kind: "p",
            text: "A voice agent can answer those calls, but answering is the easy part. It also has to know the business, book a real slot, respect opening hours, pass urgent calls to a person and charge the right account. Most of the engineering went into those parts.",
          },
        ],
      },
      {
        id: "products",
        title: "The four products",
        blocks: [
          {
            kind: "cards",
            items: [
              {
                title: "Frontdesk — an AI receptionist",
                text: "Answers calls around the clock. The owner picks an industry template, then adds services, prices, hours, policies and common questions. The receptionist uses these to answer callers, book into Google Calendar and transfer urgent calls. Each call is logged with its recording, transcript, summary and outcome.",
              },
              {
                title: "Interview Taker — voice screening",
                text: "A recruiter sets up a role with a job description, a scoring rubric and a voice. Candidates open an invitation link and talk to the interviewer. The system scores each part of the rubric, works out a weighted total and sends the recruiter a report. High scorers can get a follow-up meeting booked automatically.",
              },
              {
                title: "Marketing Agent — planned outreach",
                text: "The user writes a brief covering audience, goal, tone and offer. The agent drafts a plan and messages for email, SMS and voice, and a person reviews them before anything is sent. Social posts stay as drafts.",
              },
              {
                title: "CRM",
                text: "Leads and the sales pipeline sit beside the other products and open from the same account.",
              },
            ],
          },
        ],
      },
      {
        id: "call",
        title: "What happens on a call",
        blocks: [
          { kind: "p", text: "This is the path of one Frontdesk call:" },
          {
            kind: "steps",
            items: [
              {
                lead: "The call arrives.",
                text: "The platform finds which customer owns the number and which receptionist should answer.",
              },
              {
                lead: "The agent gets its context.",
                text: "It loads the business details and the current date and time in the business's own time zone. If the number has called before, it knows that too.",
              },
              {
                lead: "The caller talks.",
                text: "When the agent needs to do something, such as check a free slot, it calls a tool on the backend.",
              },
              {
                lead: "The backend checks the rules.",
                text: "A booking has to fall within opening hours and outside holidays. If it doesn't, the agent gets a plain reason it can say aloud, such as “on Mondays we're open 9:00 to 17:00”.",
              },
              {
                lead: "The booking is saved.",
                text: "It goes into Google Calendar and into the platform's own records, using the length of the chosen service.",
              },
              {
                lead: "The call ends.",
                text: "The transcript, summary and outcome are stored, and the call time is charged to the customer's credits.",
              },
            ],
          },
          {
            kind: "p",
            text: "If something fails during a call, the agent is told what went wrong and what to offer instead. If the calendar isn't connected, for example, it offers to take a message.",
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "p",
            text: "The platform has two main backends. The hub knows who the customer is and what they pay for. The product backend does the work.",
          },
          {
            kind: "diagram",
            caption: "The main parts of AuraSolveAI and how they connect.",
            tiers: [
              {
                nodes: [
                  {
                    name: "Hub — NestJS, PostgreSQL",
                    detail: "Sign-up, workspaces, team access, plans, Stripe billing and product setup",
                  },
                ],
              },
              {
                note: "signed sign-in token, signed setup requests",
                nodes: [
                  { name: "Frontdesk", detail: "Next.js" },
                  { name: "Interview Taker", detail: "Next.js" },
                  { name: "Marketing Agent", detail: "Next.js" },
                  { name: "CRM", detail: "Separate app" },
                ],
              },
              {
                note: "Frontdesk, Interview Taker and Marketing Agent share one backend",
                nodes: [
                  {
                    name: "Product backend — NestJS, MongoDB",
                    detail: "Agents, calls, bookings, scoring, campaigns, credits and background queues",
                  },
                ],
              },
              {
                note: "outside services",
                nodes: [
                  { name: "Vapi", detail: "Live voice calls" },
                  { name: "ElevenLabs", detail: "Voices" },
                  { name: "Twilio", detail: "Numbers and SMS" },
                  { name: "OpenAI", detail: "Language models" },
                  { name: "Google, Slack", detail: "Tools used mid-call" },
                ],
              },
            ],
          },
          {
            kind: "p",
            text: "We chose a managed service for the live audio. That left more time for the parts customers notice: setup, booking rules, billing and reports.",
          },
        ],
      },
      {
        id: "decisions",
        title: "Engineering decisions",
        blocks: [
          {
            kind: "cards",
            items: [
              {
                title: "Keep each customer's data separate by default",
                text: "In a shared database, one forgotten filter can show a customer someone else's calls, and safety shouldn't depend on remembering it. Customer data can only be read inside a customer context, and a query without one is rejected — including in webhooks and background jobs, where there is no logged-in user.",
              },
              {
                title: "Charge once, even when events repeat",
                text: "Voice providers can report the end of the same call more than once. Every charge is written to a ledger under a unique reference, so a repeat changes nothing. The balance can't go below zero, and it can be checked against the ledger at any time.",
              },
              {
                title: "Don't lose setup jobs",
                text: "Turning on a product, pausing it after a trial and removing it later are all background jobs. The database holds the true state and the queue only delivers the work. If a message goes missing, a recovery process sends it again. If one arrives twice, only one worker can claim it.",
              },
              {
                title: "Re-check before acting on an old job",
                text: "A trial schedules its own pause in advance. The customer may subscribe before that job runs, so each job checks the current status first and cancels itself if it no longer applies.",
              },
              {
                title: "One sign-in for every product",
                text: "The hub issues a short-lived signed token when someone opens a product. The product checks the signature and starts its own session, so nobody needs a second password. Access is checked again at each launch, including team permissions and trial status.",
              },
              {
                title: "Make the next product easy to add",
                text: "Each product has its own setup module behind a shared interface. Adding one means writing that module and registering it, while the job system stays the same.",
              },
              {
                title: "Put the rules in code as well as the prompt",
                text: "Telling a model “don't book on Sundays” isn't a guarantee. The prompt guides the conversation, and the backend makes the final decision.",
              },
            ],
          },
        ],
      },
      {
        id: "consent",
        title: "Outbound calls and consent",
        blocks: [
          {
            kind: "p",
            text: "Outbound calling can annoy people, or break rules, if it's careless. The platform has several checks:",
          },
          {
            kind: "list",
            items: [
              { text: "The user confirms consent when adding contacts." },
              { text: "Calls go out only within the campaign's calling hours." },
              { text: "Replying STOP to a text adds that number to a do-not-contact list." },
              { text: "Unanswered calls are retried on a schedule." },
              { text: "A campaign won't start a call without enough credits." },
            ],
          },
        ],
      },
      {
        id: "testing",
        title: "Testing and operations",
        blocks: [
          {
            kind: "list",
            items: [
              { lead: "Unit tests", text: "cover billing, credits, booking rules, provisioning and webhooks." },
              {
                lead: "End-to-end tests",
                text: "run full journeys across products, from sign-up through payment to product access.",
              },
              {
                lead: "Local setup",
                text: "the whole platform runs on a developer's machine, with test versions of outside services.",
              },
              {
                lead: "Deployment",
                text: "Docker, GitHub Actions and Terraform on AWS, with SQS and EventBridge Scheduler for background work.",
              },
            ],
          },
        ],
      },
      {
        id: "learned",
        title: "What we learned",
        blocks: [
          {
            kind: "list",
            items: [
              {
                lead: "The model is a small part of the product.",
                text: "Setup, billing and failure handling took more thought than the prompts.",
              },
              {
                lead: "Time zones matter on every call.",
                text: "A receptionist that gets the day wrong loses trust at once.",
              },
              {
                lead: "Give the agent a way out.",
                text: "A clear error it can explain is better than silence or a made-up answer.",
              },
              {
                lead: "Expect every event twice.",
                text: "Payments, calls and queue messages all repeat sooner or later.",
              },
            ],
          },
        ],
      },
      {
        id: "stack",
        title: "Stack",
        blocks: [
          {
            kind: "stack",
            rows: [
              {
                label: "Backend",
                value: "NestJS · TypeScript · PostgreSQL with Prisma · MongoDB · Redis-backed queues",
              },
              { label: "Frontend", value: "Next.js · React · TanStack Query · Tailwind CSS" },
              { label: "Voice and AI", value: "Vapi · ElevenLabs · Twilio · OpenAI" },
              {
                label: "Integrations",
                value: "Google Calendar · Google Sheets · Slack · custom HTTP tools · Stripe",
              },
              {
                label: "Cloud",
                value: "AWS (SQS, EventBridge Scheduler, S3, SES, Cognito) · Terraform · Docker · GitHub Actions",
              },
            ],
          },
        ],
      },
      {
        id: "engagement",
        title: "The engagement",
        blocks: [
          {
            kind: "p",
            text: "We designed and built the platform for Omidnetcare, from the first version to production. It is live at aurasolveai.com.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can you build a voice agent for my business?",
        a: "Yes. We can build a single receptionist for one company or a platform that serves many customers.",
      },
      {
        q: "Should we use a managed voice platform or build our own?",
        a: "We usually suggest starting with a managed one, because it gets you to real calls sooner. Building your own makes sense once call volume or special requirements justify the extra work.",
      },
      {
        q: "Can the agent use our existing systems?",
        a: "Usually, if they have an API. AuraSolveAI connects to calendars, spreadsheets, Slack and custom HTTP endpoints during a call.",
      },
      {
        q: "How do you stop an AI agent from doing the wrong thing?",
        a: "We limit what it can do, check each action in the backend, and give it a safe option such as taking a message or transferring to a person.",
      },
    ],
    cta: {
      title: "Planning a voice AI product?",
      text: "Send us a short note about the product, the problem and your timeline. An engineer replies within one working day.",
    },
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
