/* =====================================================================
   English — translations of the remaining guides (general, FAQ employer section, employer,
   staff guides, media). Loaded after user-guide-i18n.js
   ===================================================================== */

/* ============================== GENERAL GUIDE ============================== */
I18N.en.system = {
  label:'General Guide', title:'General Guide to the Savings System',
  sub:'Definitions, objectives and scope; contributions and returns; employer obligations; the end-of-service gratuity; entitlement and payout; optional savings; and e-services.',
  aud:'everyone concerned with the Savings System: savers, employers and Fund staff',
  about:'This guide sets out the general framework of the Savings System: its definitions, objectives and scope; the rules on contributions, returns, employer obligations and the end-of-service gratuity; the cases of entitlement and payout; and the e-services. A separate guide for each user group complements it.',
  pages:()=>[
    {ch:'Introduction', k:'Chapter 1', title:'Introduction', body:
      T.p('The Savings System is an integrated digital financial system of the Social Protection Fund, established under the Social Protection Law promulgated by Royal Decree No. 52/2023 and its Executive Regulation issued by Decision No. R/7/2023.')+
      T.p('The system manages <b>mandatory savings</b> for non-Omani workers and <b>optional savings</b> for eligible groups, and is the official regulatory replacement for the end-of-service gratuity under Article (137) of the Law.')+
      T.kp([['9%','mandatory contribution on the full basic wage'],['100','OMR minimum optional deposit'],['≥ 2%','minimum annual return'],['1','unified personal account per saver']])+
      T.h('Main elements of the system')+
      T.ul(['<b>Mandatory savings:</b> automatic registration of all non-Omani workers, with a monthly contribution paid by the employer.','<b>Optional savings:</b> a voluntary scheme for persons aged 15 or over from the specified groups.','<b>Investment returns:</b> calculated monthly and not less than 2% a year.','<b>Unified personal account:</b> one multi-source account in Omani rials.'])
    },
    {ch:'Definitions', k:'Chapter 2', title:'Definitions', body:
      T.p('In this guide, the following terms have the meanings set out next to each:')+
      T.tb(['Term','Meaning'],[
        ['Savings System','The system managed by the Fund for mandatory and optional savings under Articles (136) onwards of the Law.'],
        ['Saver','The holder of an account in the Savings System, whether mandatory or optional.'],
        ['Mandatory savings','Savings applied automatically to non-Omani workers at 9% of the full basic wage, with no wage cap.'],
        ['Optional savings','Savings that the specified groups join voluntarily by formal request.'],
        ['Employer','The employer or its authorised representative in dealing with the system.'],
        ['Basic wage','The wage on which the mandatory savings contribution is calculated, as received from the Ministry of Labour.'],
        ['Unified personal account','One account per saver combining all deposit sources, with each source shown separately.']])
    },
    {ch:'Definitions', k:'Chapter 2', title:'Definitions (continued)', body:
      T.tb(['Term','Meaning'],[
        ['Opening balance','The settlement amount of the previous end-of-service gratuity deposited in the worker’s account after its invoice is paid.'],
        ['Investment return','The net return distributable to savers’ accounts at the approved annual rate.'],
        ['Contribution surplus','Contributions of an Omani worker above the set limit for the old-age, disability and death branch, as with several employment contracts, transferred monthly to the worker’s savings account.'],
        ['Direct deposits','Amounts the Fund deposits directly in the saver’s account, such as the contribution surplus.'],
        ['Agent','A person chosen by the saver to exercise set permissions on the saver’s behalf for a set period.'],
        ['Thiqa','The national digital identity gateway for signing in to the system.'],
        ['Mala’a','The source of local bank accounts linked to the civil number.']])
    },
    {ch:'Objectives of the Savings System', k:'Chapter 3', title:'Objectives of the Savings System', body:
      T.p('The Savings System aims to achieve a set of goals that strengthen social protection in the Sultanate of Oman and are consistent with its regional and international commitments:')+
      T.st([
        'Provide a form of social protection for non-Omani workers, which is essential to the well-being of workers, their families and their communities.',
        'Ensure that non-Omani workers receive the rights set out in the laws and legislation of the Sultanate of Oman.',
        'Meet the requests of countries and international organisations, as well as the requirements of international agreements.',
        'Provide a comprehensive, up-to-date database on non-Omani workers in the Sultanate of Oman, contributing to employment plans and policies.',
        'Link the non-Omani workforce database to the mechanisms for activating labour market and empowerment policy, as a core requirement of the social protection system.',
        'Maintain labour market stability and reduce labour disputes related to end-of-service gratuity entitlements.',
        'Facilitate the future exchange of benefits for non-Omani workers.'])
    },
    {ch:'Scope and covered groups', k:'Chapter 4', title:'Scope and Covered Groups', body:
      T.h('Mandatory savings')+
      T.ul(['Covers <b>all non-Omani workers</b>, even if the worker does not meet the conditions for registration in another social insurance branch.','A non-Omani worker aged 60 or over is registered in the savings branch alone, and the contribution is calculated.','Employment contracts registered for partners or owners of the establishment under the same commercial registration are excluded, through an automatic check with the Ministry of Commerce, Industry and Investment Promotion.'])+
      T.h('Optional savings')+
      T.ul(['Open to persons aged <b>15 or over</b> on the date the registration request is submitted, from the four groups specified in Article (136) of the Law.','The Board of Directors may add other groups.'])+
      T.nt('rule','Validity of registration','Registration in the system remains valid until stopped by the saver or the Fund, and a non-Omani worker is counted as registered automatically if registered in any social insurance branch.')
    },
    {ch:'Start of the Savings System', k:'Chapter 5', title:'Start of the Savings System', body:
      T.p('The start of the system goes through milestones that concern employers and non-Omani workers:')+
      T.tl([['December 2026','Launch of the awareness campaign on the Savings System.'],['Until 01/07/2027','Employers and workers review the basic wage and the date it has been paid from, and confirm or correct them.'],['July 2027','Employers record their decisions on settling the previous end-of-service gratuity for each worker.']])+
      T.h('Registering workers at the start')+
      T.ul(['The <b>joining or start date</b> received from the Ministry of Labour with the contract registration data is taken as the start date of the employment relationship covered by the Savings System.','A worker aged 60 or over who is employed when the system is launched is registered retroactively from the start of the employment relationship covered by the Savings System.','A personal account is created for each worker and linked to mandatory contributions, and the monthly invoice is issued only for cases active with the employer.'])+
      T.nt('info','End-of-service gratuity for the previous period','The service period before the system start date is handled by the employer’s decision for each worker, as explained in Chapter 9.')
    },
    {ch:'Contributions and payment', k:'Chapter 6', title:'Mandatory Contributions', body:
      T.kp([['9%','of the full basic wage monthly, no cap'],['30 days','to register the worker from the joining date'],['8%','annual additional amount on the late principal']])+
      T.ul(['The mandatory contribution is <b>9% of the full basic wage</b> of the non-Omani worker monthly, with no wage cap, paid by the employer.','If the worker joins or leaves during the month, the contribution is calculated in proportion to the actual contribution days.','The contribution continues during unpaid leave, and the employer pays it.','Mandatory collection stops automatically for inactive cases, such as a worker who has left or is detained, from the date the worker’s status changes in the Ministry of Labour system; that month’s contribution is calculated in proportion to the days worked up to that date.','The invoice includes the savings item for a worker aged 60 or over even if the establishment has no items for other branches.'])+
      T.nt('info','Basis of the monthly invoice','The invoice is issued on the workers’ data and wages as they stand at month-end close, and the effect of any later change appears in the next invoice.')
    },
    {ch:'Contributions and payment', k:'Chapter 6', title:'The Monthly Invoice and Payment', body:
      T.fl([['fa-calendar','Month-end close'],['fa-file-invoice','Unified invoice'],['fa-credit-card','Payment'],['fa-circle-check','Allocation to accounts']])+
      T.tb(['Rule','Detail'],[['Unified invoice','The employer’s monthly invoice is a single invoice through the billing mechanism used for the social insurance branches, with a separate 9% item for each non-Omani worker.'],['Partial payment','Allowed; the invoice stays “partially paid” until the full amount is paid.'],['Settlement order','The savings item is settled first, before the other invoice items.'],['Overpayment','The surplus is recorded as a credit for the employer and deducted automatically from the next contributions invoice.'],['Late payment','An additional amount of 8% a year on the late principal only, for the period between the due date and the payment date; no additional amount is charged on the additional amount.']])+
      T.ch([['Scheduled'],['Issued'],['Due','p'],['Partially paid','p'],['Paid','s'],['Overdue','d'],['Closed'],['Not required']])
    },
    {ch:'Calculating savings and returns', k:'Chapter 7', title:'The Personal Account and Balance Sources', body:
      T.p('Each saver has one unified multi-source personal account in Omani rials. Each source is kept separately for reporting and operations, while the account experience stays unified.')+
      T.cd([['Mandatory contributions','9% of the full basic wage monthly.'],['Opening balance','Settlement of the previous end-of-service gratuity, when deposited.'],['Optional deposits','From the saver, and from the employer with a separate limit.'],['Direct deposits','Contribution surplus, net contributions on loss of nationality, and the supplementary programme share.'],['Investment returns','Calculated monthly and shown as a separate source.'],['Deductions','Paying obligations and amounts paid out, as negative values.']])
    },
    {ch:'Calculating savings and returns', k:'Chapter 7', title:'Investment Returns', body:
      T.kp([['≥ 2%','minimum annual return'],['Monthly','the return is calculated and added to the balance'],['31 March','deadline for announcing the previous year’s rate']])+
      T.ul(['The net return on investing the system’s money is distributed to savers’ accounts after deducting approved expenses and reserve allocations.','The return is calculated every month on the saver’s balance at the start of the month and added to the balance, so it counts in the following month’s calculation.','Any deposit or withdrawal takes effect from the month after it is made, so a December deposit earns no return for that same year.','The return continues on the remaining balance when payout is in instalments.'])+
      T.nt('rule','2% annual minimum','The approved return rate for any year is not less than 2%, a minimum for each year separately. If an actual shortfall appears when savings are paid out, the Fund covers it from its reserves.')+
      T.nt('info','Before the rate is approved','Until the year’s rate is approved, the return is calculated at the 2% minimum; if a higher rate is approved, balances not yet paid out are recalculated.')
    },
    {ch:'Employer obligations', k:'Chapter 8', title:'Employer Obligations', body:
      T.tb(['Obligation','Deadline or rule'],[
        ['Registering the non-Omani worker','Within 30 days of the joining date; the Fund may register retroactively.'],
        ['Paying the monthly invoice','On time; otherwise an additional amount of 8% a year is charged on the late principal.'],
        ['Accuracy of the basic wage','Declaring the real wage; paying on an unreal wage triggers additional amounts.'],
        ['Responding to a wage objection','Within 30 days, then 7 days to respond to the final figure; no response counts as acceptance.'],
        ['Decision on settling the previous gratuity','During July 2027 for each worker, with a mandatory supporting document.'],
        ['Declaring amounts owed before payout','Within 10 working days of a non-Omani worker’s payout request being referred.'],
        ['Reviewing worker data before launch','Confirming or correcting the basic wage and the date it has been paid from by 01/07/2027.']])+
      T.nt('rule','Privacy','Employer screens are limited to the mandatory and optional deposits the employer made, without the worker’s investment returns or own deposits.')
    },
    {ch:'End-of-service gratuity rules', k:'Chapter 9', title:'End-of-Service Gratuity: Principle and Procedures', body:
      T.p('The Savings System replaces the end-of-service gratuity for non-Omani workers for the service period after the system start date. For the earlier period, the employer sets during <b>July 2027</b> the action taken for each worker separately, with a mandatory supporting document.')+
      T.cd([['The amount was transferred to the worker’s bank account','No settlement invoice is created in the Savings System.'],['Payment postponed until the end of the employment contract with the worker','The default action for every worker with no decision by the end of July 2027.',1]])+
      T.p('For <b>The amount was deposited in the worker’s account in the Savings System</b>, a settlement invoice is created for the employer, for a specific worker or through a file. After it is paid, the amount is recorded in the worker’s account as an opening balance, not a monthly contribution.')+
      T.nt('info','Looking up the amount','The system lets the employer and the worker look up the estimated settlement amount, showing the joining date, the service period counted and the last registered basic wage.')
    },
    {ch:'End-of-service gratuity rules', k:'Chapter 9', title:'Annual Settlement and the Worker’s Response', body:
      T.h('Declaring an annual settlement')+
      T.ul(['After choosing any of the three actions, the employer may declare that it <b>used to settle the end-of-service gratuity annually with the worker</b>.','The date of the last annual settlement (any date from the joining date to before the system start date) must be entered and a supporting document attached.','The chosen action and its amount apply <b>only to the unsettled period</b>, from the day after the last settlement up to the system start date.','The annual settlement option is not available for the period after the system start date.'])+
      T.h('The worker’s response')+
      T.ul(['The worker is notified of the decision and confirms it or states that it is incorrect.','The worker responds separately to any annual settlement declaration.','If the worker does not respond, financial processing still goes ahead.'])+
      T.nt('rule','For documentation only','A worker’s statement that the decision or declaration is incorrect has no consequences: the invoice is not cancelled, the amount is not reversed, and the Fund does not review it.')
    },
    {ch:'Entitlement and payout of savings', k:'Chapter 10', title:'Cases of Entitlement to Savings', body:
      T.p('Savings are paid out only when one of the payout conditions set in the Law and the Regulation is met, and the full entitled balance is then paid.')+
      T.tb(['#','Condition','Applies to'],[['1','End of employment and leaving Oman, or staying more than 3 months after the end of employment without another contract.','Non-Omanis'],['2','End of service with entitlement to a pension, except a partial permanent occupational disability pension, or entitlement to the lump-sum compensation.','Omanis'],['3','Paying contributions or monthly deposits for at least 180 months.','All'],['4','Death of the saver; paid to the legal heirs, and passes to the system if there are no beneficiaries.','All'],['5','Permanent disability.','All']])+
      T.nt('info','Special case','An Omani worker may request payout of the previous year’s contribution surplus from the start of January to the end of February, with no return on it.')+
      T.nt('tip','Other reasons','Other reasons for entitlement may be added by a decision of the Board of Directors.')
    },
    {ch:'Entitlement and payout of savings', k:'Chapter 10', title:'Rules for Paying Out Savings', body:
      T.ul(['There is no partial payout. The system calculates the payout amount automatically after settling entitlements and obligations; the saver does not enter or change it.','Payout as a lump sum or in annual or monthly instalments is a way of paying the full amount due, with the return continuing on the remaining balance.','Settlement is <b>mandatory</b> before paying a non-Omani’s mandatory savings, and a <b>reasoned discretionary decision</b> by the responsible officer for an Omani.','Before a non-Omani’s savings are paid, the request is referred to the employer to declare, within 10 working days, any amounts the worker owes it.','No bank account is entered manually; active accounts are retrieved electronically from Mala’a.','Transfers go mainly to a local bank account; international transfer remains available for some exceptional cases, and the saver bears the transfer fees and exchange-rate differences.','The right to claim lapses five years after the entitlement date.'])+
      T.nt('info','A deceased saver’s savings','They form part of the estate; the amount is transferred to the competent court, which distributes it among the heirs. Anyone with access may submit the request on behalf of another person.')
    },
    {ch:'Optional savings', k:'Chapter 11', title:'Optional Savings', body:
      T.kp([['15+','minimum age (years)'],['100','OMR minimum per deposit'],['36,000','OMR annual limit per deposit source']])+
      T.ul(['The saver is registered after eligibility is checked, and registration is complete once an initial deposit invoice of at least OMR 100 is paid.','A deposit is a direct transaction that needs no request; payment is made through the e-payment gateway or one of the Fund’s approved payment methods.','The deposit amount is paid once, in full; it may not be paid in instalments.','The annual limit (OMR 36,000) applies to each saver and each deposit source separately; the employer has a separate limit for each worker.','An invoice is cancelled only if it is unpaid and no payment attempt is in progress.'])+
      T.h('Leaving optional savings')+
      T.p('Leaving stops new optional deposits and creates a reminder to submit a savings payout request under the rules; the saver may re-join later. Leaving does not end a non-Omani’s mandatory savings while the employment relationship continues.')
    },
    {ch:'General provisions', k:'Chapter 12', title:'General Provisions', body:
      T.cd([['Currency','All amounts in the personal account are in Omani rials only.'],['Notifications','The saver is notified of every movement on the balance and of every change that affects how it is calculated.'],['Paying obligations','An immediate transaction from the optional balance first and then the mandatory balance, made by the saver, or by deducting overdue obligations owed to the Fund, with notification.'],['Power of attorney','The saver may appoint a person with set permissions and a set period, with a formal certified power of attorney.'],['Complaints','Submitted from within the system with a tracking number, a set response time and automatic escalation.'],['Audit log','Every decision and transaction is kept with its date and the person who made it, with no deletion or change.']])+
      T.ul(['Screens are available in Arabic and English, with translation into other languages possible.','Payout conditions and privacy controls remain in force in all cases and are not changed by a power of attorney.','Paying financial obligations is a separate route under a specific provision and does not count as a payout of savings.'])
    },
    {ch:'Procedures and e-services', k:'Chapter 13', title:'Procedures and E-Services', body:
      T.p('The user verifies their identity through <b>Thiqa</b>, and the system sets the role, permissions and the appropriate dashboard. After leaving Oman, a non-Omani worker has a limited sign-in route with a code valid for 5 minutes.')+
      fig('w-dash','Saver dashboard')+
      T.tb(['Group','Main services'],[['Saver','Account, deposits, paying obligations, payout, wage objection, gratuity settlement, power of attorney, complaints.'],['Employer','Workers, invoices, group deposits, objections, gratuity settlement, data review.'],['Fund officer','Processing payout requests, referred objections, powers of attorney and complaints.']])
    },
    {ch:'Procedures and e-services', k:'Chapter 13', title:'Guides for Each Group', body:
      T.p('This edition includes a separate guide for each user group, explaining its tasks step by step with screenshots of the system screens:')+
      T.cd([['Non-Omani Worker Guide','Account, wage objection, gratuity settlement, international transfer and payout.'],['Optional Saver Guide','Registration, deposits, contribution surplus, obligations, payout and exit.'],['Employer Guide','Data review, the monthly invoice, objections, gratuity settlement and group deposits.'],['Supplementary Schemes and Savings Department Officer Guide','Processing payout requests, deceased savers’ savings, international transfers and powers of attorney.'],['Subscriber Data Department Officer Guide','Operational registration, referred objections, penalties and data readiness.'],['Investment and Financial Management Officer Guide','Approving the return rate, the calculation method, direct deposits, reserves and reconciliation.']])+
      T.nt('tip','Navigation','Choose the guide you need from the top bar or from the library.')
    }
  ]
};

