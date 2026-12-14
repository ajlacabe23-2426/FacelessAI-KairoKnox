# December 5 finishing sprint — private production review gate

Existing backlog only. Creator confirmed on December 5 that Program Your First AI Agent and How to Buy a Car are finished and already posted; friendship episode also remains closed. Publication URLs and dates have not been independently verified. Do not regenerate, re-edit, or repost these three episodes. No publication, paid generation, or private audio committed. This document is a production handoff, not a completed render. Preserve original assets, compositions, and the approved November 18 voice locally. Do not substitute placeholder narration.

## Evidence and reconciliation
- Main: video-engine/src/episodes/episodePlans.ts and docs/production/2026-11-24_FLUID_EPISODES.md.
- PR #28: asset-driven cinematic engine; PR #27: car episode; PR #26: Nvidia chart correction; PR #21: explanation depth; PR #29: editorial promotion rules. Do not merge indiscriminately.
- Actions artifact catalog contains unexpired November 26 visual reviews for AgentProgrammingFluid60, PromptEngineeringFluid60, CarBuyingFluid60 and NvidiaEconomyFluid60. November 24 review-voice artifacts exist but voice identity and final sync are unverified. Artifact metadata is not playback evidence.
- No native final video or approved voice asset is present in this checkout. No final post-ready claim.

## A. Flagship long-form: The Race to Rebuild Digital Trust
Target 3:30–4:00, estimated from draft and pauses; native 1080x1920/60. Deep black, electric teal, realistic data-center and laboratory assets already approved by creator when recoverable; do not silently replace. Camera follows a single data packet through distinct environments; use original diagrams, meaningful object interactions, and restrained sound. No operational attack demonstration.

Alternate openings: (1) A medical record stolen today might still become readable years from now. (2) The biggest encryption upgrade may start before the machine capable of breaking today's public-key systems exists.
Selected: consequence-first. First frame shows encrypted packet traveling from hospital to a protected archive; explicit label ILLUSTRATION. Intended audience: technically curious general viewers. Payoff: explain differences among encryption, signatures, hashes, AI research, quantum algorithms and migration. No score claimed before render inspection.

### Narration and shot map (provisional; re-time to recorded waveform)
**00:00–00:21 — The clock begins.** 
A medical record can remain sensitive for decades. Now imagine that somebody obtains an encrypted copy today. They cannot read it, but they do not have to delete it either. What if a future breakthrough makes that protection weaker? That possibility is one reason the government wants organizations to upgrade cryptography now.
Visual: moving encrypted packet, archive and years passing; no real patient information.

**00:21–00:48 — The December 2 warning.**
On December second, the NSA, CISA and the Office of the National Cyber Director said that leading American AI companies had disclosed mathematical discoveries affecting some cryptography in use. The important qualification: officials did not assess those discoveries as an immediate, widespread threat. Separately, the NSA urged national security system operators to accelerate their transition to post-quantum cryptography. That is a warning to prepare, not evidence that every bank account is suddenly exposed.
Visual: dated agency cards and a two-column evidence/unknown display. Source S1/S2.

**00:48–01:15 — Three different jobs.**
Cryptography is not a single lock. Encryption keeps information confidential. Digital signatures help verify who authorized a message or software update. A cryptographic hash creates a fixed-length fingerprint of data. They are different jobs. When you visit a secure website, several cryptographic mechanisms work together to establish trust and protect the connection. Weakening one does not mean every other mechanism has failed.
Visual: one document splits into ciphertext, signed package, hash fingerprint; then recombines in browser connection.

**01:15–01:43 — RSA and elliptic curves.**
RSA and elliptic-curve cryptography rely on mathematical problems that are difficult for conventional computers to solve at the sizes used in real systems. A sufficiently capable fault-tolerant quantum computer could change the difficulty of those problems through Shor's algorithm. That is not a statement that such a machine is already available, or a prediction of the date it will arrive. Today's migration decisions must account for uncertainty.
Visual: conceptual classical scaling vs quantum risk; no key cracking steps, no numerical arrival forecast. S3.

**01:43–02:09 — SHA is not RSA.**
SHA-256 is a hash function, not a public-key encryption algorithm. Quantum search can theoretically reduce the work for certain brute-force searches, but that is different from Shor's effect on RSA or elliptic curves. We should not describe a mathematical advance, an AI benchmark, or a quantum experiment as proof that SHA-256 is broken. The public announcement does not establish a general RSA or SHA-256 break by AI.
Visual: fixed-size hash fingerprints and separate threat cards; avoid inaccurate comparable time estimates.

**02:09–02:35 — Why start before the deadline?**
Think about how long hospitals retain records, how long industrial equipment stays deployed, and how many software updates depend on signatures. A device purchased today might be operating years from now. If the cryptography is embedded in hardware or firmware that is difficult to update, replacing it can be costly. And encrypted records collected today may remain valuable later. The upgrade is not simply downloading a patch.
Visual: archive, firmware, device lifetime timeline; S2.

**02:35–03:01 — The replacement.**
In 2024, NIST finalized three post-quantum standards. ML-KEM is designed for establishing shared secrets. ML-DSA and SLH-DSA provide digital signature schemes. On December third, NIST reaffirmed confidence in these standards after reviewing the recent research. They are designed to resist known classical and quantum attacks, not guaranteed invulnerable forever. These standards can run on conventional computers. The transition is about better mathematics and engineering, not buying a quantum computer for every server.
Visual: three labeled standards connected to key establishment and signature jobs; S3/S4/S5.

