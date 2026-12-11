# Compty

A simple practice site for the CompTIA exams. Choose Study
mode for immediate answers and explanations, or Exam mode to answer all 80
questions before reviewing your score.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available exams

| Exam | Code | Objectives | Practice questions | Domains |
| --- | --- | --- | ---: | --- |
| CompTIA A+ Core 1 | 220-1201 | V15 | 80 | Mobile Devices; Networking; Hardware; Virtualization and Cloud Computing; Hardware and Network Troubleshooting |
| CompTIA A+ Core 2 | 220-1202 | V15 | 80 | Operating Systems; Security; Software Troubleshooting; Operational Procedures |

## Question bank

Exam details live in `data/exams/index.json`; each exam points to a JSON question
bank in `data/exams/`. The questions are original practice material aligned to
CompTIA's published Core 1 and Core 2 objectives. They are not real exam
questions.

Compty is an independent project and is not affiliated with or endorsed by
CompTIA.

## License

MIT. See [LICENSE](LICENSE).