/* ============================== FAQ — employer section ============================== */
(function(){
  const f = I18N.en.faq, base = f.pages;
  f.sub = 'Short answers to the most common questions: general questions, non-Omani workers, optional savings, and employers.';
  f.aud = 'non-Omani workers, optional savers and employers';
  f.about = 'This guide brings together the questions most often asked about the Savings System, with short answers, grouped into general questions, questions from non-Omani workers, optional savings (open to Omanis, non-Omani workers and employers), and employer questions. For full steps and screens, see the Non-Omani Worker Guide and the Employer Guide.';
  f.pages = ()=>[...base(),
    {ch:'Employers', k:'Employers', title:'Registering workers and contributions', body:
      T.qa([
        ['How is a worker registered in the system?','The employer registers the worker’s contract with the Ministry of Labour within 30 days of joining, and the worker is then registered in the Savings System automatically.'],
        ['Who is excluded?','Contracts of partners or owners of the establishment under the same commercial registration; this is checked automatically.'],
        ['How much is the contribution and who pays it?','9% of the full basic wage of each non-Omani worker, with no cap, paid by the employer. It may not be deducted from the worker’s wage.'],
        ['Is a worker aged 60 or over covered?','Yes, and the savings item is issued for them even if the establishment has no items for other branches.'],
        ['How is a partial month calculated?','In proportion to the actual contribution days when the worker joins or leaves during the month.'],
        ['Does the contribution continue during unpaid leave?','Yes, and the employer pays it.']])
    },
    {ch:'Employers', k:'Employers', title:'Registration and payment deadlines', body:
      T.qa([
        ['When are savings contributions due?','Within the deadlines set for paying social insurance contributions, as part of the unified monthly invoice.'],
        ['What if a worker was not registered on time?','The Fund may register the worker retroactively once it is proven they were not registered, but not before the date the system started.'],
        ['Is a worker registered in a social insurance branch counted as registered?','Yes. A non-Omani worker in Oman is counted as registered in the Savings System.']])
    },
    {ch:'Employers', k:'Employers', title:'The monthly invoice and payment', body:
      T.qa([
        ['Is a separate invoice issued for savings?','No. Savings appear as a separate item in the unified monthly contributions invoice.'],
        ['Is partial payment allowed?','Yes. The invoice stays “partially paid” until it is complete, and the savings item is settled first.'],
        ['What if I pay more than is due?','The surplus is recorded as a credit and deducted automatically from the next invoice.'],
        ['What is the effect of late payment?','An additional amount of 8% a year on the late principal only; no additional amount is charged on the additional amount.'],
        ['Can an invoice be changed after it is issued?','Only in very limited cases; differences from later changes appear in the next invoice.'],
        ['What if I paid on a wage lower than the real wage?','It counts as underpayment, and the additional amount is charged on the difference.']])
    },
    {ch:'Employers', k:'Employers', title:'Worker data and objections', body:
      T.qa([
        ['What is required before launch?','Review the basic wage and the date it has been paid from for each non-Omani worker, and confirm or correct them by 01/07/2027.'],
        ['How do I correct a worker’s data?','Directly in the Fund’s system with the reason and a supporting document, or by amending the employment contract at the Ministry of Labour, which is reflected automatically.'],
        ['What if the wage is lower than in the previous record?','It is confirmed individually, stating the reason and attaching a supporting document.'],
        ['How long do I have to respond to a worker’s wage objection?','30 days, then 7 days to respond to the final figure if the worker changes it.'],
        ['What if I do not respond to the objection?','No response counts as acceptance, and the wage stated in the objection is approved.'],
        ['What can I see of workers’ accounts?','Only the deposits you made yourself, not the worker’s returns or personal deposits.']])
    },
    {ch:'Employers', k:'Employers', title:'Previous gratuity, deposits and payout', body:
      T.qa([
        ['What is required for the previous end-of-service gratuity?','Choose an action for each worker during July 2027, with a supporting document: transfer to the worker’s bank account, deposit in the Savings System by invoice, or postpone until the contract ends.'],
        ['We used to settle the gratuity annually. What do we do?','Declare the annual settlement with the date of the last settlement and its document; the action then applies only to the unsettled period.'],
        ['Can the decision be changed after postponement is applied automatically?','Yes, by recording another action with the supporting document.'],
        ['Can I deposit for my workers?','Yes, with a group invoice of at least OMR 100 per worker, paid in full, up to OMR 36,000 a year for each worker.'],
        ['What is my role when a worker’s savings are paid out?','Within 10 working days, state any amounts the worker owes you, with proof, or confirm that there are none.']])+
      T.nt('warn','Late contributions','Late contributions and their additional amounts remain owed by the employer even after the worker’s savings are paid out.')
    }
  ];
})();

