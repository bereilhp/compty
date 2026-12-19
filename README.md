# Compty

A simple practice site for the CompTIA exams. Core 1 has a 560-question bank;
Core 2 has 110 questions; Server+ has 647.
Choose Mini mode for 10 random questions, Small mode for 30, Study mode for 90
with immediate feedback, or Exam mode for 90 followed by an answer review.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available exams

| Exam | Code | Objectives | Practice questions | Domains |
| --- | --- | --- | ---: | --- |
| CompTIA A+ Core 1 | 220-1201 | V15 | 560 | Mobile Devices; Networking; Hardware; Virtualization and Cloud Computing; Hardware and Network Troubleshooting |
| CompTIA A+ Core 2 | 220-1202 | V15 | 110 | Operating Systems; Security; Software Troubleshooting; Operational Procedures |
| CompTIA Server+ | SK0-005 | V5 | 647 | Server Hardware Installation and Management; Server Administration; Security and Disaster Recovery; Troubleshooting |

## Practice modes

The setup screen lists modes in this order:

1. **Mini mode** — up to 10 random questions from the selected exam's bank.
2. **Small mode** — up to 30 random questions from the selected exam's bank.
3. **Study mode** — up to 90 random questions, with immediate answers and explanations.
4. **Exam mode** — up to 90 random questions, followed by a score and answer review.

Every mode samples without repeats within a session. Question banks include
single-answer, multiple-response, and original performance-based tasks. PBQ-style
items use short simulated configuration or troubleshooting scenarios with
multiple task parts; the results award partial credit by task part. All materials
are for practice and are not real CompTIA exam questions.

## Question bank

Exam details live in `data/exams/index.json`; each exam points to a JSON question
bank in `data/exams/`. The project's original questions are based on the published
exam objectives. See CompTIA's [Core 1 objectives](https://assets.ctfassets.net/82ripq7fjls2/1oSdlyujpaX3GrM0rir6Ge/91afb2be72785281e8fb4c0d9a70c6f4/CompTIA-A-220-1201-Exam-Objectives-3.0.pdf)
and [Core 2 objectives](https://assets.ctfassets.net/82ripq7fjls2/6I8WL66IBa1AUovioDGrnM/f74a7eca336fd4e4c8e723a1f893086d/CompTIA-A-220-1202-Exam-Objectives-3.0.pdf).
They are not real exam questions. CompTIA's Server+ objectives list multiple-choice
and performance-based questions and specify a maximum of 90 questions per exam.
Sessions use as many questions as the selected bank contains, up to the mode limit.
The Server+ bank follows the published
[SK0-005 objectives](https://comptiacdn.azureedge.net/webcontent/docs/default-source/exam-objectives/comptia-server-sk0-005-exam-objectives-%285-0%29.pdf).

Compty is an independent project and is not affiliated with or endorsed by
CompTIA.

## License

MIT. See [LICENSE](LICENSE).
