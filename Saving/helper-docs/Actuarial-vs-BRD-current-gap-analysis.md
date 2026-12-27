# Current gap analysis: `Actuarial Doc final.docx` vs `Saving-Full-BRD.html`

**Review date:** 27 December 2026  
**Actuarial source reviewed:** `Saving/helper-docs/Actuarial Doc final.docx` (last modified 23 December 2026)  
**BRD source reviewed:** `Saving/Full-BRD/Saving-Full-BRD.html` (last modified 27 December 2026)

## Executive conclusion

The current BRD already incorporates many actuarial rules that were missing from earlier versions. However, it is **not yet fully aligned** with the final actuarial document.

The review identified:

- **6 high-impact direct conflicts** that can change eligibility, account balances, investment returns, or payment processing.
- **5 material scope gaps** where the actuarial document requires functionality or business rules that the BRD does not currently contain.
- **3 conditional differences** that require Board, legal, financial, or accounting approval before the BRD should adopt them.

The most important unresolved issue is the actuarial document's two-account model. It requires Account 2 to be transferred to Account 1 before payment, while the BRD treats the two accounts mainly as financial pools under one personal account and pays the entitlement without the required inter-account transfer. Several other differences depend on this decision.

## A. Direct conflicts requiring a decision and BRD update

### 1. Account 2 must be transferred to Account 1 before payment

**Priority:** Critical  
**Type:** Architecture, accounting, investment return and payment conflict

**Actuarial document**

- Sections 3.3, 5.5, 6.4 and 6.5 require the amount at entitlement from Account 2, including any accumulation-guarantee top-up, to be transferred to Account 1.
- Account 2 becomes zero after the transfer.
- Every payment to a member must be made from Account 1; direct withdrawal from Account 2 is prohibited.
- The transferred amount earns Account 2 return in the transfer month and Account 1 return from the following month.
- The transfer is excluded from the annual voluntary-deposit limit and retains its original source and history.
- A withdrawal of the transferred amount in the same month must not reduce the original Account 1 opening balance used for that month's return.

**Current BRD**

- BR-INV-05 and the account structure at HTML lines 2261 and 2452 keep one personal account and describe Account 1 and Account 2 mainly as financial pools at Fund level.
- There is no general entitlement transfer from Account 2 to Account 1.
- BR-INV-07 at line 2455 deducts every withdrawal from the opening-balance return base, without the actuarial same-month transfer exception.

**Required BRD change**

Add a complete inter-account transfer process covering the transfer trigger, employer condition, guarantee top-up, transfer-month return, zeroing Account 2, source/history retention, deposit-limit exclusion, journal entries, reconciliation and same-month withdrawal exception. Update BR-INV-05, BR-INV-07, payment functional requirements, data requirements, Oracle mappings, transaction history, reports and acceptance criteria together.

This should be treated as one architectural decision; implementing only part of it will create balance and return inconsistencies.

### 2. Account availability, continuity, reactivation and accumulation periods

**Priority:** Critical  
**Type:** Account lifecycle and duplicate-guarantee risk

**Actuarial document**

- Section 3.4 stores an account-level status: **available for withdrawal** or **not available for withdrawal**.
- Account 1 remains open even when its balance reaches zero unless a specific closure rule applies.
- If a non-Omani member returns to covered employment, Account 1 becomes unavailable and periodic payments are suspended unless another entitlement condition remains satisfied.
- Account 2 is reactivated for the new employment period.
- The accumulation guarantee restarts from zero and covers only contributions due in the new accumulation period. Historical periods remain separately traceable.

**Current BRD**

- Eligibility is checked mainly when a request is submitted; no persistent withdrawal-availability state is defined.
- FR-60 at line 1620 requires confirmation of final account closure and warns of the end of future returns, which directly conflicts with keeping Account 1 open at zero.
- The BRD has no complete reactivation rule and no concept of separate accumulation periods for restarting the guarantee.

**Required BRD change**

Add account lifecycle states and event rules for entitlement, return to employment, suspension/resumption of payments and reactivation. Replace the general Account 1 closure requirement with the actuarial continuity rule. Introduce an `accumulation period` entity or equivalent data structure so previously settled contributions and guarantee top-ups cannot be counted a second time.

### 3. The 180-month entitlement test is defined differently

**Priority:** Critical  
**Type:** Statutory eligibility conflict

**Actuarial document**

- Section 6.1 and Technical Methodology item 7 measure 180 months from the date of the first contribution or deposit, regardless of whether later contributions or deposits are continuous.
- The member dashboard is also expected to show elapsed and remaining months on that basis.

**Current BRD**

- The entitlement text at line 600 and BR-DIS-07 at line 2477 require the member to have **paid monthly contributions or deposits for at least 180 months**.

**Effect**