/* ============================== EMPLOYER ============================== */
I18N.en.employer = {
  label:'Employer', title:'Employer Guide',
  sub:'Mandatory contributions, reviewing worker data, responding to objections, settling the previous end-of-service gratuity, and group deposits.',
  aud:'the employer’s authorised representative',
  pages:()=>[
    {k:'Introduction', title:'Employer Responsibilities', body:
      T.kp([['9%','of the full basic wage of each non-Omani worker, no cap'],['30 days','to respond to a wage objection'],['10 working days','to declare amounts owed before payout'],['July 2027','decision on settling the previous gratuity']])+
      T.ul(['<b>Registration:</b> the employer registers the worker’s contract with the Ministry of Labour within 30 days of joining, and the worker is registered in the Savings System automatically from the contract data. If registration is late, the Fund may register the worker retroactively from the joining date.','<b>Exclusion:</b> contracts of partners or owners of the establishment under the same commercial registration are excluded automatically.','<b>Workers aged 60 or over:</b> registered in the savings branch alone, and their contribution is calculated.','<b>Privacy:</b> employer screens show only the deposits the employer made, not the worker’s returns or own deposits.'])+
      T.nt('info','Group deposits','The employer may make optional deposits for one or more workers; the amount belongs to the worker once added to the account.')
    },
    {k:'Chapter 1', title:'Dashboard', body:
      T.p('The dashboard is built according to the role, with indicators and quick actions suited to the employer: registered workers, invoices, wage objections and end-of-service settlements.')+
      fig('e-dash','Employer dashboard')+
      T.st(['The representative signs in through Thiqa, and the system sets the role and permissions.','The representative reviews indicators and notifications, such as a new objection and the time left to respond.','The representative moves to the required service from the quick actions or the main menu.'])
    },
    {k:'Chapter 2', title:'Reviewing Worker Data Before Launch', body:
      T.p('The employer reviews each non-Omani worker’s data as received from the Ministry of Labour, specifically the <b>basic wage and the date it has been paid from</b>, by 01/07/2027.')+
      fig('e-pl','Worker data and confirmation')+
      T.cd([['Confirmation','Individually or for several workers; a wage lower than the previous record is confirmed individually with the reason and a supporting document.'],['Correction','Directly in the Fund’s system with the reason and a supporting document, or by amending the employment contract at the Ministry of Labour, which is reflected automatically.']])+
      T.p('The worker is notified of any correction to review and confirm it.')
    },
    {k:'Chapter 2', title:'Review Requests from Workers', body:
      fig('e-plreq','Review requests received from workers')+
      T.tb(['Employer response','Effect'],[['Accept the worker’s request','The employer chooses how to update the data: directly with the Fund with a supporting document, or by amending the employment contract at the Ministry of Labour.'],['Propose another wage or date','Sent to the worker to accept or not; the data is not updated before the worker accepts.'],['Reject the request','With the reason stated and a supporting document attached.']])
    },
    {k:'Chapter 3', title:'Registered Workers', body:
      T.p('Employer screens show registered workers’ data and the details of each worker’s account, within privacy limits.')+
      fig('e-workers','List of registered workers')+
      T.ul(['The monthly invoice covers only non-Omani workers with an active status with the employer.','Mandatory collection stops automatically for inactive cases, such as a worker who has left or is detained, from the date the worker’s status changes in the Ministry of Labour system; that month’s contribution is calculated in proportion to the days worked up to that date.','The joining or start date received from the Ministry of Labour is taken as the start of the employment relationship covered by the system.'])
    },
    {k:'Chapter 4', title:'Monthly Invoice for Mandatory Contributions', body:
      T.p('One monthly invoice is issued to the employer covering all contribution items, including the mandatory savings item for each non-Omani worker.')+
      T.tb(['Rule','Detail'],[['Savings item','9% of the full basic wage of each non-Omani worker, with no wage cap.'],['Partial month','The contribution is calculated by the actual contribution days when the worker joins or leaves during the month.'],['Partial payment','Allowed; the invoice stays “partially paid” until complete, and the savings item is settled first.'],['Overpayment','The surplus is recorded as a credit and deducted automatically from the next invoice.'],['Late payment','An additional amount of 8% a year on the late principal only, from the due date until payment; no additional amount is charged on the additional amount.'],['Wage below the real wage','Paying on a basic wage lower than the real wage counts as underpayment, and the additional amount is charged on the difference.'],['Changes after issue','The invoice is not changed after it is issued; differences from retroactive changes appear in the next invoice.']])
    },
    {k:'Chapter 5', title:'Responding to a Wage Objection', body:
      T.p('Employer screens show the objection notice, the time left to respond, the wage proposed by the worker, the date it has been paid from, and the attachments.')+
      fig('e-obj','Wage objections received')+
      T.tl([['30 days','Accept the objection, reject it, or amend the wage and/or the date it has been paid from with a supporting document. No response counts as acceptance.'],['7 days','For the worker to confirm the amendment or change it one final time.'],['7 days','For the employer to respond to the final figure; no response counts as acceptance.']])
    },
    {k:'Chapter 6', title:'Settling the Previous End-of-Service Gratuity', body:
      T.p('During <b>July 2027</b>, the employer sets, for each non-Omani worker separately, the action taken on the end-of-service gratuity for the previous service period, with a <b>mandatory supporting document</b>.')+
      fig('e-eos','List of workers and estimated settlement amount')+
      T.cd([['The amount was transferred to the worker’s bank account','No invoice is created.'],['Payment postponed until the employment contract ends','The default action if no decision is made.',1]])+
      T.p('For <b>The amount was deposited in the worker’s account in the Savings System</b>, an invoice is created, and after payment the amount is recorded as an opening balance.')
    },
    {k:'Chapter 6', title:'Choosing the Action and Annual Settlement', body:
      `<div class="side"><div>`+
      T.st(['The representative looks up the estimated settlement amount for one worker or all workers.','The representative chooses one of the three actions.','If the employer settles the gratuity annually, the representative ticks <b>Annual settlement</b>, enters the date of the last settlement and attaches proof.','The representative attaches the supporting document and saves, and the worker is notified.'])+
      `</div>${fig('e-eos-modal','Choosing the action')}</div>`+
      T.nt('rule','Effect of declaring an annual settlement','The chosen action applies <b>only to the unsettled period</b> up to the date the system starts. The annual settlement option is not available for the period after the system starts.')+
      T.nt('info','Several workers','Deposits can be made through a file listing the civil number and the approved amount for each worker.')
    },
    {k:'Chapter 7', title:'Group Optional Deposits', body:
      fig('e-dep','Depositing amounts in the Savings System for workers')+
      T.st(['The representative selects the workers and the distribution method: a fixed amount per worker, a total amount divided equally, a percentage of the basic wage, or an amount for each worker separately; at least OMR 100 per worker.','A group invoice is created with the workers and their amounts; once it is paid in full, the amounts are allocated to their accounts.'])+
      T.nt('rule','No partial payment','A group invoice does not accept partial payment. The annual limit on what the employer deposits for each worker is OMR 36,000, separate from what the worker deposits for themselves.')
    },
    {k:'Chapter 8', title:'Declaring Amounts Owed Before a Non-Omani Worker’s Payout', body:
      T.p('When a non-Omani worker’s payout request moves to processing, it is first referred to the employer to declare any unpaid amounts the worker owes it, and the request status becomes <b>Awaiting employer statement on amounts owed</b>.')+
      T.fl([['fa-inbox','Request referred'],['fa-file-circle-check','Statement with proof'],['fa-user-tie','Officer’s reasoned decision'],['fa-calculator','Net payout amount']])+
      T.ul(['The employer has <b>10 working days</b> to respond; this period is configurable.','The employer may state that nothing is owed.','If the period passes with no response, the responsible officer completes processing with the information available.','The responsible officer decides the settlement amount with a reasoned decision.'])+
      T.nt('warn','Late contributions after the worker’s payout','If the worker’s savings are paid out before the employer pays the worker’s late contributions, those contributions and their additional amounts remain owed by the employer until paid.')
    },
    {k:'Closing', title:'Frequently Asked Questions', body:
      T.qa([['Is the savings contribution deducted from the worker’s wage?','No. The 9% of the full basic wage is paid by the employer.'],['Does the contribution continue during unpaid leave?','Yes, and the employer pays it.'],['Is the monthly invoice changed after it is issued?','No. The effect of changes is analysed and appears in the next invoice.'],['Can the gratuity settlement decision be changed after the default action is applied?','Yes. The employer may later record another action with the supporting document.'],['Can a group optional invoice be cancelled?','Yes, if it is unpaid and no payment attempt is in progress.']])
    }
  ]
};

/* ============================== SUPPLEMENTARY SCHEMES & SAVINGS DEPARTMENT ============================== */
I18N.en.ops = {
  label:'Supplementary Schemes & Savings Officer', title:'Supplementary Schemes and Savings Department Officer Guide',
  sub:'Processing and approving payout requests, settling entitlements and obligations, international transfers, powers of attorney, complaints and reports.',
  aud:'the Supplementary Schemes and Savings Department officer',
  pages:()=>[
    {k:'Introduction', title:'Department Tasks', body:
      T.p('The Supplementary Schemes and Savings Department officer processes and approves payout requests, checks the mandatory settlement for non-Omanis, takes a reasoned discretionary decision on settling an Omani saver’s entitlements and obligations, and handles audit, follow-up and reports.')+
      T.cd([['Payout requests','Review and approval or rejection, and the settlement decision.'],['Deceased savers’ savings','Verifying the death and the inheritance deed, and transferring to the competent court.'],['International transfers','Returned transfers and re-transfer.'],['Powers of attorney','Viewing, exceptional registration and suspension.'],['Complaints','Processing, replies and reasoned closure.'],['Reports','Monitoring dashboards and performance indicators.']])+
      T.nt('rule','Bank account rule','No bank account is ever entered manually at payout; active accounts are retrieved electronically from Mala’a.')
    },
    {k:'Chapter 1', title:'Payout Request Processing Path', body:
      T.fl([['fa-list','Receipt'],['fa-robot','Automatic checks'],['fa-scale-balanced','Settlement decision'],['fa-magnifying-glass','Detail review'],['fa-pen','Justification'],['fa-gavel','Decision']])+
      fig('s-disb','List of payout requests')+
      T.ul(['Search and filter by civil number, payout reason, status and time period.','The system runs checks automatically according to the payout reason: the worker’s status at the Ministry of Labour, entitlements and obligations, total disability, and the contribution period where it applies.'])
    },
    {k:'Chapter 1', title:'Request Details and the Settlement Decision', body:
      fig('s-req','Payout request details')+
      T.tb(['Category','Settlement decision'],[['Non-Omani','Mandatory before paying mandatory savings, after the employer declares amounts owed within 10 working days.'],['Omani','A reasoned discretionary decision: settle from savings, settle another way with its reference, or hold the request until completed.']])+
      T.ul(['Review the amounts (self + employer + returns), the settlement result, the net payout and the bank account.','The officer enters the reasons for the decision, shown to the saver in the result notice.','Decision: approve, reject, or request more documents.'])
    },
    {k:'Chapter 1', title:'Payout Request Statuses', body:
      T.ch([['Draft'],['Awaiting processing','p'],['Under review','p'],['Awaiting employer statement on amounts owed','p'],['On hold pending settlement','d'],['Awaiting additional documents','p'],['On hold until a bank account is opened','d'],['Approved','s'],['Rejected','d'],['Transferring'],['Transfer returned','d'],['Awaiting correction of transfer details','p'],['Awaiting verification of transfer details','p'],['Ready for re-transfer'],['Paid','s']])+
      T.tb(['Status','When it is used'],[['Draft','A non-Omani worker’s request submitted before departure; it cannot be edited, and moves on automatically once the worker’s status at the Ministry of Labour is confirmed as Cancelled.'],['Awaiting employer statement on amounts owed','During the employer’s period to respond about amounts owed.'],['On hold pending settlement','When entitlements or obligations cannot be retrieved or the mandatory settlement is incomplete; the request is not sent to the financial system.'],['Transfer returned','When the bank returns the transfer; the request is not complete until the amount reaches the saver.']])
    },
    {k:'Chapter 1', title:'Special Payout Cases', body:
      T.h('Contributions the employer has not paid')+
      T.ul(['No contribution the employer has not paid is deducted from a non-Omani worker’s payout; the worker receives the full entitlement.','The uncollected part is funded from the reserve of the second financial account, and the arrears and any additional amounts remain a debt owed by the employer.','When the arrears are collected later they are returned to the reserve and are not added to the worker’s account again.'])+
      T.h('Payout of an Omani worker’s contribution surplus')+
      T.ul(['The request is accepted from the start of January to the end of February, for the previous year’s surplus only, with one request each year.','The system checks the surplus available in the contributions system before accepting the request, and sends it the payout result so the surplus is not paid twice.','No return is calculated on the amount paid, and any unpaid part stays in its own pot until a payout condition is met.'])
    },
    {k:'Chapter 2', title:'Payout of a Deceased Saver’s Savings', body:
      T.p('A request submitted <b>on behalf of another person</b> reaches the Savings Section with the saver’s status from Civil Status, to verify the death.')+
      T.st(['The officer checks the legal inheritance deed attached to the request.','The deceased’s outstanding obligations are shown, and the officer decides to confirm their settlement or defer it.','The officer approves the request, and the net savings amount is transferred to the competent court.','The competent court distributes the amount among the heirs.'])+
      T.nt('info','Scope','This path covers a deceased Omani saver. The payout mechanism for a deceased non-Omani saver is under legal study.')+
      T.nt('tip','Link with the death pension request','When a death pension request is submitted, the system checks automatically whether the deceased has savings and creates the savings payout request automatically.')
    },
    {k:'Chapter 3', title:'International Transfers and Returned Transfers', body:
      T.p('Transfers go mainly to a local bank account; international transfer is for exceptional cases only. The Savings System’s role ends when the request is approved, and the Expenditure Section carries out the transfer and sets the exchange rate and fees.')+
      T.st(['The system checks that the transfer details are verified and that the beneficiary name matches the worker’s name.','The officer approves the request after the mandatory settlement and the calculation of the net payout amount.','The system receives the transaction reference and the final execution result from the Expenditure Section.'])+
      T.h('Returned transfer')+
      T.ul(['A separate list shows the return reason, amount, fees, exchange-rate difference, the details to be corrected, the age of the case and the quarterly reminder date.','The difference between the amount transferred and the amount actually received when the transfer bounces is recorded.','A new attempt is created after the corrected details are verified, with no limit on attempts and a separate reference for each attempt.','If valid transfer details are not available or identity cannot be verified, the case is referred for documented manual handling with a set completion time.'])
    },
    {k:'Chapter 4', title:'Managing Powers of Attorney', body:
      fig('s-del','Powers of attorney registered on savings accounts')+
      T.tb(['Exceptional case','Required document'],[['Saver outside Oman','Power of attorney attested by the Omani embassy or consulate.'],['Digital access not possible','Power of attorney attested by a notary public.'],['Loss of legal capacity','Guardianship or custodianship decision from the judicial authority.'],['Saver is a minor','Proof of legal guardianship.']])+
      T.p('The officer may suspend or cancel any power of attorney where there is a regulatory reason, recording the reason and notifying both parties.')
    },
    {k:'Chapter 5', title:'Following Up Previous End-of-Service Gratuity Settlements', body:
      fig('s-eos','Following up end-of-service gratuity settlements')+
      T.ul(['The screen shows the employer’s decision and document, any annual settlement declaration and last settlement date, the invoice and its status, and the worker’s response.','The default action “Payment postponed until the end of the employment contract with the worker” is recorded automatically for every worker with no decision by the end of July 2027.'])+
      T.nt('rule','For follow-up only','The department follows these decisions without deciding on them. A worker’s statement that the decision is incorrect has no consequences and is kept for documentation only.')
    },
    {k:'Chapter 6', title:'Handling Requests and Complaints', body:
      fig('s-crm','Requests and complaints')+
      T.fl([['fa-tags','Classification'],['fa-reply-all','Multiple replies'],['fa-arrow-up-wide-short','Automatic escalation'],['fa-lock','Reasoned closure'],['fa-star','Satisfaction measurement']])+
      T.ul(['The classification sets the responsible unit and the response time; classifications and times are configurable.','The officer is alerted as the deadline approaches, and the complaint is escalated automatically when it passes.','A complaint is closed only with a reasoned decision shown to the person who submitted it.'])
    },
    {k:'Chapter 7', title:'Reports and Monitoring Dashboards', body:
      fig('s-rep','Reports and analytics')+
      T.ul(['Payout requests by status and age, and completion rates within the announced times and beyond them.','Cases on hold because the settlement is incomplete or there is no bank account.'])+
      T.nt('info','Last update date','With each indicator, the system shows the date its data was last updated and the period it covers.')
    }
  ]
};

