# CyberAssist — NCRP Hackathon Prototype v6

A self-contained mock implementation of a citizen-facing financial-fraud reporting journey inspired by the National Cyber Crime Reporting Portal.

## Important demo behavior
- The **Judge Demo starts blank**. It does not silently pre-fill incident details or silently attach evidence.
- On the Evidence step, the judge can explicitly choose **Use built-in sample evidence**. The sample is already analysed locally, so there is **no waiting/OCR scan** for the built-in sample.
- The built-in sample evidence is the actual `assets/bank_transaction_demo.png` file and contains: HDFC Bank, 26 Aug 2026, 20:31, Rs 35,000, UTR 123456789012.
- Uploading the same sample file again is detected as a duplicate and does not start another scan.
- Uploaded image/text evidence is analysed separately. A scan timeout/failure never invents values.
- Evidence with no readable transaction details is rejected and must be removed/replaced before continuing.
- Evidence/entered conflicts are highlighted. Extracted evidence can fill missing incident fields, but it does not silently overwrite conflicting user values without showing the conflict.
- The user's original description is preserved separately from the generated structured portal description.
- Explicit amounts, UTRs, dates, times and supported bank names written in the user's description are checked for consistency with the structured/evidence values.
- Submission remains blocked while consistency errors exist.
- The Evidence **Save & Continue** button is disabled until evidence analysis is actually complete and usable, preventing the previous endless-wait state.

## Other features
- Government-style navigation and visual language
- Financial-fraud guided workflow
- DigiLocker consent/import simulation
- Local draft saving and recovery
- Review before submission
- Mock acknowledgement number and complaint tracking
- Immediate 1930 guidance
- Mock backend; no real government submission

## Run locally
```bash
npm.cmd install
npm.cmd start
```

Open `http://localhost:4173`.

## Demo path
1. Home → **Open Judge Demo**
2. Choose a financial-fraud category
3. Type the incident details yourself
4. Evidence → **Use built-in sample evidence**
5. Confirm the extracted details
6. Your Details → optionally demonstrate DigiLocker simulation
7. Review → Submit
8. Track your Complaint → use the generated acknowledgement number

## Mock login
- Mobile: any valid 10-digit number
- OTP: `123456`

> This is a hackathon prototype. It does not submit a real complaint to any government system.