The actuarial rule is elapsed time; the BRD rule is the number of paid months. A person who makes one deposit and then makes no deposit for 15 years could qualify under the actuarial wording but not under the BRD wording.

**Required BRD change**

Do not silently replace BR-DIS-07. Obtain a formal legal/Board decision because the actuarial document itself is internally cautious: Action Point 10.1 recommends formal Board approval, while another note says no action is needed, and Appendix A classifies the matter as `Confirmation required`. After the decision, update the eligibility rule, calculation logic, member indicator, user stories, reports and test scenarios consistently.

### 4. Employer approval versus employer consultation before Account 2 payment

**Priority:** High  
**Type:** Workflow ownership and payment-control conflict

**Actuarial document**

- Sections 2.4, 3.3 and 6.4 make the last employer's approval a condition for transferring and paying Account 2.
- The document also mentions approval from all employers in a multiple-employer case and lists special handling for no response, insolvency, disputes, death, disability and a member who has already left Oman.

**Current BRD**

- Lines 661–666, the related functional requirements, and BR-OBL-07A at line 2521 send the request to the employer only to declare and evidence outstanding claims.
- The SPF employee determines the settlement amount. If the employer does not answer within the configurable 10-working-day period, processing continues using available information.
- The BRD contains no employer approval as a legal precondition to payment.

**Required BRD change**

Decide whether the employer is an **approver** or only a **claim respondent**. If actuarial approval is adopted, define the response deadline, deemed approval, insolvent/closed employer rule, disputed claim route, death/disability rule, already-departed worker rule and which employer(s) must approve. If the BRD model is retained, the actuarial document should be corrected so it does not state that approval is mandatory.

### 5. Late employer contributions received after final payment have different destinations

**Priority:** High  
**Type:** Financial entitlement conflict

**Actuarial document**

- Section 5.4, table `Late contributions received after entitlement`, states that after transfer to Account 1 the late contribution and applicable return are reconciled against amounts previously financed by Reserve 2, and **any additional entitlement is credited to Account 1**.

**Current BRD**

- FR-194 at line 1761 and BR-DIS-14 at line 2480 send the entire subsequently collected contribution and its return to Reserve 2 after payment, using two journal entries: the amount previously financed and any excess.

**Required BRD change**

Obtain a financial/legal decision on the excess. If the actuarial rule governs, amend FR-194 and BR-DIS-14 so only the recoverable reserve-financed amount goes to Reserve 2 and any residual entitlement goes to the member's Account 1. If the BRD decision governs, amend the actuarial methodology and its technical table.

### 6. Periodic payment design and mixed lump-sum/periodic payment

**Priority:** High  
**Type:** Payment product and calculation conflict

**Actuarial document**

- Sections 1 and 6.5 allow a lump sum, regular payments, or a combination of both.
- The member chooses the commencement month and year.
- The member can define: payment amount, payment duration, age range, or final payment date.
- Payments may be level or increase annually by a selected rate.
- The member may activate automatic withdrawal and later modify, suspend or resume the arrangement.
- Additional lump-sum withdrawals and voluntary deposits are permitted during the payment period.
- Projections are recalculated after specified events, but the actual arrangement is not changed without member approval except for agreed annual increases, loss of entitlement or exhaustion of savings.
- The actuarial document explicitly says programmed withdrawals are not a guaranteed lifetime pension.

**Current BRD**

- Line 621 prohibits choosing part of the balance and leaving the remainder in the account.
- Lines 1416 and 1420 and BR-DIS-01/01A/01B at lines 2469–2471 require the full approved amount to be divided equally over a fixed number of monthly, quarterly or yearly payments.
- The first payment is made on approval, rather than on a member-selected commencement date.
- A final settlement payment distributes the remaining accumulated return.
- There are no rules for annual increases, modifying/suspending/resuming an arrangement, extra lump-sum withdrawals, deposits during payment, or approval of projection-driven changes.

**Required BRD change**

Choose between the fixed BRD instalment model and the actuarial programmed-withdrawal product. If the actuarial design is adopted, replace BR-DIS-01A/01B and add the four option types, member-selected start date, annual escalation, automatic withdrawal, lifecycle controls, recalculation triggers, approval rules and the non-lifetime-pension disclosure. Do not implement the actuarial design until detailed mathematical and programming specifications are approved; section 6.5 currently says these can be produced by an AI engine and does not contain implementation-grade formulas.

## B. Material business rules or functions missing from the BRD

### 7. Third-party voluntary deposits

**Priority:** High  
**Type:** Missing source of funds and KYC/control rules

**Actuarial document**

- Sections 2.1, 2.2, 2.3 and 5.2 allow an individual third party to deposit for a member.
- The deposit is classified as member voluntary deposit, counts against the member's annual limit and retains depositor information.