/* ============================== SUBSCRIBER DATA DEPARTMENT ============================== */
I18N.en.data = {
  label:'Subscriber Data Officer', title:'Subscriber Data Department Officer Guide',
  sub:'Verifying and registering subscriber data, reviewing labour complaint results, amending the basic wage, and following up penalties.',
  aud:'the Subscriber Data Department officer',
  pages:()=>[
    {k:'Introduction', title:'Department Tasks', body:
      T.p('The Subscriber Data Department verifies subscriber data and registers it where there is no electronic link with some entities; reviews the results of closed labour complaints or court rulings linked to wage objections; approves retroactive amendments to the basic wage where needed; and follows up penalties linked to payment on incorrect wages, applying or reversing them.')+
      fig('d-dash','Fund officer dashboard')
    },
    {k:'Chapter 1', title:'Operational Registration of Unlinked Cases', body:
      T.p('Some insured persons’ contracts are still not available at the Ministry of Labour, so the department registers these cases after verifying them.')+
      fig('d-workers','Workers registered in the Savings System')+
      T.st(['The officer verifies identity data and the civil number with Civil Status.','The officer records the employment relationship, its start date and the basic wage.','The officer records the data source and the reason for manual registration in the log.'])
    },
    {k:'Chapter 1', title:'Registration Rules', body:
      T.p('The department applies the following rules when checking registration or registering cases manually:')+
      T.tb(['Rule','Detail'],[
        ['Relationship start date','The joining or start date received from the Ministry of Labour is taken as the start of the employment relationship covered by the system.'],
        ['Partners and owners','Employment contracts registered for partners or owners of the establishment under the same commercial registration are excluded, as checked with the Ministry of Commerce, Industry and Investment Promotion.'],
        ['Retroactive registration','The Fund may register a worker retroactively from the joining date if not registered within 30 days, and contributions are due for that period.'],
        ['Workers aged 60 or over','A non-Omani worker aged 60 or over is registered in the savings branch alone and the contribution is calculated; a worker employed at launch is registered retroactively from the start of the employment relationship.'],
        ['Inactive cases','The contribution stops from the date the worker’s status changes in the Ministry of Labour system, and that month’s contribution is calculated in proportion to the days worked.']])
    },
    {k:'Chapter 2', title:'Reviewing Referred Objections', body:
      T.p('After the employer rejects an objection and the worker files a labour complaint, the worker updates the request with the result of the complaint or a court ruling, and it is referred to the department.')+
      fig('d-obj','Handling basic wage grievances')+
      T.st(['The officer reviews the objected and proposed wages, both parties’ responses, and the labour complaint details and result.','The officer approves an amendment to the basic wage if required, retroactively where needed.','The worker and the employer are both notified of the wage before and after the amendment and the date it takes effect.'])
    },
    {k:'Chapter 2', title:'Registered Wage Objection Statuses', body:
      T.ch([['Request submitted'],['Employer notified'],['Awaiting response','p'],['Accepted by employer','s'],['Accepted by default','s'],['Rejected by employer','d'],['Employer amended wage or date','p'],['Awaiting worker’s response to the amendment','p'],['Worker confirmed employer’s amendment','s'],['Final change by worker — awaiting employer','p'],['Employer accepted the final figure','s'],['Employer rejected the final figure','d'],['Awaiting labour complaint result','p'],['Under review by the Subscriber Data Department','p'],['Closed']])+
      T.h('Data kept for each request')+
      T.ul(['The objected wage, the proposed correct wage, the date it has been paid from, and the attachments.','The employer’s response, the amended wage and date with their attachment, and the worker’s response and final change, if any.','The labour complaint details, and the effect of the outcome on contributions and penalties.'])+
      T.nt('info','Objection period','Ninety days from the date the wage is registered or changed. The date the notification was sent is kept, as it helps when considering any late objection.')
    },
    {k:'Chapter 3', title:'Additional Amounts and Penalties', body:
      T.p('The billing system calculates the additional amount when an invoice is paid late or when payment on an unreal wage is proven, and the department follows the cases that result from retroactive basic wage amendments.')+
      T.kp([['8%','a year on the late principal only'],['No compounding','no additional amount is charged on the additional amount'],['Period','from the due date to the payment date']])+
      T.ch([['Penalty created'],['Penalty activated','p'],['Penalty collected','s'],['Penalty suspended for force majeure','d']])+
      T.nt('rule','Responsible unit','Penalty cases resulting from the retroactive confirmation of a correct basic wage are referred to the Subscriber Data Department to follow up and apply or reverse.')
    },
    {k:'Chapter 4', title:'Data Readiness Before Launch', body:
      T.nt('info','Pre-launch task','The tasks in this chapter are temporary and end when the Savings System is launched.')+
      T.ul(['Take a fixed snapshot of subscriber data and reconcile it with Ministry of Labour records.','Complete the handling of pending contracts before launch so that every case reaches a clear contractual status.','Coordinate with the Ministry of Labour throughout the preparation period to correct the data and check that it matches.','Identify employers that reduced wages, and notify their workers to review and confirm their registered wages.'])+
      T.nt('tip','Review by employers and workers','Employers and workers can review and correct the basic wage and the date it has been paid from until 01/07/2027.')
    }
  ]
};

/* ============================== INVESTMENT & FINANCIAL MANAGEMENT ============================== */
I18N.en.invest = {
  label:'Investment Officer', title:'Investment and Financial Management Officer Guide',
  sub:'Entering and approving annual return rates, the calculation and distribution method, direct deposits, financial separation and reserves.',
  aud:'the Fund officer responsible for investment returns, and financial management',
  pages:()=>[
    {k:'Introduction', title:'General Principle for Calculating the Return', body:
      T.p('An annual return rate is approved for the year after taking into account the actual or estimated investment return and the minimum, and deducting administrative and operating expenses and reserve allocations. The net distributable return is then distributed to individual accounts month by month.')+
      T.fl([['fa-chart-line','Total investment return'],['fa-minus','Approved expenses'],['fa-minus','Reserve allocations'],['fa-equals','Net distributable return']])+
      T.nt('rule','2% annual minimum','The minimum investment return of 2% a year is guaranteed from the Fund’s reserves. It is a minimum for each year separately, not a cumulative guarantee. The return is not topped up from the reserve every year, but only when there is an actual shortfall, which happens when savings are paid out.')+
      T.kp([['31 March','deadline for announcing the previous year’s rate'],['2%','provisional calculation until approval'],['3 decimals','truncated, not rounded, when posted']])
    },
    {k:'Chapter 1', title:'Entering and Approving the Return Rate', body:
      fig('i-roi','Managing annual investment returns')+
      T.st(['The officer enters a single return rate, or separate rates for the financial components, according to the Fund’s decision.','The rate passes through a multi-level approval cycle.','The rate is announced before the end of March of the following year, and all savers are notified.','Balances not yet paid out are recalculated if the rate is higher than 2%.'])+
      T.nt('info','Amounts already paid','Amounts paid out before the final rate is approved are not resettled.')
    },
    {k:'Chapter 2', title:'Monthly Factor and Calculation Basis', body:
      T.tb(['Item','Value'],[['Formula','Monthly factor = (1 + annual rate) ^ (1 ÷ 12) − 1'],['At a 3% rate','0.246627% a month'],['Check','(1 + 0.00246627) ^ 12 = 1.030000']])+
      T.st(['Month’s return = opening balance × monthly factor.','Closing balance = opening balance + month’s return + net movements in the month.','The balance carries over to the next month as its calculation basis.'])+
      T.ul(['Any movement takes effect from the following month, so a December deposit earns no return for that same year.','Amounts paid out and deductions for obligations are treated as negative values in the month they are made.','With payout in instalments, the remaining balance stays invested and earns a return.'])+
      T.nt('tip','Why the twelfth root?','Because dividing directly by twelve produces an effective return higher than the announced rate.')
    },
    {k:'Chapter 2', title:'Return Calculation Simulation', body:
      T.p('The return calculation simulation screen applies the approved method to different figures so the results can be checked.')+
      fig('i-sim','Return calculation simulation')+
      T.tb(['Month','Opening balance','Month’s return','Movements','Closing balance'],[['January','1,200.000','2.960','+ 340.000','1,542.960'],['February','1,542.960','3.805','+ 90.000','1,636.765'],['March','1,636.765','4.037','+ 270.000','1,910.802']])
    },
    {k:'Chapter 3', title:'Direct Deposits into the Savings Account', body:
      fig('i-direct','Direct deposits')+
      T.ul(['The contribution surplus calculated and transferred monthly.','Net contributions on loss, withdrawal or revocation of nationality.','The worker’s share of a supplementary programme when it is cancelled.'])+
      T.nt('rule','Only executed deposits are recorded','The amount is calculated and reviewed in the system that originates the transaction. The Savings System checks that the unique reference has not already been processed and that an active savings account exists; if none exists, it creates one and then makes the deposit.')
    },
    {k:'Chapter 4', title:'Financial Separation and Reserves', body:
      T.p('Each saver keeps one unified personal account. For financial management, the money is managed through two main financial accounts that are separate for accounting purposes, each with its own reserve.')+
      T.cd([['First financial account','Optional savings and transfers, including opening balances from settling the previous end-of-service gratuity, with its own reserve.'],['Second financial account','Mandatory contributions; its reserve covers shortfalls in paying monthly contributions and the actual shortfall against the 2% minimum return at payout.']])+
      T.ul(['Savings transactions are posted in Oracle under separate accounts and segments in the general ledger.','In the mandatory track, the return is calculated on the amounts expected to be collected, not on what has actually been collected.','The Fund issues an approved annual financial summary of the investment portfolio, available to savers as a PDF.'])
    },
    {k:'Chapter 4', title:'Unpaid Contributions and Reconciliation', body:
      T.h('Funding unpaid contributions')+
      T.ul(['When savings are paid to a worker whose employer did not pay some contributions, the worker receives the full entitlement, and the uncollected part is funded from the reserve of the second financial account.','When the arrears are later collected from the employer they are returned to the same reserve, and are not added to the worker’s account again.','Additional amounts collected for late payment are posted to an account separate from the contribution principal.'])+
      T.h('Reconciliation')+
      T.ul(['The amount is posted to the saver’s account as soon as the payment provider confirms receipt; reconciliation with the invoice or deposit transaction follows later.','Internal account balances in the Savings System are reconciled with Oracle entries, and total amounts paid with amounts allocated and paid out.','Savings balances and their returns are primarily liabilities of the Fund.'])+
      T.nt('info','Reference','Financial procedures and their rules are detailed on the <a href="savings-financial-roadmap.html" target="_blank">Financial procedures and business rules</a> page.')
    }
  ]
};