**03:01–03:28 — The real infrastructure problem.**
An organization must find where cryptography is used, understand the sensitivity and lifetime of the data, check vendor support, and test replacements for compatibility. It also needs systems that can change algorithms without rebuilding everything. Banks, cloud providers, hospitals and government systems have different constraints. That is why migrating digital trust is an infrastructure project, not a single algorithm swap.
Visual: dependency graph, inventory, compatibility check, staged migration and updateable components. S2/S3.

**03:28–03:42 — Payoff.**
The race is not just about who builds the next powerful computer. It is about whether the systems people depend on can adapt before their old assumptions stop holding. Digital trust is not permanent. It has to be maintained.
Visual: return to the original medical record, now protected by an illustrative updated system; quiet final line, no fake assurance.

Source ledger (checked December 5):
S1 https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/
S2 https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
S3 https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/
S4 https://csrc.nist.gov/Projects/Post-Quantum-Cryptography
S5 https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security — December 3, 2026: confidence in NIST PQC standards remains; reassess longevity of quantum-vulnerable encryption.
Review quantum-search explanation against a suitable primary technical reference before record; no claim of a demonstrated practical break.

## B. Long-form completion queue
Target 2:45–4:00 only where the explanation earns the time. No duplicate remake. Use recovered original cuts and perform localized revisions.
- **CLOSED — Program Your First AI Agent:** creator-confirmed complete and posted; retain historical artifacts only.
- Prompt AI Like an Engineer: use the same synthetic incident log for two prompts. Show the actual outputs, mark which factual claims can be traced to log lines, validate the output shape, and compare using the same rubric. No fabricated performance. End on specification versus persuasion.
- **CLOSED — How to Buy a Car:** creator-confirmed complete and posted; retain historical artifacts only.
- AI and College Degrees: contrast tasks, credentials, apprenticeship and assessment rather than predicting all degrees disappear. Require original job/task example and dated evidence.
- AI and Tutoring: contrast adaptive practice with teacher-led diagnosis and human support; no unsupported learning-gain claims. Show one worked feedback loop with synthetic example.
- Remote Jobs: distinguish remote work, automatable tasks and labor demand; show a realistic work process rather than guaranteeing job losses.
- AI and Professional Qualifications: distinguish credential, regulated scope, actual competence and continuing education; check jurisdiction-specific requirements before claims.
- Nvidia: factual hold pending independent confirmation of every leadership, market and political claim; no unverified allegations. Do not publish existing chart review until cleared.

## C. Short-form queue
### Trump Accounts (existing topic; 35–45 seconds)
Narration: If your child was born from January first, 2025, through December thirty-first, 2028, there is a federal program worth checking. Eligible U.S. citizens with a valid Social Security number can receive a one-time thousand-dollar contribution to a Trump Account. The IRS says some children have been automatically enrolled since October first, 2026, but the thousand-dollar contribution still requires an election. Check the official IRS guidance for Form 4547 and the pilot contribution option. This is money for a child's account, not an immediate cash payment to the parent. Whatever your politics, understand the benefit and the eligibility rules.
Visuals: date range -> eligibility -> contribution into account, not cash -> Form 4547 label -> IRS.gov. No private account screenshots, no future value promise. Source https://www.irs.gov/faqs/trump-accounts-frequently-asked-questions and https://www.irs.gov/newsroom/4-million-children-have-been-signed-up-for-trump-accounts-with-1-million-claiming-the-1000-pilot-program-contribution
Caption: The $1,000 Trump Account pilot contribution has specific eligibility and election rules. See IRS.gov for current details. #TrumpAccounts #FinancialEducation #IRS

### The Megawatt Bottleneck (existing topic; 70–80 seconds)
Narration: The AI economy has a physical bottleneck. A company can order more chips, but those chips need somewhere to run. A data center needs electrical service, cooling, backup power and equipment that connects it to the grid. When many large facilities request power in the same region, the constraint can shift from computing hardware to local grid capacity and construction schedules. A substation changes voltage so power can be delivered where it is needed. Transformers, switchgear and cooling systems are not optional decorations; they are part of the infrastructure. But adding capacity takes engineering, permits, equipment and time. That can reshape where data centers are built and where capital is spent. It does not mean every electricity supplier or equipment manufacturer will benefit equally. The important idea: software can scale quickly, while the physical systems supporting it may not. The next time you hear about a new AI model, ask what it takes to power the computers behind it.
Visual: continuous camera pulls out from chip -> rack -> electrical equipment -> substation -> regional map, each link labeled; no unsourced numeric projections. Verify authoritative energy sources before recording. Caption: AI infrastructure goes beyond chips: electricity, substations, transformers, and cooling. #AIInfrastructure #DataCenters #ElectricGrid #Energy

### Existing Micro Learning / Signal Kut reviews
Session Tokens, Supabase/Docker/Vercel, API Classroom, Warehouse Reliability, and CrowdStrike outage: recover latest originals; retain source labels; replace temporary review voice only with approved narration; inspect actual exports. FBI ARTEX topic remains fact-check hold. Do not duplicate published items.

## D. Release acceptance (all episodes)
- Source ledger reviewed; facts vs illustrative demonstrations clear; rights and footage checked.
- Native 60fps original motion, layer depth, purposeful camera, scene variation; no still-image substitute.
- Approved voice recovered and duration aligned; actual caption timestamps generated from final audio and inspected.
- Full-playback review (mobile safe areas, text collisions, audible mix, continuity); ffprobe confirms video/audio streams, dimensions, frame rate, duration.
- Export private MP4 + companion ZIP with captions and topic-specific post copy; hash artifacts. Creator review required before posting. No fabricated quality score, no post without explicit final approval.