**Current BRD**

- BR-DEP-02/02B at lines 2420–2422 define only the member and employer as deposit sources, each with a separate limit.
- There is no third-party deposit process, consent rule, payer identification, AML/KYC control, refund rule or reporting treatment.

**Required BRD change**

Either add third-party deposits with depositor identity, member consent/notification, AML/KYC, payment/refund, annual-limit allocation and reporting rules, or record an explicit approved exclusion and correct the actuarial document. The governing meaning of “other persons” and its deposit-limit treatment should be formally confirmed first.

### 8. Allocation of the 8% late-payment penalty

**Priority:** High  
**Type:** Missing financial allocation rule

**Actuarial document**

- Section 5.4 allocates the recalculated investment return caused by the late contribution to the member.
- The remaining penalty goes to Reserve 2: `Reserve 2 = penalty − member share`.
- If the credited Account 2 return exceeds the penalty rate, Reserve 2 funds the difference.
- Final annual return announcements may require adjustment of the allocation.

**Current BRD**

- BR-PEN-01 to 01B at lines 2531–2533 define the compound 8% formula and partial-payment treatment but do not define the member/reserve allocation.
- BR-GL-05 at line 2555 does not identify net penalties as a Reserve 2 funding source.

**Required BRD change**

Add an approved allocation and accounting rule, including annual true-up and the case where the member's recalculated return exceeds the penalty. This requires a Board/financial decision because directing the penalty to Reserve 2 may rely on the Board's power to approve additional reserve sources.

### 9. Complete funding sources for Reserve 1 and Reserve 2

**Priority:** Medium–High  
**Type:** Missing financial governance

**Actuarial document**

- Section 4.2 lists allocation from the respective account's investment return, reserve investment return, gifts/donations and loans from other insurance branches for both reserves.
- It additionally lists net late-payment penalties and recovery of guarantee-financed amounts for Reserve 2.

**Current BRD**

- BR-GL-05 describes Reserve 2 obligations and the recovery source but not the complete sources for either reserve.

**Required BRD change**

Add the full funding-source matrix, accounting treatment, approval authority, loan policy, allocation mechanism, target reserve level and adequacy review. Keep the penalty source conditional on the decision in finding 8.

### 10. Member-facing account indicators are only partly covered

**Priority:** Medium–High  
**Type:** Missing portal/app requirements

**Actuarial document**

- Section 7 defines approximately 20 member indicators and downloadable views.
- Material items not fully specified in the BRD include: geometric average annual return; monthly and annual statements separately by account; contribution due/paid/outstanding by employer and employment period; elapsed/remaining period toward 180 months; available versus unavailable savings; account-transfer information; current periodic-payment arrangement and projections; and clear separation of actual, provisional, estimated and projected values.

**Current BRD**

- It contains extensive staff dashboards, reports, transaction history and statements.
- FR-195 now covers the accumulation-guarantee amount, calculation date and estimated top-up.
- It does not specify the full actuarial member dashboard, and no geometric-average return requirement was found.

**Required BRD change**

Add a dedicated member-dashboard functional-requirements group and data dictionary. At minimum include the geometric average, due/paid/outstanding employer contributions, announced versus provisional returns, actual versus projected values, and the 180-month progress indicator after finding 3 is decided.

### 11. Financial planning tools are absent

**Priority:** Medium–High  
**Type:** Major missing scope

**Actuarial document**

- Section 8 requires Simple and Advanced Financial Planning Tools.
- The functions include four objective types, required savings, future lump sums, wage growth, contribution pauses, inflation, different return assumptions, scenario comparison, multiple objectives without double-counting the same savings, statutory pension integration, saving plans, monitoring, automatic projection updates and downloadable monthly/annual projections.

**Current BRD**

- No equivalent financial-planning module, inflation model, savings-plan function or scenario engine is specified.

**Required BRD change**

Make an explicit scope decision: current release, later phase, or exclusion. If included now, add an epic with calculation requirements, data, APIs, user stories, non-functional requirements and acceptance tests. Obtain the supporting document named by the actuarial file—`SPF Provident Scheme – Financial Planning Calculators and Technical Specifications`—because the final actuarial document does not provide the required formulas.

## C. Conditional differences—do not adopt without approval

### 12. Voluntary registration from birth versus age 15

**Priority:** Governance decision  
**Type:** Intentional current variance

**Actuarial document**

- Section 2.1 proposes voluntary participation for Omanis from birth, managed by parents/legal guardians for minors.
- Action Point 10.1 expressly says Board approval is needed.

**Current BRD**

- Line 1204, FR-190 at line 1757 and BR-REG-12 at line 2409 use age 15 and make it configurable after a Board decision.
- The BRD contains a minor/guardian lifecycle rule in FR-191 but does not allow registration from birth under the current value.