/* MEDIA-EN-START */
I18N.en.media = {
  label:"Media Guide",
  tab:"Media Guide",
  title:"Savings System Media Document",
  sub:"Key themes, expected questions and media answers, and key media messages.",
  aud:"the Communication and Media Department",
  about:"This guide presents the Savings System media document issued by the Communication and Media Department: the key themes, expected questions and their answers, the key media messages, and then the information still to be completed. This is an English translation for reference; the approved wording of the messages is the Arabic original. Where a question’s answer repeated a theme word for word, it has been shortened with a pointer to that theme.",
  parts:[["Preface", "fa-compass", "An introduction to the Savings System: the introduction, what the system means for each group, the timeline, the comparison and the terms."], ["Key themes", "fa-layer-group", "Fourteen themes covering the system’s definition and two levels, contributions and returns, the end-of-service gratuity, and the parties’ rights and obligations."], ["Expected questions and media answers", "fa-circle-question", "Media answers to expected questions, arranged in eight groups."], ["Key media messages", "fa-bullhorn", "The messages in their approved wording; each group opens with a one-line core message, followed by what we do not say."], ["Information to be completed", "fa-list-check", "Items to be completed by Savings System specialists."]],
  pages:()=>{ const PT=I18N.en.media.parts;
    const ML = h=>`<div class='mlead'><i class='fas fa-quote-left'></i><div>${h}</div></div>`,
      MP = i=>`<div class='mpart'><i class='fas ${PT[i][1]}'></i><div><b>${PT[i][0]}</b><span>${PT[i][2]}</span></div></div>`,
      MS = (n,t)=>`<div class='msec'><span class='n'>${n}</span><b>${t}</b></div>`,
      MC = t=>`<div class='mcont'><i class='fas fa-angles-right'></i>Continued: ${t}</div>`;
    return [
    {ch:"Introduction", k:"Introduction", title:"Introduction", bare:true, toc:[[0,1,"Introduction"]], body:
      MP(0)+
      MS(1,"Introduction")+
      T.p("The Savings System is one of the schemes included in the Social Protection Law promulgated by Royal Decree No. (52/2023), as part of developing the social protection system in the Sultanate of Oman, regulating financial rights linked to the end of service, and offering additional savings opportunities under the governing rules.")+
      T.p("The Savings System is based on Part Four of the Social Protection Law promulgated by Royal Decree No. 52/2023 (Articles 135 to 144); on the Executive Regulation of the Law issued by Fund Board Decision No. R/7/2023 (Articles 96 to 114); and on Royal Decree No. 60/2025, which authorised the Fund’s Board of Directors to set the start date of mandatory-level contributions, no later than four years from the date the Law was issued.")+
      T.p("The system is based on the defined-contribution principle: the participant’s/saver’s savings consist of the contributions and deposits paid for them, plus the investment returns earned on them under the system’s governing rules.")
    },
    {ch:"Introduction", k:"Introduction", title:"Introduction", bare:true, toc:[[0,2,"What it means for you"]], body:
      MC("Introduction")+
      T.p("The Savings System has two levels. <b>The first regulates end-of-service entitlements for the non-Omani workers it covers</b>, through monthly contributions paid by employers. <b>The second offers optional savings to the four groups specified in Article 136 of the Law</b>: Omanis insured under the social insurance branches, uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers wishing to pay savings amounts for their employees.")+
      T.p("This document aims to provide a single media reference for information on the Savings System and its two levels, the target groups, contributions, the end-of-service gratuity, employer responsibilities and participants’ rights, as well as answering expected enquiries and setting out the key media messages.")+
      MS(2,"What does the system mean for you?")+
      T.ul(["<b>Non-Omani worker:</b> your employer pays 9% of your basic wage every month into an account in your name, nothing is deducted from you, and you receive your savings with their returns when your work ends and you leave, or in the other entitlement cases. You can also save extra amounts above the mandatory level through optional savings","<b>Employer:</b> pays the mandatory savings contribution monthly with the contributions notice instead of accumulating the end-of-service gratuity, chooses one of three options for the previous period’s gratuity, and can also pay optional savings amounts for its employees","<b>Omani, insured or uninsured:</b> you can join optional savings with deposits of at least 100 rials each time, with a minimum return of 2% a year"])
    },
    {ch:"Timeline", k:"Timeline", title:"System timeline", bare:true, toc:[[0,3,"Timeline"],[0,4,"What changes?"]], body:
      MS(3,"System timeline")+
      T.tl([["November 2026","Announcement and awareness"],["From March 2027 to July 2027","Reviewing basic wage data, reconciling Fund records with Ministry of Labour records, and resolving pending contracts"],["During July 2027","Employers decide how the previous period’s gratuity is handled for each worker"],["19 July 2027","Launch of the Savings System; monthly contributions are charged for the whole of July 2027"],["End of service or an entitlement case","Payout"]])+
      MS(4,"The end-of-service gratuity and the Savings System: what changes for the worker and the employer?")+
      T.tb(["Aspect","Before: the traditional end-of-service gratuity","After: the Savings System","Effect on the worker and the employer"],[["<b>Who bears the cost?</b>","The employer","The employer","The worker’s rights are protected without the worker paying mandatory-level contributions"],["<b>When are entitlements paid?</b>","When the employment relationship ends","The employer pays monthly contributions to the Fund","Regular financial obligations that do not build up on the employer"]])
    },
    {ch:"What changes?", k:"What changes?", title:"The end-of-service gratuity and the Savings System: what changes for the worker and the employer?", bare:true, body:
      MC("The end-of-service gratuity and the Savings System: what changes for the worker and the employer?")+
      T.tb(["Aspect","Before: the traditional end-of-service gratuity","After: the Savings System","Effect on the worker and the employer"],[["<b>Contribution rate</b>","No monthly contribution rate","9% of the basic wage","A clear financial obligation that helps the employer plan ahead"],["<b>Basic wage</b>","Counts towards the gratuity under the law","The basis for calculating the contribution","More accurate contribution calculation and protection of the worker’s rights"],["<b>Where are entitlements kept?</b>","They remain a financial obligation of the employer until paid","Paid contributions are recorded in a savings account for the worker","Stronger protection of paid savings through a separate savings account for the worker"],["<b>Does the money grow?</b>","The traditional gratuity does not in itself earn investment returns","Savings consist of contributions and the returns earned from investment","An opportunity to grow savings through the investment returns earned"]])
    },
    {ch:"What changes?", k:"What changes?", title:"The end-of-service gratuity and the Savings System: what changes for the worker and the employer?", bare:true, body:
      MC("The end-of-service gratuity and the Savings System: what changes for the worker and the employer?")+
      T.tb(["Aspect","Before: the traditional end-of-service gratuity","After: the Savings System","Effect on the worker and the employer"],[["<b>If the establishment fails</b>","The establishment’s ability to meet its obligations may be affected","Paid savings stay in the savings account, and contributions due but unpaid remain an obligation of the employer until paid","Paid savings are less exposed to the employer’s financial situation"],["<b>Employer financial planning</b>","Gratuity obligations may build up until the end of service","Spreading the obligation over monthly contributions helps financial planning","Greater financial stability for the employer and more regular management of its obligations"],["<b>Effect on the worker’s wage</b>","The gratuity is not deducted from the wage","The 9% is not deducted from the worker’s wage","The worker’s net wage is kept, with no contribution deducted from it"],["<b>Contributions notice</b>","No monthly contributions notice","Contributions are included in the monthly notice issued by the Fund","Easier follow-up of monthly obligations and clearer payment procedures"]])
    },
    {ch:"Terms", k:"Terms", title:"Terms", bare:true, toc:[[0,5,"Terms"]], body:
      MS(5,"Terms")+
      T.tb(["Term","Explanation"],[["<b>Mandatory level</b>","The contributions required by law for the non-Omani workers covered"],["<b>Optional level</b>","The option to build additional savings for the four groups specified in Article 136 of the Law: Omanis insured under the social insurance branches, employers wishing to pay savings amounts for their employees, non-Omani workers whose savings exceed the mandatory level, and uninsured Omanis."],["<b>Saver</b>","The person for whom savings are recorded in the system"],["<b>Personal account</b>","One account per saver in which contributions and amounts deposited from the different deposit sources (mandatory contributions, optional deposits, employer deposits and the opening balance) and their investment returns are recorded, with each source shown separately."],["<b>Minimum return</b>","The minimum set for returns on investing the Savings System’s money, 2% a year under Article 104 of the Executive Regulation. It does not mean a guaranteed fixed return above that."],["<b>Entitlement case</b>","The case that allows the saver to receive their savings"],["<b>Contributory wage ceiling</b>","The maximum wage on which contributions to a given insurance branch are calculated, under that branch’s rules"],["<b>Contributions notice</b>","The notice that sets out the contributions due for payment"]])
    },
    {ch:"The system defined", k:"The system defined", title:"Introducing the Savings System", bare:true, toc:[[1,1,"The system defined"]], body:
      MP(1)+
      MS(1,"Introducing the Savings System")+
      T.p("A system based on the defined-contribution principle, in which the participant’s savings consist of the contributions and deposits paid for them, plus the investment returns earned on them under the governing rules.")+
      T.p("The system has two levels:")+
      T.h("First level: the mandatory level")+
      T.p("It covers the non-Omani workers to whom the system applies, and moves the end-of-service gratuity obligation under the Labour Law from the employer to savings managed within the Savings System.")+
      T.p("The employer pays a monthly contribution of 9% of the covered worker’s basic wage, without deducting it from the worker’s wage.")+
      T.p("Under item (17) of Article (1) of the Labour Law, the basic wage means the cash consideration agreed between the worker and the employer in the employment contract, plus the periodic increment. It is the calculation basis set out in Article 139 of the Law, unlike social insurance contributions, which are calculated on the gross wage including allowances.")+
      T.p("<b>This level aims</b> to protect end-of-service entitlements and regulate employers’ financial obligations through set monthly contributions, instead of entitlements building up for the period after the start.")
    },
    {ch:"The system defined", k:"The system defined", title:"Introducing the Savings System", bare:true, toc:[[1,2,"Objectives"]], body:
      MC("Introducing the Savings System")+
      T.h("Second level: the optional level")+
      T.p("Under Article 136 of the Social Protection Law, the optional level applies to four groups: <b>Omanis insured under the social insurance branches</b>, <b>employers wishing to pay savings amounts for their employees</b>, <b>non-Omani workers whose savings exceed the mandatory level</b>, and <b>Omanis not insured under the social insurance branches</b>. The Fund’s Board of Directors may add other groups.")+
      T.p("<b>It allows the participant</b> to deposit additional amounts in their personal savings account, and allows employers to deposit amounts in their employees’ savings accounts as incentives or additional grants.")+
      T.p("This level is an additional savings opportunity and does not replace the contributions required of employers under the first level.")+
      MS(2,"Objectives of the Savings System")+
      T.p("The system aims to achieve a set of objectives linked to protecting financial rights, regulating obligations and widening savings opportunities, most notably:")+
      T.ul(["Regulating end-of-service entitlements for the non-Omani workers covered by the system","Protecting the worker’s financial rights by building savings for them","Clarifying employers’ financial obligations and regulating their payment on a monthly basis","Allowing end-of-service entitlements for the periods before the start to be settled by depositing them in the worker’s account with the Fund, if the employer chooses"])
    },
    {ch:"Objectives", k:"Objectives", title:"Objectives of the Savings System", bare:true, toc:[[1,3,"Start date"],[1,4,"Target groups"]], body:
      MC("Objectives of the Savings System")+
      T.ul(["Limiting the build-up of financial obligations linked to end-of-service gratuities","Offering additional savings opportunities to the groups specified in Article 136 of the Social Protection Law","Enabling employers to offer additional savings incentives and grants to their employees","Strengthening financial planning and more regular management of obligations","Supporting the integration of social protection schemes and developing the management of financial rights"])+
      MS(3,"Start date")+
      T.p("Mandatory-level contributions start on 19 July 2027, the date set by the Fund’s Board of Directors under Article Six of Royal Decree No. 52/2023, as amended by Royal Decree No. 60/2025, which provides that item (1) of Article 139 of the Law takes effect from the date set by the Board, no later than four years from the date the Decree was issued. Contributions for July 2027 are charged for the whole month.")+
      T.p("Setting the start date gives employers time to prepare financially and administratively, review their employees’ data and basic wages, and learn about the contributions and the options for previous end-of-service gratuities.")+
      MS(4,"Target groups")+
      T.p("<b>Groups covered by the mandatory level: </b>the mandatory level covers non-Omani workers in the sectors covered by the system, including:")+
      T.ul(["Non-Omani workers in units of the State Administrative Apparatus"])
    },
    {ch:"Target groups", k:"Target groups", title:"Target groups", bare:true, toc:[[1,5,"Contributions"]], body:
      MC("Target groups")+
      T.ul(["Non-Omani workers in private-sector commercial establishments to whom the Labour Law applies"])+
      T.p("The mandatory level does not currently cover non-Omani workers to whom the Labour Law does not apply, including domestic workers.")+
      T.p("<b>Groups targeted by the optional level: </b>the four groups set out in the definition of the optional level under Article 136 of the Law; the Fund’s Board of Directors may add other groups.")+
      T.p("This level allows the participant to deposit additional amounts in their savings account, and allows the employer to make additional savings contributions for its employees.")+
      T.p("This does not mean that membership is automatically open to everyone outside the groups specified in the governing rules.")+
      MS(5,"Contributions and payment at the mandatory level")+
      T.p("The employer pays a monthly contribution of 9% of the basic wage of each non-Omani worker covered by the system. <b>This percentage is not deducted from the worker’s wage</b>; the employer is responsible for paying it.")+
      T.h("How is the contribution calculated?")+
      T.p("Monthly contribution = basic wage × 9%.")+
      T.p("Example: for a worker with a basic wage of OMR 300, the employer pays OMR 27 a month, or OMR 324 a year, deposited in the worker’s personal savings account, with investment returns added.")
    },
    {ch:"Contributions", k:"Contributions", title:"Contributions and payment at the mandatory level", bare:true, body:
      MC("Contributions and payment at the mandatory level")+
      T.p("For comparison, the end-of-service gratuity under Article 61 of the Labour Law is at least one basic wage for each year of service, i.e. OMR 300 a year in the same example. The annual contributions (1.08 of the monthly basic wage) therefore equal and exceed the annual gratuity before returns are counted.")+
      T.h("The table in figures")+
      T.tb(["Basic wage (OMR)","Monthly contribution 9%","Annual contribution","5-year total with approx. 2% return","5-year gratuity under the previous system (before the Savings System)"],[["200","OMR 18","216","1,135","OMR 1,000"],["300","OMR 27","324","1,702","OMR 1,500"],["500","OMR 45","540","2,837","OMR 2,500"],["1,000","OMR 90","1,080","5,674","OMR 5,000"]])+
      T.p("<small>Figures are indicative, assuming a constant wage and an annual return of 2% calculated monthly.</small>")+
      T.nt("tip","Note for the spokesperson: ","The 9% equals 1.08 of the monthly basic wage for each year. The calculation basis differs between the gratuity, which is calculated on the last basic wage (Article 61 of the Labour Law), and savings, which consist of monthly contributions, deposited amounts and their investment returns (Articles 139 and 141 of the Social Protection Law). The comparison results depend on wage growth, investment returns and the contribution period.")
    },
    {ch:"Contributions", k:"Contributions", title:"Contributions and payment at the mandatory level", bare:true, body:
      MC("Contributions and payment at the mandatory level")+
      T.p("Savings System contributions are included in the monthly contributions notice that the Social Protection Fund issues to the employer, and are paid within the same deadlines set for social insurance contributions (Article 101 of the Executive Regulation). The employer must register the non-Omani worker in the system within 30 days of joining; registration is automatic once the employment contract is approved by the competent authority (Article 97). The worker may object to the registered wage within 90 days of its registration or change; if the employer does not prove the objection wrong within 30 days, the wage stated in the objection is adopted and contributions are calculated on it (Article 98). Late payment, or payment based on unreal wages, incurs an additional amount of 8% a year of the contributions due, calculated for the period between the due date and the payment date, subject to the rules on force majeure (Article 102), in addition to the general administrative penalties set in the Executive Regulation.")+
      T.h("Nature of the financial obligation")+
      T.p("Savings System contributions are not a fee imposed on the worker. They organise the employer’s obligation for end-of-service entitlements through set monthly contributions, instead of obligations building up for the period after the start.")+
      T.p("The Savings System replaces the end-of-service gratuity for the period covered, so the employer does not pay both contributions and the gratuity for the same period of service.")+
      T.p("Even so, moving to monthly payment requires establishments to manage their cash flows and prepare for regular obligations in their operating budgets.")
    },
    {ch:"Optional deposits", k:"Optional deposits", title:"Deposits at the optional level", bare:true, toc:[[1,6,"Optional deposits"],[1,7,"Savings and returns"]], body:
      MS(6,"Deposits at the optional level")+
      T.p("The optional level offers additional savings opportunities through two routes:")+
      T.ul(["<b>Participant deposits:</b> the participant can deposit additional amounts in their personal savings account, under the governing rules.","<b>Employer deposits:</b> the employer can deposit amounts in its employees’ savings accounts as incentives or additional grants."])+
      T.p("These deposits differ from the contributions required at the mandatory level: they are additional contributions and do not replace the monthly 9% obligation for a covered non-Omani worker.")+
      T.p("Each saver has a personal account in Omani rials. An optional deposit must be at least OMR 100 each time, and annual deposits may not exceed twelve times the contributory wage ceiling for the saver and the employer each (Article 100 of the Executive Regulation). With the current contributory wage ceiling of OMR 3,000, the maximum is OMR 36,000 a year for each party. Deposits may be made at any time within these limits.")+
      T.p("Optional deposits are subject to the conditions, procedures and limits set in the governing rules.")+
      MS(7,"Components of savings and investment returns")+
      T.p("The participant’s savings consist of the contributions and deposits paid for them, according to the level of participation, plus the investment returns earned on them under the governing rules.")+
      T.p("At the <b>mandatory level</b>, savings consist of the contributions the employer pays for the worker plus the returns earned on them.")+
      T.p("The <b>optional level</b> allows additional savings to be built through the participant’s deposits or the employer’s contributions.")
    },
    {ch:"Savings and returns", k:"Savings and returns", title:"Components of savings and investment returns", bare:true, toc:[[1,8,"End-of-service gratuity"]], body:
      MC("Components of savings and investment returns")+
      T.p("The Fund invests the Savings System’s money under its investment policy and guarantees the saver a minimum investment return of 2% a year (Article 104 of the Executive Regulation), covered when needed from the system’s reserves (Article 105). The Fund announces the annual investment return rate on savings during the first quarter of the following year (Article 106). The return on savings is calculated monthly, and if the saver becomes entitled to their savings before the rate is announced, the minimum return applies (Article 107). This does not mean a guaranteed fixed return above the minimum.")+
      MS(8,"The relationship between the Savings System and the end-of-service gratuity")+
      T.p("<b>End-of-service gratuity for the period after the start: </b>the Savings System replaces the end-of-service gratuity for the period in which the mandatory level applies to the covered worker.")+
      T.p("The employer therefore does not pay both Savings System contributions and the end-of-service gratuity for the same period.")+
      T.h("End-of-service gratuity for the period before the start")+
      T.p("The end-of-service grant or gratuity for the period before mandatory contributions start is calculated under the Labour Law or other relevant employment regulations, taking into account any better rights and benefits granted to the worker. If it is settled to the worker or to the Savings System, it is calculated on the worker’s last basic wage on the settlement date; if it is kept with the employer, it is calculated on the last basic wage at the end of service (Article 61 of the Labour Law).")+
      T.p("The worker’s rights for previous service remain protected and are handled under the approved options and rules. The options are:")
    },
    {ch:"End-of-service gratuity", k:"End-of-service gratuity", title:"The relationship between the Savings System and the end-of-service gratuity", bare:true, body:
      MC("The relationship between the Savings System and the end-of-service gratuity")+
      T.p("<b>Option 1: keep the gratuity with the employer: </b>the end-of-service gratuity for the previous period remains an obligation of the employer and is paid to the worker at the end of service under the Labour Law or other relevant employment regulations (Article 138 of the Social Protection Law), calculated on the last basic wage at the end of service.")+
      T.p("<b>Option 2: pay the gratuity to the worker: </b>settle the end-of-service gratuity for the previous period and pay it directly to the worker by any approved payment method, documenting the worker’s acknowledgement of receipt, under the approved rules and procedures.")+
      T.p("<b>Option 3: deposit the gratuity in the worker’s account with the Fund: </b>deposit the end-of-service gratuity for the previous period in the worker’s account with the Social Protection Fund, under the governing rules.")+
      T.p("Comparing the three options: who holds the amount, when it is paid, which wage it is calculated on, whether it earns returns, and who bears the risk of the employer failing.")
    },
    {ch:"End-of-service gratuity", k:"End-of-service gratuity", title:"The relationship between the Savings System and the end-of-service gratuity", bare:true, body:
      MC("The relationship between the Savings System and the end-of-service gratuity")+
      T.tb(["Aspect","Option 1: settle the entitlements","Option 2: transfer the entitlements to the Savings System","Option 3: keep the end-of-service gratuity"],[["<b>Nature of the option</b>","Settling the worker’s entitlements for the previous period","Transferring previous entitlements to the worker’s savings account","Keeping the previous period’s entitlements as an obligation of the employer until the end of service, under Article 138 of the Social Protection Law and the Labour Law"],["<b>Who holds the amount?</b>","The worker, after receiving the entitlements","The Social Protection Fund, in the worker’s savings account","The employer, until the entitlement date"],["<b>When is the amount paid?</b>","On the settlement date","Under the system’s payout rules","When the employment relationship ends"]])
    },
    {ch:"End-of-service gratuity", k:"End-of-service gratuity", title:"The relationship between the Savings System and the end-of-service gratuity", bare:true, body:
      MC("The relationship between the Savings System and the end-of-service gratuity")+
      T.tb(["Aspect","Option 1: settle the entitlements","Option 2: transfer the entitlements to the Savings System","Option 3: keep the end-of-service gratuity"],[["<b>Which wage is used?</b>","The worker’s last basic wage on the settlement date, under the calculation rules approved by the Ministry of Labour","The worker’s last basic wage on the settlement date, under the calculation rules approved by the Ministry of Labour","The last basic wage at the end of service, under the Labour Law"],["<b>Does it earn returns?</b>","It earns no returns within the system after it is paid","It earns investment returns as an opening balance in the worker’s account, like amounts deposited in the personal account (Article 141 of the Law)",""],["<b>Who bears the financial obligation?</b>","The employer, at settlement","The employer, when transferring the entitlements","The employer, when paying the gratuity"]])
    },
    {ch:"End-of-service gratuity", k:"End-of-service gratuity", title:"The relationship between the Savings System and the end-of-service gratuity", bare:true, body:
      MC("The relationship between the Savings System and the end-of-service gratuity")+
      T.tb(["Aspect","Option 1: settle the entitlements","Option 2: transfer the entitlements to the Savings System","Option 3: keep the end-of-service gratuity"],[["<b>Risk of the employer failing</b>","The risk of non-payment ends once the settlement is complete","It ends once the entitlements are actually deposited in the worker’s account","It remains tied to the employer’s ability to pay the entitlements"],["<b>Effect on the worker</b>","Receives the entitlements under the settlement","The entitlements are added to the worker’s savings","Keeps the right to the gratuity when it falls due"]])+
      T.h("Separating the periods")+
      T.tb(["Period","How rights are calculated","Financial responsibility"],[["<b>Before the Savings System</b>","Handling end-of-service entitlements","The employer"],["<b>After the Savings System</b>","Monthly contributions of 9% of the basic wage, plus the returns earned","The employer pays the monthly contributions to the Fund"]])+
      T.p("Separating the two periods makes clear the rights and obligations for each, with no double counting of end-of-service entitlements for the same period.")
    },
    {ch:"Payout cases", k:"Payout cases", title:"Cases for paying out savings", bare:true, toc:[[1,9,"Payout cases"]], body:
      MS(9,"Cases for paying out savings")+
      T.p("Payout of savings is subject to the entitlement cases, conditions and procedures set in the system. Building savings is different from being entitled to have them paid out: having a savings balance does not necessarily mean it can be withdrawn at any time.")+
      T.p("Under Article 143 of the Law, the saver is entitled to their savings in the following cases:")+
      T.st(["End of a non-Omani worker’s employment relationship, unless tied to another employment contract; paid when the worker leaves the Sultanate of Oman, or three months after the end of the employment relationship if the worker stays in Oman and is not tied to another employment contract when applying (Article 109 of the Regulation)","End of service of an Omani saver with entitlement to a pension, except a partial permanent occupational disability pension, or entitlement to the lump-sum compensation","Paying contributions or monthly deposits for at least 180 months","Death of the saver; the savings are paid to the legal heirs through the competent court, and pass to the Savings System if there are no beneficiaries (item 4 of Article 143)","Permanent disability. Savings may also be used to pay the insured person’s contributions to the old-age, disability and death branch and the occupational injuries and diseases branch in the cases set out in the Regulation, and the Board may add or change cases"])
    },
    {ch:"Payout cases", k:"Payout cases", title:"Cases for paying out savings", bare:true, toc:[[1,10,"Employer responsibilities"]], body:
      MC("Cases for paying out savings")+
      T.p("Savings are paid at the saver’s request as a lump sum or in monthly, quarterly or annual instalments, with returns continuing to be calculated until the savings run out (Article 142). The saver must notify the Fund of leaving the system or losing any of its conditions, and request payout of their savings within one month of that date; otherwise returns are calculated at the minimum for one year and then stop (Article 144 of the Law and Article 112 of the Regulation).")+
      MS(10,"Employer responsibilities")+
      T.p("The main responsibilities of employers are:")+
      T.ul(["Making sure non-Omani workers’ contracts are registered with the Ministry of Labour, as those covered by the mandatory level are identified automatically through the link with the Ministry","Reviewing and updating employee data in Ministry of Labour records, so that it is reflected automatically in the Fund’s databases","Checking and updating the registered basic wages","Registering non-Omani workers within 30 days of joining (Article 97), paying contributions within the deadlines for social insurance contributions (Article 101), and updating any change in a worker’s wage or status with the Ministry of Labour on time, as it is reflected automatically at the Fund","Protecting employees’ rights for service periods before the start","Complying with the rules governing wages and contributions","Learning the rules on optional deposits when wishing to offer additional savings incentives or grants."])
    },
    {ch:"Employer responsibilities", k:"Employer responsibilities", title:"Employer responsibilities", bare:true, toc:[[1,11,"Benefits for employers"]], body:
      MC("Employer responsibilities")+
      T.h("Accurate wages and protection of rights")+
      T.p("Mandatory-level contributions are calculated on the worker’s correct basic wage, so accurate and up-to-date recorded data is one of the employer’s core responsibilities.")+
      T.p("Wage data must reflect the correct contractual position and comply with the governing legislation, so that contributions and savings are calculated correctly. Any incorrect change to the basic wage may affect the value of contributions paid for the worker and the worker’s financial rights.")+
      MS(11,"Benefits of the Savings System for employers")+
      T.p("The Savings System helps employers organise their financial obligations for end-of-service gratuities by moving to set monthly contributions, which allows:")+
      T.ul(["Clear financial obligations that can be planned in advance","Less build-up of end-of-service gratuities over long periods","A lower chance of facing large financial obligations when employees’ service ends","Better management of cash flows","Support for the financial stability and operational planning of establishments."])+
      T.p("The optional level also allows employers to offer additional savings incentives or grants to their employees, within a regulated framework.")+
      T.h("Establishments of all sizes")+
      T.p("Monthly contributions matter for all establishments, as they reduce the risk of facing accumulated end-of-service gratuities when several employees leave around the same time.")
    },
    {ch:"Benefits for employers", k:"Benefits for employers", title:"Benefits of the Savings System for employers", bare:true, body:
      MC("Benefits of the Savings System for employers")+
      T.p("The system helps establishments know their financial obligations in advance and spread them over regular periods, strengthening their ability to plan and manage liquidity.")+
      T.p("Even so, early preparation is still needed to include contributions in monthly operating expenses, as establishments differ in their ability to manage obligations according to their resources and the nature of their activities.")+
      T.h("Continuity and growth of establishments")+
      T.p("The Savings System helps establishments organise their financial obligations and spread them over regular periods, supporting the continuity of their activities and better quality of production and services, and providing a better environment for growth and expansion according to each establishment’s capacity and circumstances. It also makes obligations and their payment dates clear in advance, strengthening financial planning and helping establishments take more stable financial and operational decisions.")+
      T.h("The system and the prices of goods and services")+
      T.p("The Savings System organises financial entitlements linked to the employment relationship; it does not regulate the prices of goods and services or impose fees on them.")+
      T.p("The financial effects of the system differ from one establishment to another according to the number of employees, their wages, the nature of the activity and previous obligations.")+
      T.p("Moving to monthly contributions makes obligations clearer and easier to plan, while the prices of goods and services depend on many economic and operational factors.")
    },
    {ch:"Benefits for employers", k:"Benefits for employers", title:"Benefits of the Savings System for employers", bare:true, toc:[[1,12,"Labour market"],[1,13,"Omanis and non-Omanis"]], body:
      MC("Benefits of the Savings System for employers")+
      T.p("The prices of goods and services depend on many economic and operational factors, and the relevant authorities regulate and monitor them within their mandates.")+
      MS(12,"The Savings System and the labour market")+
      T.p("The Savings System makes the financial rights and obligations between worker and employer clearer, through a defined regulatory framework for end-of-service entitlements.")+
      T.p("It also helps organise obligations linked to employment relationships, supporting establishments’ financial stability and their ability to plan. The system does not in itself change the rules on employing national workers or Omanisation policies, which are governed by the relevant legislation and policies.")+
      T.p("Commercial concealment and other irregular practices are subject to the relevant legislation and oversight, and no direct link between the Savings System and their increase or decrease can be asserted without data to support it.")+
      MS(13,"The relationship between the rights of Omani and non-Omani workers")+
      T.p("The mandatory level regulates end-of-service entitlements for specified groups of non-Omani workers, while the rights of Omani workers are regulated under the insurance schemes in the Social Protection Law, including protection related to old age, disability, death and the other risks covered by the relevant provisions.")
    },
    {ch:"Omanis and non-Omanis", k:"Omanis and non-Omanis", title:"The relationship between the rights of Omani and non-Omani workers", bare:true, toc:[[1,14,"Social protection"]], body:
      MC("The relationship between the rights of Omani and non-Omani workers")+
      T.p("This is part of an integrated legislative system that takes into account the different nature, rights and obligations of the groups covered. The optional level also offers additional savings opportunities to the groups specified in the Social Protection Law, including insured and uninsured Omanis.")+
      T.p("Contributions are 9% of the basic wage monthly, equal to 1.08 months for each year compared with one month under the traditional gratuity, and investment returns of at least 2% a year are added. Savings are actually funded and kept in a personal account in the worker’s name, so they are not affected if the employer fails or closes, and they move with the worker when changing employer. Where wages grow quickly, the traditional gratuity may come close to the savings, but actual investment returns may exceed the minimum.")+
      MS(14,"The Savings System and the development of social protection")+
      T.p("The Savings System is one of the schemes included in the Social Protection Law, and is part of developing the system, making financial rights and obligations clearer and ensuring their management is sustainable.")+
      T.p("The system combines regulating end-of-service entitlements for the non-Omani workers it covers with offering additional savings opportunities to the groups specified in the Social Protection Law.")+
      T.p("This reflects a move towards developing tools that help protect and organise financial rights, integrated with the other schemes and insurance branches of the social protection system.")
    },
    {ch:"Social protection", k:"Social protection", title:"The Savings System and the development of social protection", bare:true, body:
      MC("The Savings System and the development of social protection")+
      T.p("<b>Existing savings or supplementary programmes at employers:</b> if any supplementary programme is stopped, the entity that set it up must transfer its assets, plus the difference between liabilities and assets if any, to the Savings System based on a study that sets each member’s share, and the member is registered in the Savings System directly (Articles 99 and 114 of the Executive Regulation).")
    },
    {ch:"Definition and levels", k:"Definition and levels", title:"Definition, levels and application", bare:true, toc:[[2,1,"Definition and levels"]], body:
      MP(2)+
      MS(1,"Definition, levels and application")+
      T.qa([["What is the Savings System?","A system based on defined contributions, in which the participant’s savings consist of the contributions and deposits paid for them plus the investment returns earned on them, under the governing rules."],["Does the Savings System have more than one level?","Yes, it has two levels: a <b>mandatory level</b> that regulates end-of-service entitlements for covered non-Omani workers, and an <b>optional level</b> for the four groups specified in Article 136 of the Law: insured and uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers."],["What is the difference between the mandatory level and the optional level?","The <b>mandatory level</b> regulates the employer’s end-of-service gratuity obligation through a monthly contribution of 9% of the covered worker’s basic wage, which is not deducted from the worker’s wage. <b>The optional level</b> allows the participant to deposit additional amounts in their savings account, and the employer to offer savings incentives or grants to its employees."]])
    },
    {ch:"Definition and levels", k:"Definition and levels", title:"Definition, levels and application", bare:true, toc:[[2,2,"Target groups"]], body:
      MC("Definition, levels and application")+
      T.qa([["When does the Savings System start?","From 19 July 2027; contributions for July 2027 are charged for the whole month. <span class=\"ref\">(Details: “Start date”)</span>"],["Why is the Savings System being introduced?","To regulate end-of-service entitlements, protect the financial rights of covered workers and clarify employers’ obligations, while offering additional savings opportunities."]])+
      MS(2,"Target groups")+
      T.qa([["Who is covered by the mandatory level?","Non-Omani workers in the groups and sectors covered by law, including the specified groups in units of the State Administrative Apparatus and private-sector commercial establishments subject to the Labour Law."],["Does the mandatory level cover domestic workers?","The mandatory level does not currently cover non-Omani workers whose employment relationships are governed by special laws, systems or regulations, including domestic workers and similar categories."],["Who can benefit from the optional level?","The four groups specified in Article 136 of the Law: Omanis insured under the social insurance branches, uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers wishing to pay savings amounts for their employees. The Fund’s Board of Directors may add other groups."]])
    },
    {ch:"Target groups", k:"Target groups", title:"Target groups", bare:true, toc:[[2,3,"Contributions"]], body:
      MC("Target groups")+
      T.qa([["Can an insured Omani benefit from the optional level?","Yes. Omanis insured under the social insurance branches are one of the four groups to which the optional level applies, along with uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers."],["Is the Savings System limited to non-Omani workers?","No. The mandatory level is for the non-Omani workers it covers, while the optional level is for the four groups specified in Article 136 of the Law: insured and uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers."],["Can anyone open an account at the optional level?","No. Membership of the optional level is limited to the four groups specified in Article 136 of the Law: insured and uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers. The Fund’s Board of Directors may add other groups."]])+
      MS(3,"Contributions and deposits")+
      T.qa([["What is the contribution rate at the mandatory level?","9% of the covered worker’s basic wage, paid by the employer."],["Is the 9% deducted from the worker’s wage?","The employer pays the full contribution; it is not deducted from the worker’s wage."]])
    },
    {ch:"Contributions", k:"Contributions", title:"Contributions and deposits", bare:true, body:
      MC("Contributions and deposits")+
      T.qa([["How are contributions paid?","They are included in the monthly contributions notice the Fund issues to the employer, and paid within the deadlines set for social insurance contributions (Article 101 of the Executive Regulation). <span class=\"ref\">(Details: “Contributions and payment at the mandatory level”)</span>"],["Is the 9% different from other insurance contributions?","Yes. Each scheme or insurance branch has its own purpose, calculation basis and contribution rates, and Savings System contributions should not be confused with other insurance contributions."],["Can the participant increase their savings from their own money?","Yes. The optional level allows the participant to deposit additional amounts in their personal savings account, under the governing rules."],["Can the employer make additional savings contributions for its employees?","Yes. The optional level allows the employer to deposit amounts in its employees’ savings accounts as incentives or additional grants."],["Are optional contributions counted within the 9%?","No. The 9% is the contribution required at the mandatory level, while amounts paid at the optional level are additional deposits."]])
    },
    {ch:"Contributions", k:"Contributions", title:"Contributions and deposits", bare:true, toc:[[2,4,"End-of-service gratuity"]], body:
      MC("Contributions and deposits")+
      T.qa([["Must all employers offer additional savings incentives?","No. The optional level allows employers to offer additional savings incentives or grants to their employees by depositing amounts in their savings accounts, under the system’s governing rules. The decision to make these contributions is the employer’s."],["Are there minimum or maximum limits on optional deposits?","Yes. A deposit must be at least OMR 100 each time, and annual deposits may not exceed twelve times the contributory wage ceiling for the saver and the employer each, i.e. OMR 36,000 a year for each party at the current ceiling of OMR 3,000."],["Can the participant deposit monthly or at any time?","Yes. Deposits may be made at any time within the limits set out in the previous question."]])+
      MS(4,"End-of-service gratuity")+
      T.qa([["Does the Savings System abolish the end-of-service gratuity?","The mandatory level replaces the end-of-service gratuity for the period in which the system applies to the covered worker, while previous rights are protected under the set rules."]])
    },
    {ch:"End-of-service gratuity", k:"End-of-service gratuity", title:"End-of-service gratuity", bare:true, body:
      MC("End-of-service gratuity")+
      T.qa([["Does the employer pay both savings contributions and the end-of-service gratuity for the same period?","No. The obligations are not combined for the same period: the Savings System replaces the end-of-service gratuity for the period it covers (Article 137 of the Law), and the gratuity for the previous period remains protected and is handled under the three options."],["What happens to the end-of-service gratuity for the years before the start?","Rights due for the previous period remain protected and are handled under the set options and rules."],["What options are available for the previous end-of-service gratuity?","Keeping the gratuity with the employer to be paid at the end of service, paying it directly to the worker with documented acknowledgement of receipt, or depositing it in the worker’s account with the Fund, under the approved rules and conditions."],["Must contributions be paid retroactively for previous years of service?","Monthly contributions for the period covered by the system start from the start date, while previous end-of-service entitlements are handled separately under the set options."],["Can the previous end-of-service gratuity be deposited in the worker’s savings?","Yes, as one of the set options for handling the previous period’s entitlements, under the approved rules and procedures."]])
    },
    {ch:"End-of-service gratuity", k:"End-of-service gratuity", title:"End-of-service gratuity", bare:true, toc:[[2,5,"Savings and payout"]], body:
      MC("End-of-service gratuity")+
      T.qa([["Is the previous end-of-service gratuity calculated on the last basic wage?","The end-of-service gratuity for the previous period is calculated under the Labour Law or other relevant employment regulations. If it is settled to the worker or to the Savings System, it is calculated on the last basic wage on the settlement date; if it is kept with the employer, it is calculated on the last basic wage at the end of service (Article 61 of the Labour Law)."]])+
      MS(5,"Savings, returns and payout")+
      T.qa([["What do the participant’s savings consist of?","The contributions and deposits paid for them, according to the level of participation, plus the investment returns earned on them under the governing rules."],["Do savings earn investment returns?","Yes. The Fund invests the Savings System’s money under its investment policy and guarantees the saver a minimum investment return of 2% a year (Article 104 of the Executive Regulation). This does not mean a guaranteed fixed return above the minimum. <span class=\"ref\">(Details: “Components of savings and investment returns”)</span>"]])
    },
    {ch:"Savings and payout", k:"Savings and payout", title:"Savings, returns and payout", bare:true, body:
      MC("Savings, returns and payout")+
      T.qa([["Are investment returns guaranteed?","The Executive Regulation guarantees a minimum investment return of 2% a year (Article 104), covered when needed from the system’s reserves. The Fund announces the annual investment return rate on savings during the first quarter of the following year (Article 106), and it may exceed the minimum depending on investment results. If the saver becomes entitled to their savings before the rate is announced, the minimum applies (Article 107)."],["Can the participant withdraw their savings at any time?","No. Savings are paid when one of the entitlement cases in Article 143 of the Law is met, as set out in “Cases for paying out savings”. The exception is an Omani worker whose contribution surplus was deposited in the Savings System: they may request payout of the surplus savings at the end of each year without a return, and if they keep them, the return is calculated when an entitlement case is met (Article 110 of the Regulation)."],["Do withdrawal conditions differ between the mandatory and optional levels?","No. The same entitlement cases in Article 143 of the Law apply to both levels. <span class=\"ref\">(Details: “Cases for paying out savings”)</span>"]])
    },
    {ch:"Savings and payout", k:"Savings and payout", title:"Savings, returns and payout", bare:true, body:
      MC("Savings, returns and payout")+
      T.qa([["Does the worker receive their savings as soon as they resign?","Savings are not paid immediately on resignation. If the worker moves to another employment contract, the savings account continues and the new employer continues paying; if the employment relationship ends without another contract, the savings are paid when the worker leaves the Sultanate of Oman, or three months after the end of the employment relationship if the worker stays."],["Can the worker receive their savings when leaving the Sultanate of Oman?","Yes. A non-Omani worker is entitled to their savings when the employment relationship ends and they leave the Sultanate of Oman (Article 109 of the Executive Regulation). The amount is paid at their request as a lump sum or in instalments (Article 142 of the Law), provided they notify the Fund and submit the payout request within one month of leaving the system (Article 112 of the Regulation). Payment is normally to a local bank account, and international transfer is available in exceptional cases, so workers are advised to keep their international transfer details up to date so their entitlements reach them."],["Does the worker lose their savings if they move to another employer?","No. The savings account stays in the worker’s name whatever the employer, the new employer continues paying the monthly contributions into the same account, and savings are paid only in the entitlement cases set in Article 143 of the Law."]])
    },
    {ch:"Savings and payout", k:"Savings and payout", title:"Savings, returns and payout", bare:true, toc:[[2,6,"Costs and effects"]], body:
      MC("Savings, returns and payout")+
      T.qa([["Can the participant find out their savings balance?","Yes. The participant can check their balance through the Fund’s e-services portal and the “Hemaya” app, and any other channels introduced later."],["Can an Omani worker receive savings arising from contribution surplus?","Yes. An Omani worker whose contribution surplus (contributions above those calculated on the contributory wage ceiling) was deposited in the Savings System may request payout of these savings at the end of each year, without an investment return; if one of the entitlement cases in Article 143 of the Law is met, the return is calculated on them (Article 110 of the Executive Regulation)."],["Can the Fund deduct financial obligations owed to it from the saver’s savings?","Yes. The saver may use their savings to pay their contributions to the old-age, disability and death branch and the occupational injuries and diseases branch if they are liable to pay them, or to pay any financial obligation they owe the Fund. The Fund may also deduct financial obligations owed by the saver automatically from their savings if they are not paid on time (Article 111 of the Executive Regulation)."]])+
      MS(6,"Costs and economic effects")+
      T.qa([["Is the 9% an extra cost on top of the end-of-service gratuity?","The contribution and the end-of-service gratuity are not combined for the same period: the Savings System replaces the gratuity for the period it covers."]])
    },
    {ch:"Costs and effects", k:"Costs and effects", title:"Costs and economic effects", bare:true, body:
      MC("Costs and economic effects")+
      T.qa([["Does that mean there is no new financial effect on establishments?","The system does not create a new financial obligation; it organises an existing end-of-service obligation through regular monthly payment instead of letting it build up. The effect of moving to monthly payment on cash flows may differ between establishments according to their circumstances, but it gives them clarity on their obligations and a better ability to plan for them in advance."],["Could the system raise the prices of goods and services?","The prices of goods and services depend on many economic and operational factors, and there are authorities responsible for monitoring them within their powers."],["How does the Savings System support the continuity and growth of establishments?","The system helps establishments organise their end-of-service obligations and spread them monthly, giving greater clarity in financial planning and resource management, allowing them to set their operational and investment priorities according to their capacity and circumstances, supporting business stability and creating better conditions for continuity and growth."],["Can employers benefit from the optional level?","Yes. It allows them to offer additional savings incentives or grants to their employees within a clear regulatory framework, under the governing rules."]])
    },
    {ch:"Workers’ rights", k:"Workers’ rights", title:"Workers’ rights and the labour market", bare:true, toc:[[2,7,"Workers’ rights"]], body:
      MS(7,"Workers’ rights and the labour market")+
      T.qa([["Why does the mandatory level target non-Omani workers?","Because it regulates end-of-service entitlements for specified groups of them, while the rights of Omani workers are regulated under the insurance schemes in the Social Protection Law."],["Does the non-Omani worker get an extra benefit at the expense of the Omani worker?","The mandatory level organises the employer’s obligation for end-of-service entitlements; it is not an additional financial grant from the State to the non-Omani worker. Rights and benefits differ according to the schemes and the groups covered."],["Can an Omani worker benefit from the Savings System?","Yes. The optional level allows Omanis, whether insured or uninsured, to save under the governing rules."],["Does the system affect employment opportunities for Omanis?","The system does not in itself change the rules on employing Omanis or Omanisation policies. Studying its wider economic effects requires data and specialised analysis, and there are authorities responsible for this within their mandates."]])
    },
    {ch:"Workers’ rights", k:"Workers’ rights", title:"Workers’ rights and the labour market", bare:true, toc:[[2,8,"Compliance"]], body:
      MC("Workers’ rights and the labour market")+
      T.qa([["Could the system affect commercial concealment practices?","Organising contributions and linking them to the worker’s data and basic wage helps make the recorded financial obligations clear, while commercial concealment is subject to the relevant legislation and oversight. No direct link between the system and an increase or decrease in these practices can be asserted without data."]])+
      MS(8,"Compliance and procedures")+
      T.qa([["What happens if the employer does not pay contributions?","An employer that pays late, or pays based on unreal wages, is charged an additional amount of 8% a year of the contributions due, calculated for the period between the due date and the payment date, subject to the rules on force majeure (Article 102 of the Executive Regulation), in addition to the general administrative penalties set in the Executive Regulation. The Fund may pay from the Savings System’s reserves to provide a minimum level of savings for a non-Omani saver covered by the system on a mandatory basis, under the set rules (Article 105)."],["Can the employer reduce the basic wage to lower contributions?","Wage data must reflect the correct contractual position and comply with the governing legislation, and the employer is responsible for the accuracy of the data on which contributions are calculated."],["Can the contribution be passed on to the worker?","The employer pays the contributions required at the mandatory level; they are not deducted from the worker’s wage."]])
    },
    {ch:"Compliance", k:"Compliance", title:"Compliance and procedures", bare:true, body:
      MC("Compliance and procedures")+
      T.qa([["What must employers do before the start?","Review and update employees’ data and basic wages with the Ministry of Labour, learn about the options for the previous end-of-service gratuity, and prepare for monthly payment."],["How can a participant register at the optional level?","The participant registers themselves through the Fund’s e-services; registration is complete once the first deposit of at least OMR 100 is paid, and it stays valid until stopped (Article 96 of the Regulation). Some insured persons are registered in the system directly in the cases set out in Article 99 of the Regulation, such as those whose contributions to the old-age, disability and death branch exceed the contributions calculated on the contributory wage ceiling."],["Where can correct information about the system be found?","From the official sources of the Social Protection Fund, which ensure accurate information on the groups, contributions, rights and procedures."]])
    },
    {ch:"Introductory messages", k:"Introductory messages", title:"Introductory messages", bare:true, toc:[[3,1,"Introductory messages"]], body:
      MP(3)+
      MS(1,"Introductory messages")+
      T.nt("info","Media note: ","The messages are written as long explanations that do not work as a headline or a quote. It is suggested that each group be preceded by a quotable “one-line message”")+
      ML("The Savings System keeps end-of-service entitlements in an account in the worker’s name")+
      T.st(["The Savings System has two levels: a <b>mandatory level</b> that regulates end-of-service entitlements for the non-Omani workers it covers, and an <b>optional level</b> for the four groups specified in Article 136 of the Law: insured and uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers.","The Savings System is based on defined contributions, and savings consist of the amounts paid for the participant plus the investment returns earned on them under the governing rules.","The optional level aims to offer additional savings opportunities through the participant’s deposits or the employer’s contributions as incentives or grants.","Mandatory-level contributions start on 19 July 2027."])
    },
    {ch:"Mandatory level", k:"Mandatory level", title:"Mandatory level messages", bare:true, toc:[[3,2,"Mandatory level"],[3,3,"Optional level"]], body:
      MS(2,"Mandatory level messages")+
      ML("9% of the basic wage, paid monthly by the employer, with nothing deducted from the worker")+
      T.st(["The employer pays a monthly contribution of 9% of the non-Omani worker’s basic wage, without deducting it from the worker’s wage.","The Savings System replaces the end-of-service gratuity for the period it covers, with no double obligation for the same period.","The worker’s rights for previous service remain protected and are handled under the set options and rules.","Savings System contributions are included in the monthly contributions notice that the Social Protection Fund issues to employers.","Paying contributions monthly helps employers organise their financial obligations and limits the build-up of end-of-service entitlements."])+
      MS(3,"Optional level messages")+
      ML("An open door to additional savings for insured and uninsured Omanis, non-Omani workers and employers")+
      T.st(["The optional level allows the participant to deposit additional amounts in their personal savings account, under the governing rules.","Employers can offer additional savings incentives or grants to their employees by depositing in their savings accounts.","Optional deposits differ from the contributions required at the mandatory level and are not a substitute for them."])
    },
    {ch:"Optional level", k:"Optional level", title:"Optional level messages", bare:true, toc:[[3,4,"Rights and obligations"]], body:
      MC("Optional level messages")+
      T.st(["The optional level is for the four groups specified in Article 136 of the Law: insured and uninsured Omanis, non-Omani workers whose savings exceed the mandatory level, and employers."])+
      MS(4,"Rights and obligations messages")+
      ML("Rights for the previous period are protected, and savings are paid in specified cases")+
      T.st(["The participant’s savings consist of the contributions and deposits paid for them plus the investment returns earned on them under the system’s rules.","Payout of savings is subject to the entitlement cases, conditions and procedures set in the system.","The employer is responsible for ensuring that employees’ data and basic wages are correct, so that contributions are calculated correctly.","Mandatory-level contributions are not a deduction from the worker’s wage but an obligation borne by the employer.","The mandatory level regulates end-of-service entitlements for groups of non-Omani workers, while the optional level offers additional savings opportunities to the groups specified in the Social Protection Law."])
    },
    {ch:"Economic messages", k:"Economic messages", title:"Economic and institutional messages", bare:true, toc:[[3,5,"Economic messages"],[3,6,"What we do not say"]], body:
      MS(5,"Economic and institutional messages")+
      ML("An existing obligation organised, not a new cost imposed")+
      T.st(["The Savings System helps establishments see their financial obligations clearly and plan for them regularly, while early preparation for payment remains important.","The prices of goods and services depend on many economic and operational factors, and competent authorities regulate this within their powers.","The Savings System does not in itself change the rules on employing Omanis or Omanisation policies; competent authorities regulate these within their powers.","The Savings System combines regulating end-of-service entitlements with offering additional savings opportunities, within the legislation governing the social protection system.","Refer to the official sources of the Social Protection Fund for accurate information on the groups, contributions, rights and procedures."])+
      MS(6,"What we do not say")+
      T.st(["We do not describe the contribution as a fee or a tax","We do not promise a return above the minimum","We do not use “expected” about the announced date","We do not compare the 9% with the contribution rates of the social insurance branches"])
    },
    {ch:"What we do not say", k:"What we do not say", title:"What we do not say", bare:true, body:
      MC("What we do not say")+
      T.st(["We do not assert the system’s effect on prices, commercial concealment or Omanisation","We refer unresolved procedural questions to “The Fund will announce the details through its official channels”"])
    },
    {ch:"Information to be completed", k:"Information to be completed", title:"Information to be completed by Savings System specialists", bare:true, toc:[[4,1,"Information to be completed"]], body:
      MP(4)+
      MS(1,"Information to be completed by Savings System specialists")+
      T.tb(["No.","Subject","Information to be completed","Detail"],[["1","<b>Start date for both groups</b>","19 July 2027","—"],["2","<b>Optional groups</b>","Eligibility conditions and detailed groups","The four groups are set in Article 136 of the Law, and the Fund’s Board of Directors may add other groups."],["3","<b>Deposit limits</b>","Minimum, maximum and frequency of deposits","Minimum OMR 100 per deposit, and an annual maximum of twelve times the contributory wage ceiling for the saver and the employer each (Article 100). Deposits are made through the various collection channels currently approved by the Fund."],["4","<b>Employer contributions</b>","Conditions for offering incentives and grants, and how they are managed","There are currently no special rules for employer contributions; the minimum of OMR 100 per worker per deposit and the annual limit of OMR 36,000 per worker apply."]])
    },
    {ch:"Information to be completed", k:"Information to be completed", title:"Information to be completed by Savings System specialists", bare:true, body:
      MC("Information to be completed by Savings System specialists")+
      T.tb(["No.","Subject","Information to be completed","Detail"],[["5","<b>Payout and withdrawal</b>","Entitlement cases and the conditions for each level","Entitlement cases are in Article 143, payout methods in Article 142, and details in Articles 109 and 112 of the Regulation. The payout request is submitted through the Fund’s e-channels, such as the e-services portal, attaching only the documents supporting the payout reason, such as the inheritance deed on death. Processing is allowed once the notice arrives from the competent authority for the payout reason, such as the Ministry of Labour’s notice cancelling the work permit on departure, or the Royal Oman Police notice on death. Processing usually takes 5 to 10 days at most from the date the documents are complete."]])
    },
    {ch:"Information to be completed", k:"Information to be completed", title:"Information to be completed by Savings System specialists", bare:true, body:
      MC("Information to be completed by Savings System specialists")+
      T.tb(["No.","Subject","Information to be completed","Detail"],[["6","<b>End of service</b>","Detailed statement of the mechanism and procedures","A non-Omani worker may submit the payout request at any time before leaving, and the responsible officer may process it once the Ministry of Labour confirms that the worker’s work permit has been cancelled because the service ended. If the worker stays in the Sultanate of Oman on a new visa without being tied to another employment contract, the request is processed three months after this confirmation. The amount is transferred to a local bank account first; if that is not possible, it is transferred internationally under the approved rules."]])
    },
    {ch:"Information to be completed", k:"Information to be completed", title:"Information to be completed by Savings System specialists", bare:true, body:
      MC("Information to be completed by Savings System specialists")+
      T.tb(["No.","Subject","Information to be completed","Detail"],[["7","<b>Resignation</b>","Detailed statement of the mechanism and procedures","Savings are not paid immediately on resignation. If the worker moves to another employment contract, the savings account continues and the new employer continues paying; if the employment relationship ends without another contract, the savings are paid when the worker leaves the Sultanate of Oman, or three months after the end of the employment relationship if the worker stays."],["8","<b>Departure</b>","Detailed statement of the mechanism and procedures","When the Ministry of Labour reports the worker’s work permit status as “Cancelled”, or indicates that cancellation has started, a savings payout request can be submitted and processed by the Savings Section."],["9","<b>Death</b>","Detailed statement of the mechanism and procedures","A deceased person’s savings are paid under the legal inheritance deed; the amount is transferred to the competent court, which distributes it among the heirs, and it passes to the Savings System if there are no beneficiaries."]])
    },
    {ch:"Information to be completed", k:"Information to be completed", title:"Information to be completed by Savings System specialists", bare:true, body:
      MC("Information to be completed by Savings System specialists")+
      T.tb(["No.","Subject","Information to be completed","Detail"],[["10","<b>Moving between employers</b>","Continuity of the account, rights and procedures","When a new employment contract is received for the worker, a new deposit source is added to the same personal account; no new account is opened."],["11","<b>Previous end-of-service gratuities</b>","Conditions of the three options and the calculation method","The employer sets the action for each worker separately, looking up the estimated amount and attaching the supporting document; the worker is notified of the decision and their response is recorded."],["12","<b>Late payment</b>","Procedures and legal effects","An additional amount of 8% a year on the late contribution principal, calculated in proportion to the actual period of delay from the due date to the payment date, even if less than a year; no additional amount is charged on the additional amount (Article 102), in addition to the general administrative penalties set in the Executive Regulation. The penalty is compounded. Example: late contributions of OMR 1,000 for 3 months = 1,000 × [ (1.08) ^ (3/12) − 1 ] = OMR 19.427."],["13","<b>E-services</b>","Registration, enquiries, deposits and payout","The Fund’s e-services portal and the “Hemaya” app, and any other channels introduced later."]])
    },
    {ch:"Information to be completed", k:"Information to be completed", title:"Information to be completed by Savings System specialists", bare:true, body:
      MC("Information to be completed by Savings System specialists")+
      T.tb(["No.","Subject","Information to be completed","Detail"],[["14","<b>Existing savings and supplementary programmes</b>","Effect of existing savings or supplementary programmes at employers on mandatory-level contributions","They do not affect savings at the mandatory level; when a supplementary programme at an employer ends, the programme members’ share is allocated to their Savings System accounts."]])
    }
  ];}
};
/* MEDIA-EN-END */

/* @@EN-END@@ */
