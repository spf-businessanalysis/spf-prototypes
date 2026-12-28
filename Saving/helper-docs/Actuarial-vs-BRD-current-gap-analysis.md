# Current gap analysis between Actuarial document and the BRD

**Review updated:** 28 December 2026

**Actuarial source:** `Saving/helper-docs/Actuarial Doc final.docx`

**BRD source:** `Saving/Full-BRD/Saving-Full-BRD.html`

## Current conclusion

The 17 reviewed points have management decisions. The approved decisions are now reflected in the BRD and impacted prototypes. Points 7 and 9 remain deferred and were not added as current-release requirements.

## Decisions applied

1. **180-month test:** Count 180 calendar months from the first contribution or deposit, regardless of continuity. Show elapsed and remaining months.
2. **Employer role before Account 2 payment:** Send an informational notification only. No claim, response, approval, waiting period or blocking status is required.
3. **Late contributions after payment:** If final withdrawal is not complete, Reserve 2 recovers the financed amount and any excess goes to Account 1. If final withdrawal is complete, the whole amount goes to Reserve 2, with separate recovery and excess entries where applicable.
4. **Payment plan:** Allow lump sum, periodic payments, or an initial lump sum followed by periodic payments. The bank account comes from Malaa only. The member may amend the plan later subject to rules. A plan may be defined by number of payments or payment amount. Actual returns are settled in the final payment. No annual escalation was adopted.
5. **Third-party deposits:** Excluded. Voluntary deposits are accepted only from the member or the employer for the member.
6. **8% late-payment amount:** The original late contribution and recalculated return go to the member. The full 8% additional amount goes to Reserve 2.
7. **Reserve funding sources:** Deferred. No new requirement was added.
8. **Member indicators:** Existing indicators were retained and the 180-month progress and current payment-plan information were added. Geometric return and all member/employer guarantee values or status were excluded.
9. **Financial-planning tools:** Deferred. No new module was added.
10. **Voluntary registration age:** Keep the configurable current value of 15 years.
11. **Non-Omanis outside mandatory coverage:** Allow voluntary registration after checking the Ministry of Labour occupation code or commercial-registration evidence. Account 1 only.
12. **Acquisition of Omani nationality:** Use transaction code `TRF-NAT-A2-A1` for the Account 2 to Account 1 transfer.
13. **Non-Omani cancellation check:** Query active employment-cancellation requests. An active matching request allows immediate submission and processing. Add a KPI for paid requests where cancellation later completed versus not completed.
14. **Accumulation guarantee visibility:** Internal only. Do not show the guarantee value, status or reserve top-up to the member or employer. Show only the final approved entitlement.
15. **Minimum instalment:** Configurable, with an initial value of OMR 100.
16. **Death payments:** Pay an adult heir directly to the bank account returned by Malaa. Transfer a minor heir's share to the competent court using Supreme Judicial Council data.
17. **Voluntary exit:** There is no voluntary-exit service. A member may stop deposits without an exit request. The exit screen, navigation item, user story and operating rules were removed.

## Items verified as already aligned in the current BRD

1. Account 2 is transferred to Account 1 before payment, including the applicable guarantee top-up. Account 2 becomes zero and payment is made from Account 1.
2. Account availability, Account 1 continuity at zero balance, Account 2 reactivation after return to covered work, separate accumulation periods and a fresh guarantee period are covered.
3. Monthly balance and return calculation, including ordinary withdrawals from the return base.
4. Provisional 2% return and recalculation after the annual rate is announced.
5. Retrospective processing of late and partially paid contributions before entitlement.
6. Annual guarantee calculation and recalculation at entitlement.
7. Reduction of the guarantee for debt deductions from Account 2.
8. Higher-of actual Account 2 balance and guarantee, funded by Reserve 2 when needed.
9. Separate treatment of surplus contributions and retained surplus returns.
10. SPF debt is settled from the voluntary balance before the mandatory balance.
11. Death during periodic payments stops future payments and routes the remaining balance through the death-payment process.
12. Quarterly payment frequency is supported.
13. Notifications, channels and delivery tracking are covered.
14. Multiple-employer treatment applies to Omanis through surplus or optional deposits. The actuarial document should state this scope explicitly.

## Pending management decisions

- Detailed sources and governance for Reserve 1 and Reserve 2.
- Financial-planning tools and their implementation phase.