**Required BRD treatment**

The BRD should retain age 15 until a Board decision changes it. Add the decision dependency and, if approval is expected, prepare minor-account registration, guardian authority, deposit, withdrawal and handover-at-majority requirements rather than changing only the numeric setting.

### 13. Voluntary participation by non-Omanis outside mandatory coverage

**Priority:** Governance decision  
**Type:** Conditional missing population and workflow

**Actuarial document**

- Section 2.2 permits non-Omani workers and self-employed persons outside mandatory coverage to register voluntarily, subject to approved conditions.
- Action Point 10.1 says Board approval is required.

**Current BRD**

- BR-REG-05 says the Board may add categories, but there is no detailed registration, eligibility, account, deposit, exit or payment flow for this population.

**Required BRD treatment**

Do not treat this population as approved scope yet. Record it as a Board-dependent change request. If approved, add explicit eligibility evidence, residency/employment status, Account 1-only lifecycle, contribution/deposit limits, exit rules and servicing requirements.

### 14. Multiple-employer treatment

**Priority:** Legal/business confirmation  
**Type:** Population and approval conflict

**Actuarial document**

- Section 2.3 requires separate contribution/deposit records for each employer where a member has more than one employer.
- Section 2.4 comments that approval would be required from all employers in a multiple-employer case.

**Current BRD**

- BR-DEP-12 at line 2440 states that multiple employers do not arise for the non-Omani mandatory path and limits multiple-employer treatment to Omani voluntary deposits and surplus contributions.

**Required BRD treatment**

Confirm the legal employment model and intended population. If mandatory non-Omani multi-employment is possible, add employer-specific liabilities, unpaid contributions, claims and approval logic. If it is not possible, narrow the actuarial wording so it does not imply this scenario.

## D. Items verified as already aligned in the current BRD

The following actuarial points were checked and should **not** be reported as current gaps:

1. The monthly balance and return formula, including deduction of ordinary withdrawals from the return base.
2. Provisional 2% return before announcement and recalculation after the annual rate is announced.
3. Retrospective treatment of late and partially paid employer contributions before entitlement.
4. Annual accumulation-guarantee calculation, recalculation at entitlement and month-by-month three-decimal treatment (BR-DIS-12/13 and FR-195).
5. Reduction of the accumulation guarantee for debt deductions from Account 2, preventing restoration of deducted debt through the guarantee.
6. The higher-of actual Account 2 balance and accumulation guarantee, funded by Reserve 2 where required.
7. Acquisition of Omani nationality: stop mandatory contributions, transfer Account 2 to the voluntary/transfer account, apply transfer-month return, retain records and continue collecting outstanding contributions (FR-193 and BR-REG-14).
8. Separate treatment of surplus contributions and transfer of forfeited surplus returns to Reserve 1, subject to confirmation.
9. Priority for settling SPF debt from the voluntary balance, then the mandatory balance (BR-OBL-02).
10. Death during periodic payments: stop payments and route the remaining balance to the heirs, or to the savings system if there are no beneficiaries (BR-DTH-14).
11. Quarterly payment frequency is present in both documents, although its legal basis should remain documented as a business interpretation because Article 142 expressly mentions monthly and annual instalments.
12. Notifications, channels and delivery tracking are extensively covered in the BRD; the actuarial notification section does not create a major unresolved gap.
13. The Article 144 late-notification return restriction is covered by BR-PEN-04.
14. The start date for mandatory participation, 9% employer contribution, voluntary deposit minimum and annual limits, retrospective registration, investment-return announcement timing and three-decimal truncation are covered.

## E. Recommended decision order

1. **Decide the account architecture**: findings 1 and 2.
2. **Obtain legal/Board confirmation on eligibility and employer control**: findings 3, 4, 12, 13 and 14.
3. **Resolve financial ownership**: findings 5, 8 and 9.
4. **Decide the payment product**: finding 6 and its required calculation specification.
5. **Decide product scope**: findings 10 and 11.
6. Update the BRD, actuarial document and detailed specifications together, then run end-to-end regression scenarios for balance, return, guarantee, entitlement, re-employment, late payment and periodic payment.

## F. Important source-quality cautions

- The actuarial document contains requirements, working comments and approval notes in the same file. A statement in the document is not always an approved business rule.
- The 180-month treatment is internally inconsistent across the actuarial main text, Action Points and Appendix A. It requires a formal decision record.
- The programmed-withdrawal section lacks approved formulas and refers to generating them using an AI engine. This is not sufficient as an implementation specification.
- Employer approval rules are incomplete and contain unresolved comments. They need a formal workflow decision before being converted into requirements.
- Reserve funding, minimum/target savings limits, registration from birth and voluntary non-Omani participation are explicitly approval-dependent.

