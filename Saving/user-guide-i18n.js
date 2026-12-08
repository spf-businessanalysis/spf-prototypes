/* =====================================================================
   ترجمات دليل العامل غير العماني ودليل المدخر الاختياري
   English · اردو · മലയാളം · हिन्दी · Filipino
   تُستدعى الدوال عند بناء الكتاب، وتستخدم T و fig المعرّفتين في user-guide.html
   ===================================================================== */
window.LANGS = [
  {id:'ar', name:'العربية', dir:'rtl'},
  {id:'en', name:'English', dir:'ltr'},
  {id:'ur', name:'اردو', dir:'rtl'},
  {id:'ml', name:'മലയാളം', dir:'ltr'},
  {id:'hi', name:'हिन्दी', dir:'ltr'},
  {id:'tl', name:'Filipino', dir:'ltr'}
];

window.UIS = {
  en:{about:'About this guide', aboutK:'Preface', aboutP:a=>`This guide explains, step by step, the tasks of <b>${a}</b> in the Savings System, with screenshots of the system screens and the related rules and deadlines.`,
    refs:'References', refList:['Social Protection Law promulgated by Royal Decree No. 52/2023.','Executive Regulation issued by Decision No. R/7/2023.','Business Requirements Document for the Savings System.'],
    legend:'Symbols', legendItems:[['info','Note','Explanatory information that helps understand the procedure.'],['warn','Caution','Something to watch so the procedure is not held up.'],['rule','Rule','An approved business rule that cannot be bypassed.'],['tip','Guidance','A recommended practice.']],
    shots:'Screens are shown in English using the system’s automatic translation; the original interface is in Arabic.',
    toc:'Contents', tocK:'Index', notes:'Notes', footer:'User Guide — Savings System', fig:'Figure', tag:'Savings System', ed:'Version 1.0 — Draft for review', fund:'Social Protection Fund', lib:'Savings System — User Guides', back:'Screens shown are prototypes and may differ from the final system', draft:'Draft for review', page:(a,n)=>`Page ${a} of ${n}`, cover:'Cover', backCover:'Back cover', openHint:'Click the cover to open the guide', zoom:'Click to enlarge'},
  ur:{about:'اس رہنما کے بارے میں', aboutK:'پیش لفظ', aboutP:a=>`یہ رہنما نظامِ بچت میں <b>${a}</b> کے کام قدم بہ قدم بیان کرتی ہے، نظام کی اسکرینوں کی تصاویر اور متعلقہ قواعد و مقررہ مدتوں کے ساتھ۔`,
    refs:'حوالہ جات', refList:['سماجی تحفظ کا قانون، جاری کردہ بموجب شاہی فرمان نمبر 52/2023۔','انتظامی ضابطہ، جاری کردہ بموجب فیصلہ نمبر ر/7/2023۔','نظامِ بچت کی کاروباری ضروریات کی دستاویز۔'],
    legend:'علامات', legendItems:[['info','ملاحظہ','وضاحتی معلومات جو طریقۂ کار سمجھنے میں مدد دیتی ہیں۔'],['warn','انتباہ','ایسی بات جس پر توجہ ضروری ہے تاکہ کارروائی نہ رکے۔'],['rule','قاعدہ','منظور شدہ قاعدہ جس سے تجاوز نہیں کیا جا سکتا۔'],['tip','رہنمائی','تجویز کردہ طریقہ۔']],
    shots:'اسکرینیں نظام کے خودکار ترجمے کے ذریعے اردو میں دکھائی گئی ہیں؛ اصل انٹرفیس عربی میں ہے۔',
    toc:'فہرست', tocK:'اشاریہ', notes:'نوٹس', footer:'صارف رہنما — نظامِ بچت', fig:'شکل', tag:'نظامِ بچت', ed:'ورژن 1.0 — جائزے کے لیے مسودہ', fund:'صندوقِ سماجی تحفظ', lib:'نظامِ بچت — صارف رہنمائیاں', back:'دکھائی گئی اسکرینیں ابتدائی نمونے ہیں اور حتمی نظام سے مختلف ہو سکتی ہیں', draft:'جائزے کے لیے مسودہ', page:(a,n)=>`صفحہ ${a} از ${n}`, cover:'سرورق', backCover:'پشتی سرورق', openHint:'رہنما کھولنے کے لیے سرورق پر کلک کریں', zoom:'بڑا کرنے کے لیے کلک کریں'},
  ml:{about:'ഈ ഗൈഡിനെക്കുറിച്ച്', aboutK:'ആമുഖം', aboutP:a=>`സേവിങ്സ് സിസ്റ്റത്തിൽ <b>${a}</b> ചെയ്യേണ്ട കാര്യങ്ങൾ സ്ക്രീൻ ചിത്രങ്ങളും ബന്ധപ്പെട്ട നിയമങ്ങളും സമയപരിധികളും സഹിതം ഘട്ടം ഘട്ടമായി ഈ ഗൈഡ് വിശദീകരിക്കുന്നു.`,
    refs:'അവലംബങ്ങൾ', refList:['രാജകീയ ഉത്തരവ് നമ്പർ 52/2023 പ്രകാരമുള്ള സാമൂഹിക സംരക്ഷണ നിയമം.','തീരുമാനം നമ്പർ R/7/2023 പ്രകാരമുള്ള നിർവ്വഹണ ചട്ടങ്ങൾ.','സേവിങ്സ് സിസ്റ്റത്തിന്റെ ബിസിനസ് ആവശ്യകതാ രേഖ.'],
    legend:'ചിഹ്നങ്ങൾ', legendItems:[['info','കുറിപ്പ്','നടപടിക്രമം മനസ്സിലാക്കാൻ സഹായിക്കുന്ന വിശദീകരണം.'],['warn','ജാഗ്രത','നടപടി തടസ്സപ്പെടാതിരിക്കാൻ ശ്രദ്ധിക്കേണ്ട കാര്യം.'],['rule','നിയമം','ലംഘിക്കാൻ പാടില്ലാത്ത അംഗീകൃത നിയമം.'],['tip','നിർദ്ദേശം','ശുപാർശ ചെയ്യുന്ന രീതി.']],
    shots:'സിസ്റ്റത്തിന്റെ സ്വയമേവയുള്ള വിവർത്തനത്തിലൂടെയാണ് സ്ക്രീനുകൾ മലയാളത്തിൽ കാണിക്കുന്നത്; യഥാർത്ഥ ഇന്റർഫേസ് അറബിയിലാണ്.',
    toc:'ഉള്ളടക്കം', tocK:'സൂചിക', notes:'കുറിപ്പുകൾ', footer:'ഉപയോക്തൃ ഗൈഡ് — സേവിങ്സ് സിസ്റ്റം', fig:'ചിത്രം', tag:'സേവിങ്സ് സിസ്റ്റം', ed:'പതിപ്പ് 1.0 — അവലോകനത്തിനുള്ള കരട്', fund:'സോഷ്യൽ പ്രൊട്ടക്ഷൻ ഫണ്ട്', lib:'സേവിങ്സ് സിസ്റ്റം — ഉപയോക്തൃ ഗൈഡുകൾ', back:'കാണിച്ചിരിക്കുന്ന സ്ക്രീനുകൾ പ്രാഥമിക മാതൃകകളാണ്; അന്തിമ സിസ്റ്റത്തിൽ വ്യത്യാസം ഉണ്ടാകാം', draft:'അവലോകനത്തിനുള്ള കരട്', page:(a,n)=>`പേജ് ${a} / ${n}`, cover:'പുറംചട്ട', backCover:'പിൻചട്ട', openHint:'ഗൈഡ് തുറക്കാൻ കവറിൽ ക്ലിക്ക് ചെയ്യുക', zoom:'വലുതാക്കാൻ ക്ലിക്ക് ചെയ്യുക'},
  hi:{about:'इस मार्गदर्शिका के बारे में', aboutK:'प्रस्तावना', aboutP:a=>`यह मार्गदर्शिका बचत प्रणाली में <b>${a}</b> के कार्य चरण-दर-चरण समझाती है, प्रणाली की स्क्रीनों के चित्रों और संबंधित नियमों व समय-सीमाओं के साथ।`,
    refs:'संदर्भ', refList:['शाही फ़रमान संख्या 52/2023 द्वारा जारी सामाजिक सुरक्षा कानून।','निर्णय संख्या R/7/2023 द्वारा जारी कार्यकारी विनियमन।','बचत प्रणाली का व्यावसायिक आवश्यकताएँ दस्तावेज़।'],
    legend:'प्रतीक', legendItems:[['info','टिप्पणी','प्रक्रिया समझने में सहायक व्याख्यात्मक जानकारी।'],['warn','सावधानी','ध्यान देने योग्य बात, ताकि प्रक्रिया न रुके।'],['rule','नियम','स्वीकृत नियम जिसका उल्लंघन नहीं किया जा सकता।'],['tip','मार्गदर्शन','अनुशंसित तरीका।']],
    shots:'स्क्रीनें प्रणाली के स्वचालित अनुवाद से हिन्दी में दिखाई गई हैं; मूल इंटरफ़ेस अरबी में है।',
    toc:'विषय-सूची', tocK:'अनुक्रमणिका', notes:'टिप्पणियाँ', footer:'उपयोगकर्ता मार्गदर्शिका — बचत प्रणाली', fig:'चित्र', tag:'बचत प्रणाली', ed:'संस्करण 1.0 — समीक्षा हेतु प्रारूप', fund:'सामाजिक सुरक्षा कोष', lib:'बचत प्रणाली — उपयोगकर्ता मार्गदर्शिकाएँ', back:'दिखाई गई स्क्रीनें प्रारंभिक नमूने हैं और अंतिम प्रणाली से भिन्न हो सकती हैं', draft:'समीक्षा हेतु प्रारूप', page:(a,n)=>`पृष्ठ ${a} / ${n}`, cover:'आवरण', backCover:'पिछला आवरण', openHint:'मार्गदर्शिका खोलने के लिए आवरण पर क्लिक करें', zoom:'बड़ा करने के लिए क्लिक करें'},
  tl:{about:'Tungkol sa Gabay na Ito', aboutK:'Paunang Salita', aboutP:a=>`Ipinapaliwanag ng gabay na ito, hakbang-hakbang, ang mga gawain ng <b>${a}</b> sa Savings System, kasama ang mga larawan ng mga screen at ang mga kaugnay na patakaran at takdang panahon.`,
    refs:'Mga Sanggunian', refList:['Social Protection Law na inilabas sa Royal Decree Blg. 52/2023.','Executive Regulation na inilabas sa Desisyon Blg. R/7/2023.','Business Requirements Document ng Savings System.'],
    legend:'Mga Simbolo', legendItems:[['info','Paalala','Paliwanag na tumutulong maunawaan ang proseso.'],['warn','Babala','Dapat bantayan upang hindi maantala ang proseso.'],['rule','Patakaran','Aprubadong patakaran na hindi maaaring lampasan.'],['tip','Payo','Inirerekomendang gawain.']],
    shots:'Ipinapakita ang mga screen sa Filipino gamit ang awtomatikong pagsasalin ng system; Arabic ang orihinal na interface.',
    toc:'Nilalaman', tocK:'Talaan', notes:'Mga Tala', footer:'User Guide — Savings System', fig:'Larawan', tag:'Savings System', ed:'Bersyon 1.0 — Draft para sa pagsusuri', fund:'Social Protection Fund', lib:'Savings System — Mga User Guide', back:'Ang mga screen ay mga prototype at maaaring iba sa huling system', draft:'Draft para sa pagsusuri', page:(a,n)=>`Pahina ${a} ng ${n}`, cover:'Pabalat', backCover:'Likod na pabalat', openHint:'I-click ang pabalat para buksan ang gabay', zoom:'I-click para palakihin'}
};

window.I18N = {en:{}, ur:{}, ml:{}, hi:{}, tl:{}};

/* ============================== ENGLISH ============================== */
I18N.en.worker = {
  label:'Non-Omani Worker', title:'Non-Omani Worker Guide',
  sub:'Mandatory savings: the personal account, objecting to the registered wage, previous-service gratuity settlement, and payout of savings.',
  aud:'the non-Omani worker registered in mandatory savings',
  pages:()=>[
    {k:'Introduction', title:'Overview of Mandatory Savings', body:
      T.p('All non-Omani workers are registered automatically in mandatory savings based on employment-contract data received from the Ministry of Labour. The system is the official replacement for the end-of-service gratuity under Article (137) of the Social Protection Law.')+
      T.kp([['9%','of the full basic wage monthly, no wage ceiling, paid by the employer'],['≥ 2%','minimum annual investment return'],['OMR','all amounts in Omani rials']])+
      T.h('Account components')+
      T.ul(['<b>Unified personal account:</b> one multi-source account per saver.','<b>Mandatory contributions:</b> a separate 9% item in the employer’s monthly invoice.','<b>Opening balance:</b> the previous-service gratuity, if the employer deposits it in the system.','<b>Employer optional deposits:</b> amounts the employer may deposit for the worker voluntarily; they belong to the worker once added to the account.','<b>Investment returns:</b> calculated monthly and shown as a separate source.'])+
      T.nt('info','Unpaid leave','Contributions continue during unpaid leave, and the employer bears their cost.')},
    {k:'Chapter 1', title:'Signing in to the System', body:
      T.p('The worker verifies their identity through the national digital identity gateway <b>Thiqa</b>, and the system assigns the role, permissions and dashboard.')+
      fig('w-dash','Saver dashboard')+
      T.st(['The worker signs in to the portal through Thiqa.','The system shows the role’s dashboard, with the balance, latest transactions and notifications.','The worker reviews any alerts, such as an unverified email or an employer decision awaiting a response.'])},
    {k:'Chapter 1', title:'Contact Details and Verification', body:
      T.p('The email address and phone number are taken from the employment contract when the record is created. The worker must review, update and verify them in the portal.')+
      T.ul(['Each starts as <b>unverified</b>, and an alert appears if either is missing or remains unverified.','Any change returns the edited field to unverified until it is verified again.','Once verified, later contract updates do not overwrite the verified value; the worker is alerted to any difference.','The worker is notified of every change and can report a change they did not make, which freezes the account immediately.'])+
      T.nt('warn','Before leaving Oman','The email and phone number must be verified to use the limited sign-in route from outside Oman.')+
      T.nt('tip','Phone number at Civil Status','Update your phone number with the Civil Status Directorate so that notifications and verification codes reach you.')},
    {k:'Chapter 2', title:'Unified Personal Account', body:
      T.p('The account screen shows the total balance, its sources, the registration date and the latest transactions, in one unified view.')+
      fig('w-account','Account details and balance sources')+
      T.nt('info','How the return is calculated','Each month’s return is calculated on that month’s opening balance, and any transaction takes effect from the following month. Until the year’s rate is approved, the 2% annual minimum is used.')+
      T.nt('rule','Privacy','The employer cannot see the worker’s investment returns or self-made deposits.')},
    {k:'Chapter 3', title:'Reviewing Contract Data Before Launch', body:
      T.p('Before launch, the worker sees the employment-contract data received from the Ministry of Labour, most importantly the <b>basic wage and the date it has been paid from</b>.')+
      fig('w-pl','Employment contract data screen')+
      T.st(['The worker confirms that the basic wage and its date are correct; the confirmation is recorded and the employer is informed.','Or the worker asks the employer to review them, entering the correct wage and date with a supporting document.','The worker follows the reply on the “My requests to the employer” screen.'])+
      T.nt('tip','Deadline','Review and correction are available until 01/07/2027.')},
    {k:'Chapter 4', title:'Objecting to the Registered Wage', body:
      T.p('The worker is notified of the basic wage registered with the Fund and of any change to it, and may object within <b>90 days</b> of its registration or change.')+
      fig('w-obj','Registered basic wage and objection')+
      T.st(['The worker enters the <b>correct basic wage</b> and <b>the date it has been paid from</b>.','The worker attaches supporting documents, such as the employment contract or a payslip.','The worker submits the objection, and the employer is notified immediately.'])},
    {k:'Chapter 4', title:'Objection Path and Deadlines', body:
      T.tl([['30 days','The employer accepts, rejects, or amends the basic wage and/or its date with a supporting document. With no response, the wage in the objection is <b>approved by default</b>.'],['7 days','The worker confirms the employer’s amendment, or changes it <b>one final time</b>. With no response, the employer’s amendment is approved.'],['7 days','The employer responds to the final figure: if accepted or no response, it is approved; if rejected, the worker is directed to a labour complaint.']])+
      T.h('If rejected')+
      T.p('The worker is guided to file a labour complaint with the Ministry of Labour under <b>Employment contract complaints</b>, type <b>Incorrect basic wage registered in the contract</b>. The request may later be updated with the result or a court ruling and referred to the Fund for review.')+
      T.h('Request statuses')+
      T.ch([['Submitted'],['Awaiting response','p'],['Accepted by employer','s'],['Accepted by default','s'],['Employer amended wage or date','p'],['Rejected by employer','d'],['Awaiting complaint result','p'],['Closed']])},
    {k:'Chapter 5', title:'Previous-Service End-of-Service Gratuity', body:
      T.p('During <b>July 2027</b>, the employer records what was done with the end-of-service gratuity for service before the system started, and the worker is notified of the decision and its supporting document.')+
      fig('w-eos','End-of-service settlement notice')},
    {k:'Chapter 5', title:'Settlement Options and the Worker’s Response', body:
      T.p('The employer’s decision is one of the following three actions:')+
      T.cd([['Transfer to bank account','The amount was transferred directly to the worker’s bank account, so it does not appear in the Savings System.'],['Deposit in the Savings System','The employer pays the amount to the Fund, and it appears in the worker’s account as an <b>opening balance</b>, earning a return from the month after it is deposited.'],['Deferred payment','Until the employment contract ends; applied automatically if no decision is made.',1]])+
      T.nt('rule','For documentation only','The worker confirms the decision or states it is incorrect, and responds separately to any annual-settlement declaration. The response has no consequences.')},
    {k:'Chapter 6', title:'International Transfer Details', body:
      T.p('Payouts go mainly to a local bank account; transfer abroad is available for exceptional cases, and its details are best entered before travelling.')+
      fig('w-intl','International transfer details')+
      T.tb(['Group','Details'],[['Beneficiary','Name in Latin letters as in the passport, passport number, nationality, address, phone, email.'],['Bank and account','Country, bank, SWIFT, routing code if required, account number or IBAN, currency.']])+
      T.nt('rule','Account in the worker’s name','Transfers are never made to another person’s account, and every change must be verified.')},
    {k:'Chapter 7', title:'When Savings Become Payable', body:
      T.p('The worker is entitled to payout when one of the following conditions is met, and the full entitled balance is paid:')+
      T.tb(['Condition','Explanation'],[['End of employment','The contract status at the Ministry of Labour is <b>Cancelled</b>, and the worker leaves Oman, or stays more than 3 months without another employment contract.'],['Contribution period','Contributions paid for at least 180 months.'],['Permanent disability','The worker’s permanent disability is established.'],['Death','The savings are paid to the legal heirs.']])+
      T.nt('rule','Late payment by the employer','Contributions the employer has not paid are never deducted from your payout; you receive the full entitlement, and the Fund collects the arrears from the employer.')+
      T.nt('info','Time limit','The right to claim lapses five years after the date of entitlement.')},
    {k:'Chapter 7', title:'Requesting Payout of Savings', body:
      T.p('When the employment relationship ends (status <b>Cancelled</b> at the Ministry of Labour), the worker submits the payout request through one of two paths:')+
      fig('w-disb','Savings payout request screen')+
      T.cd([['Path 1: Leaving Oman','Submitted before departure and saved as a <b>draft</b> that cannot be edited; it starts automatically once the contract is cancelled.'],['Path 2: Staying in Oman','On another visa type, more than 3 months after cancellation, with no other employment contract.']])},
    {k:'Chapter 7', title:'Payout Processing and Statuses', body:
      T.fl([['fa-file-signature','Request'],['fa-building','Employer statement'],['fa-scale-balanced','Settlement'],['fa-user-check','Approval'],['fa-money-bill-transfer','Transfer']])+
      T.ul(['The request is first referred to the employer, who has 10 working days to declare any amounts owed by the worker.','Settlement of entitlements and obligations is <b>mandatory</b> before payout.','The system calculates the payout amount; the worker cannot enter or change it.'])+
      T.nt('warn','Exchange-rate acknowledgement','The request is accepted only after the worker acknowledges that the exchange rate and fees are set at the actual transfer. The saver bears transfer fees and exchange differences.')},
    {k:'Chapter 7', title:'Payout Request Statuses', body:
      T.p('The worker follows the request on the payout screen. Each status means:')+
      T.tb(['Status','Meaning'],[['Draft','Submitted before departure; starts automatically when the contract is cancelled.'],['Awaiting processing','The request is with the Fund for review.'],['Awaiting employer statement','The employer has 10 working days to declare any amounts you owe.'],['Approved','The payout amount has been approved.'],['Transferring','The amount is being transferred to your bank account.'],['Transfer returned','The bank returned the transfer; the transfer details must be corrected.'],['Awaiting correction','You need to correct and verify the transfer details.'],['Paid','The amount has reached your account.']])+
      T.nt('info','Returned transfer','It is retried after the details are corrected and verified, with no limit on attempts; a reminder is sent every three months.')},
    {k:'Chapter 8', title:'Signing in from Outside Oman', body:
      T.p('If the digital identity is no longer available after leaving, the worker can use a <b>limited sign-in route</b> that does not depend on a valid residence card.')+
      fig('w-ext','Limited sign-in from outside Oman')+
      T.st(['The worker enters the civil (resident) number, phone number and email.','A one-time password is sent to the registered email, valid for <b>5 minutes</b>.','The session allows viewing the balance, updating transfer details, submitting and tracking a payout request, and uploading documents.'])},
    {k:'Chapter 9', title:'Appointing an Agent', body:
      T.p('The worker may appoint an agent to act on the account within set permissions and a set period, which is useful after leaving Oman.')+
      fig('o-del','Managing agents')+
      T.st(['Enter the agent’s civil number and confirm the name.','Choose the permissions (view, pay obligations, request payout) and the period.','Attach the notarised power of attorney; it takes effect once the agent accepts.'])+
      T.nt('info','From outside Oman','Without digital sign-in, register it with the Fund using a power of attorney attested by an Omani embassy or consulate.')},
    {k:'Chapter 10', title:'Requests and Complaints', body:
      T.p('The saver submits a complaint or enquiry from within the system in one step: choose the subject, write the complaint, and attach a document if needed. Each complaint gets a tracking number.')+
      fig('w-crm','Requests and complaints')+
      T.ul(['The category sets the responsible unit and response time.','Replies can be exchanged more than once before closure.','A complaint is closed only with a reasoned decision and may be reopened within a set period.'])},
    {k:'Closing', title:'Frequently Asked Questions', body:
      T.qa([['Does the worker need to register?','No. All non-Omani workers are registered automatically, including those aged 60 or over.'],['Is the contribution deducted from the wage?','No. The 9% of the full basic wage is paid by the employer.'],['Can part of the balance be paid out?','No. There is no partial payout; a lump sum or instalments are ways of paying the full amount.'],['What if the employer makes no gratuity decision?','“Payment deferred until the end of the employment contract” is recorded automatically, and the worker is notified.'],['What if the employer pays contributions late?','Your balance, return and payout are not affected; the Fund collects the arrears from the employer.']])}
  ]
};
I18N.en.optional = {
  label:'Optional Saver', title:'Optional Saver Guide',
  sub:'Optional savings: registration, deposits, contribution surplus, paying obligations, payout and exit.',
  aud:'the individual saver (Omani or eligible non-Omani) in optional savings',
  pages:()=>[
    {k:'Introduction', title:'Overview of Optional Savings', body:
      T.p('Optional savings is a voluntary scheme for persons aged 15 or over from the following categories; the Board of Directors may add others:')+
      T.ul(['Omanis insured under the social insurance branches.','Omanis not insured under the social insurance branches.','Non-Omani workers, for savings above the mandatory level.','Employers who wish to deposit for their employees.'])+
      T.kp([['15+','years on the registration date'],['100','OMR minimum per deposit'],['36,000','OMR annual limit per deposit source'],['≥ 2%','minimum annual return']])+
      T.h('Unified personal account')+
      T.p('Each saver has one multi-source account in Omani rials, combining optional deposits, returns, transferred contribution surplus and other direct deposits, with each source shown separately.')+
      T.nt('info','Making deposits','A deposit is a direct transaction with no request; it is paid once in full through the e-payment gateway or an approved Fund payment method.')},
    {k:'Chapter 1', title:'Registering for Optional Savings', body:
      fig('o-reg','Choosing the registration category')+
      T.st(['The saver signs in and verifies identity through Thiqa.','The system checks that the saver is 15 or over and meets the category conditions.','If the Fund does not hold the saver’s data, it is retrieved from Civil Status using the civil number and card expiry date.','The account is created and an <b>initial deposit invoice</b> of at least OMR 100 is issued.','Registration is complete once the invoice is paid.'])},
    {k:'Chapter 2', title:'Optional Deposits', body:
      fig('o-dep','Creating an individual optional savings invoice')+
      T.tb(['Rule','Detail'],[['Minimum','OMR 100 per deposit.'],['Payment','In one payment of the full amount, through the e-payment gateway or an approved Fund payment method.'],['Cancellation','Only for an unpaid invoice with no payment attempt in progress.'],['Annual limit','OMR 36,000 a year for each deposit source; what the employer deposits for you has its own limit, separate from yours.']])+
      T.ch([['Invoice created'],['Awaiting payment','p'],['Paid','s'],['Allocated','s'],['Cancelled','d']])},
    {k:'Chapter 3', title:'Contribution Surplus and Direct Deposits', body:
      T.p('If an Omani worker’s contributions exceed the set limit for the old-age, disability and death branch, as with several employment contracts, the surplus is transferred monthly to the worker’s savings account and shown as a separate source.')+
      T.tl([['January – February','A payout of the <b>previous year’s</b> surplus only may be requested, in one request, with no return on it.'],['After February','The surplus stays in its own pot and is paid with the full balance, with its return, when a payout condition is met.']])+
      T.nt('info','Request limits','The surplus is paid within the amount available to you for the previous year, and only one request is accepted each year.')+
      T.h('Other direct deposits')+
      T.ul(['Net contributions on loss, withdrawal or revocation of nationality.','The worker’s share of a supplementary programme when it is cancelled.'])},
    {k:'Chapter 4', title:'Paying Obligations from Savings', body:
      fig('o-obl','Paying financial obligations')+
      T.st(['The system lists outstanding obligations with due date, amount and status.','The saver selects one or more; confirmation is blocked if the total exceeds the available balance.','The amount is deducted from the optional balance first, then from the mandatory balance, if any.'])+
      T.nt('rule','When you pay yourself','Payment is immediate, and an obligation is paid only in full; if the balances are not enough, it remains unpaid.')},
    {k:'Chapter 4', title:'Deduction of Overdue Obligations', body:
      T.p('If you are late in paying obligations owed to the Fund for some time, the amount may be deducted from your balance; part of the obligation may then be deducted, up to the available balance, and you are notified of every deduction.')+
      fig('o-tx','Transaction history')+
      T.nt('info','Deduction statement','“An amount of (amount) was deducted from your balance on (date) for (obligation)”, with the balance before and after and the transaction number.')},
    {k:'Chapter 5', title:'Conditions for Paying Out Savings', body:
      T.p('Savings are paid out only when a condition set by law is met, and the full entitled balance is then paid.')+
      T.tb(['Condition','Applies to'],[['End of employment and leaving Oman, or staying more than 3 months without another employment contract.','Non-Omanis'],['End of service of an Omani saver with a pension (except a partial permanent occupational disability pension), or a loss-of-pension grant.','Omanis'],['Contributions or monthly deposits for at least 180 months.','All'],['Death of the saver; paid to the legal heirs.','All'],['Permanent disability.','All']])+
      T.ul(['Only the conditions that apply are shown, with the reason for any ineligibility.','A lump sum or instalments are ways of paying the full amount; the return continues on the remaining balance.','Paying obligations is a separate route, not a payout.'])},
    {k:'Chapter 5', title:'Submitting a Payout Request', body:
      fig('w-disb','Savings payout request')+
      T.st(['The saver chooses the payout reason from those that apply.','The saver chooses a lump sum or equal instalments.','The saver chooses the bank account from active accounts retrieved from <b>Mala’a</b>.','The saver tracks the request until payment.'])+
      T.nt('warn','No bank account is entered manually','If there is no active account, one must first be opened at a bank so that it appears in the system.')},
    {k:'Chapter 6', title:'Leaving Optional Savings', body:
      fig('o-exit','Leaving optional savings')+
      T.st(['The system shows the current balance (total deposits + distributed returns).','The saver acknowledges that leaving stops new optional deposits.','The exit, its date and reference are saved in the transaction history.'])+
      T.nt('info','After leaving','No bank transfer is made from the exit screen; a reminder is created to submit a payout request. The saver may re-join later under the rules.')},
    {k:'Chapter 7', title:'Appointing an Agent', body:
      T.p('The saver may appoint another person as an agent to act on the account within the permissions and period the saver sets.')+
      fig('o-del','Managing agents')+
      T.st(['The principal enters the agent’s civil number and confirms the name.','The principal chooses the permissions (view, deposit, pay obligations, request payout) and the period.','The principal attaches the notarised power of attorney; it takes effect once the agent accepts.'])+
      T.nt('tip','Cancellation','The principal can cancel the delegation at any time, immediately.')},
    {k:'Chapter 8', title:'Payout of a Deceased Saver’s Savings to the Heirs', body:
      T.p('When a saver dies, the savings pass to the legal heirs and are paid only under a legal inheritance deed. One of the heirs, or anyone with system access, can submit the request <b>on behalf of another person</b> with the following details:')+
      T.tb(['Item','Requirement'],[['Civil number of the deceased and card expiry date','Mandatory'],['Legal inheritance deed','Mandatory'],['Death certificate','Optional'],['Relationship to the deceased','Mandatory'],['Heirs table (name, civil number, birth date, relationship, share)','Mandatory']])+
      T.nt('rule','Governing rule','The savings are transferred to the competent court, which distributes them to the heirs.')},
    {k:'Closing', title:'Frequently Asked Questions', body:
      T.qa([['Can the employer deposit for the saver?','Yes, with its own annual limit for each worker, separate from the saver’s.'],['Can part of the balance be paid out?','No. The exception is the previous year’s contribution surplus in January and February.'],['When is the return rate announced?','Before the end of the first quarter of the following year (before 31 March).'],['Does a December deposit earn a return for that year?','No. Every deposit takes effect from the following month.'],['Are there fees on deposits?','The Fund’s payment channels charge no fees on deposits in the first release.']])}
  ]
};

/* ============================== اردو ============================== */
I18N.ur.worker = {
  label:'غیر عمانی کارکن', title:'غیر عمانی کارکن کے لیے رہنما',
  sub:'لازمی بچت: ذاتی کھاتہ، رجسٹرڈ اجرت پر اعتراض، سابقہ خدمت کے اختتامی معاوضے کا تصفیہ، اور بچت کی ادائیگی۔',
  aud:'لازمی بچت میں رجسٹرڈ غیر عمانی کارکن',
  pages:()=>[
    {k:'تعارف', title:'لازمی بچت کا جائزہ', body:
      T.p('تمام غیر عمانی کارکن وزارتِ محنت سے موصول ہونے والے ملازمت کے معاہدوں کی بنیاد پر لازمی بچت میں خود بخود رجسٹر ہو جاتے ہیں۔ یہ نظام سماجی تحفظ کے قانون کی دفعہ (137) کے تحت اختتامِ خدمت معاوضے کا باضابطہ متبادل ہے۔')+
      T.kp([['9%','پوری بنیادی اجرت کا ماہانہ، بغیر کسی حد کے، آجر ادا کرتا ہے'],['≥ 2%','سرمایہ کاری کا کم از کم سالانہ منافع'],['ر.ع','تمام رقوم عمانی ریال میں']])+
      T.h('کھاتے کے اجزاء')+
      T.ul(['<b>متحدہ ذاتی کھاتہ:</b> ہر بچت کنندہ کا ایک کثیر ذرائع والا کھاتہ۔','<b>لازمی اشتراکات:</b> آجر کے ماہانہ بل میں 9% کی الگ مد۔','<b>ابتدائی بیلنس:</b> سابقہ خدمت کا معاوضہ، اگر آجر اسے نظام میں جمع کرائے۔','<b>آجر کی اختیاری جمع رقوم:</b> وہ رقوم جو آجر اپنی مرضی سے کارکن کے لیے جمع کرائے؛ کھاتے میں شامل ہونے کے بعد یہ کارکن کی ملکیت ہیں۔','<b>سرمایہ کاری کا منافع:</b> ماہانہ شمار ہوتا ہے اور الگ ذریعے کے طور پر دکھایا جاتا ہے۔'])+
      T.nt('info','بغیر تنخواہ چھٹی','اس دوران بھی اشتراک جاری رہتا ہے اور اس کی قیمت آجر برداشت کرتا ہے۔')},
    {k:'باب 1', title:'نظام میں داخلہ', body:
      T.p('کارکن قومی ڈیجیٹل شناختی پورٹل <b>ثقہ</b> کے ذریعے اپنی شناخت کی تصدیق کرتا ہے، اور نظام اس کا کردار، اختیارات اور ڈیش بورڈ متعین کرتا ہے۔')+
      fig('w-dash','بچت کنندہ کا ڈیش بورڈ')+
      T.st(['کارکن ثقہ کے ذریعے پورٹل میں داخل ہوتا ہے۔','نظام کردار کے مطابق ڈیش بورڈ دکھاتا ہے: بیلنس، تازہ لین دین اور اطلاعات۔','کارکن ظاہر ہونے والی تنبیہات دیکھتا ہے، جیسے غیر تصدیق شدہ ای میل یا آجر کا ایسا فیصلہ جس پر جواب درکار ہے۔'])},
    {k:'باب 1', title:'رابطے کی تفصیلات اور ان کی تصدیق', body:
      T.p('ای میل اور فون نمبر ریکارڈ بنتے وقت ملازمت کے معاہدے سے لیے جاتے ہیں، اور کارکن پر لازم ہے کہ پورٹل میں ان کا جائزہ لے، انہیں تازہ کرے اور ان کی تصدیق کرے۔')+
      T.ul(['ہر ایک کی ابتدائی حالت <b>غیر تصدیق شدہ</b> ہوتی ہے، اور عدم موجودگی یا اسی حالت میں رہنے پر تنبیہ ظاہر ہوتی ہے۔','ہر ترمیم متعلقہ خانے کو دوبارہ تصدیق تک غیر تصدیق شدہ کر دیتی ہے۔','تصدیق کے بعد معاہدے کی بعد کی تازہ کاریاں تصدیق شدہ قیمت کو تبدیل نہیں کرتیں؛ کسی فرق پر کارکن کو آگاہ کیا جاتا ہے۔','ہر ترمیم کی اطلاع کارکن کو ملتی ہے، اور وہ ایسی ترمیم کی اطلاع دے سکتا ہے جو اس نے نہیں کی، جس پر کھاتہ فوراً منجمد ہو جاتا ہے۔'])+
      T.nt('warn','عمان چھوڑنے سے پہلے','بیرونِ عمان سے محدود داخلے کے لیے ای میل اور فون نمبر کا تصدیق شدہ ہونا لازمی ہے۔')+
      T.nt('tip','سول اسٹیٹس میں فون نمبر','اپنا فون نمبر محکمۂ سول اسٹیٹس میں تازہ کریں تاکہ اطلاعات اور تصدیقی کوڈ آپ تک پہنچیں۔')},
    {k:'باب 2', title:'متحدہ ذاتی کھاتہ', body:
      T.p('کھاتے کی اسکرین کل بیلنس، اس کے ذرائع، رجسٹریشن کی تاریخ اور تازہ لین دین ایک ہی منظر میں دکھاتی ہے۔')+
      fig('w-account','کھاتے کی تفصیلات اور بیلنس کے ذرائع')+
      T.nt('info','منافع کا حساب','ہر مہینے کا منافع اس مہینے کے ابتدائی بیلنس پر شمار ہوتا ہے، اور ہر لین دین کا اثر اگلے مہینے سے شروع ہوتا ہے۔ سال کی شرح منظور ہونے تک 2% کم از کم شرح استعمال ہوتی ہے۔')+
      T.nt('rule','رازداری','آجر کارکن کا سرمایہ کاری منافع یا اس کی ذاتی جمع رقوم نہیں دیکھ سکتا۔')},
    {k:'باب 3', title:'آغاز سے پہلے معاہدے کی تفصیلات کا جائزہ', body:
      T.p('آغاز سے پہلے کارکن کو وزارتِ محنت سے موصول معاہدے کی تفصیلات دکھائی جاتی ہیں، جن میں سب سے اہم <b>بنیادی اجرت اور اس کی وصولی کی تاریخ</b> ہے۔')+
      fig('w-pl','معاہدۂ ملازمت کی تفصیلات کی اسکرین')+
      T.st(['کارکن بنیادی اجرت اور اس کی تاریخ کی درستگی کی تصدیق کرتا ہے؛ تصدیق محفوظ ہوتی ہے اور آجر کو مطلع کیا جاتا ہے۔','یا آجر سے ان کے جائزے کی درخواست کرتا ہے، درست اجرت اور تاریخ معاون دستاویز کے ساتھ درج کر کے۔','کارکن جواب کی پیروی «آجر سے میری درخواستیں» اسکرین سے کرتا ہے۔'])+
      T.nt('tip','مدت','جائزہ اور تصحیح 01/07/2027 تک دستیاب ہے۔')},
    {k:'باب 4', title:'رجسٹرڈ اجرت پر اعتراض', body:
      T.p('کارکن کو صندوق میں رجسٹرڈ بنیادی اجرت اور اس میں ہر تبدیلی کی اطلاع دی جاتی ہے، اور وہ رجسٹریشن یا تبدیلی کی تاریخ سے <b>90 دن</b> کے اندر اعتراض کر سکتا ہے۔')+
      fig('w-obj','رجسٹرڈ بنیادی اجرت اور اس پر اعتراض')+
      T.st(['کارکن <b>درست بنیادی اجرت</b> اور <b>اس کی وصولی کی تاریخ</b> درج کرتا ہے۔','معاون دستاویزات منسلک کرتا ہے، جیسے معاہدۂ ملازمت یا تنخواہ کی پرچی۔','اعتراض جمع کراتا ہے، اور آجر کو فوراً اطلاع دی جاتی ہے۔'])},
    {k:'باب 4', title:'اعتراض کا طریقہ اور مقررہ مدتیں', body:
      T.tl([['30 دن','آجر معاون دستاویز کے ساتھ قبول، مسترد، یا بنیادی اجرت اور/یا تاریخ میں ترمیم کرتا ہے۔ جواب نہ دینے پر اعتراض میں درج اجرت <b>خود بخود منظور</b> ہو جاتی ہے۔'],['7 دن','کارکن آجر کی ترمیم کی تصدیق کرتا ہے یا اسے <b>آخری بار</b> بدلتا ہے۔ جواب نہ دینے پر آجر کی ترمیم منظور ہوتی ہے۔'],['7 دن','آجر حتمی رقم پر جواب دیتا ہے: قبول یا عدم جواب پر منظور؛ مسترد ہونے پر کارکن کو لیبر شکایت کی طرف رہنمائی دی جاتی ہے۔']])+
      T.h('مسترد ہونے کی صورت میں')+
      T.p('کارکن کو وزارتِ محنت میں <b>معاہدۂ ملازمت کی شکایات</b> کے زمرے اور <b>معاہدے میں رجسٹرڈ بنیادی اجرت کی غلطی</b> کی قسم کے تحت لیبر شکایت درج کرنے کی رہنمائی دی جاتی ہے۔ بعد میں نتیجہ یا عدالتی فیصلہ درج کر کے درخواست جائزے کے لیے صندوق کو بھیجی جا سکتی ہے۔')+
      T.h('درخواست کی حالتیں')+
      T.ch([['جمع شدہ'],['جواب کا منتظر','p'],['آجر نے قبول کیا','s'],['خود بخود منظور','s'],['آجر نے اجرت یا تاریخ میں ترمیم کی','p'],['آجر نے مسترد کیا','d'],['شکایت کے نتیجے کا منتظر','p'],['بند']])},
    {k:'باب 5', title:'سابقہ خدمت کا اختتامی معاوضہ', body:
      T.p('<b>جولائی 2027</b> کے دوران آجر نظام کے آغاز سے پہلے کی خدمت کے اختتامی معاوضے کے بارے میں اپنا فیصلہ درج کرتا ہے، اور کارکن کو فیصلے اور معاون دستاویز کی اطلاع دی جاتی ہے۔')+
      fig('w-eos','اختتامِ خدمت تصفیے کی اطلاع')},
    {k:'باب 5', title:'تصفیے کے اختیارات اور کارکن کا جواب', body:
      T.p('آجر کا فیصلہ درج ذیل تین اقدامات میں سے ایک ہوتا ہے:')+
      T.cd([['بینک کھاتے میں منتقلی','رقم براہِ راست کارکن کے بینک کھاتے میں منتقل ہوئی، اس لیے نظامِ بچت میں ظاہر نہیں ہوتی۔'],['نظامِ بچت میں جمع','آجر رقم صندوق کو ادا کرتا ہے، اور یہ کارکن کے کھاتے میں <b>ابتدائی بیلنس</b> کے طور پر ظاہر ہوتی ہے اور جمع ہونے کے اگلے مہینے سے منافع کماتی ہے۔'],['ادائیگی کا التوا','معاہدۂ ملازمت ختم ہونے تک؛ فیصلہ نہ ہونے پر خود بخود لاگو ہوتا ہے۔',1]])+
      T.nt('rule','صرف دستاویزی ریکارڈ کے لیے','کارکن فیصلے کی تصدیق کرتا ہے یا اسے غلط قرار دیتا ہے، اور سالانہ تصفیے کے اقرار پر الگ جواب دیتا ہے۔ جواب کا کوئی نتیجہ مرتب نہیں ہوتا۔')},
    {k:'باب 6', title:'بین الاقوامی منتقلی کی تفصیلات', body:
      T.p('ادائیگی بنیادی طور پر مقامی بینک کھاتے میں ہوتی ہے؛ بیرونِ ملک منتقلی استثنائی صورتوں میں دستیاب ہے۔')+
      fig('w-intl','بین الاقوامی منتقلی کی تفصیلات')+
      T.tb(['گروپ','تفصیلات'],[['مستفید','پاسپورٹ کے مطابق لاطینی حروف میں نام، پاسپورٹ نمبر، قومیت، پتہ، فون، ای میل۔'],['بینک اور کھاتہ','ملک، بینک، SWIFT، ضرورت ہو تو روٹنگ کوڈ، کھاتہ نمبر یا IBAN، کرنسی۔']])+
      T.nt('rule','کھاتہ کارکن کے نام','کسی دوسرے شخص کے کھاتے میں منتقلی نہیں ہوتی۔')},
    {k:'باب 7', title:'بچت کی ادائیگی کے استحقاق کی صورتیں', body:
      T.p('درج ذیل شرائط میں سے کوئی ایک پوری ہونے پر کارکن ادائیگی کا حق دار ہوتا ہے، اور پورا واجب بیلنس ادا کیا جاتا ہے:')+
      T.tb(['شرط','وضاحت'],[['ملازمت کا خاتمہ','وزارتِ محنت میں معاہدے کی حالت <b>منسوخ</b> ہو، اور کارکن عمان چھوڑ دے، یا کسی دوسرے معاہدے کے بغیر 3 ماہ سے زیادہ وہاں رہے۔'],['اشتراک کی مدت','کم از کم 180 ماہ کے اشتراکات کی ادائیگی۔'],['مستقل معذوری','کارکن کی مستقل معذوری ثابت ہونا۔'],['وفات','بچت شرعی ورثاء کو ادا کی جاتی ہے۔']])+
      T.nt('rule','آجر کی تاخیر','آجر کے ادا نہ کیے گئے اشتراکات آپ کی ادائیگی سے کبھی نہیں کاٹے جاتے؛ آپ کو پورا حق ملتا ہے، اور صندوق بقایا آجر سے وصول کرتا ہے۔')+
      T.nt('info','حق کی میعاد','استحقاق کی تاریخ سے پانچ سال گزرنے پر دعوے کا حق ساقط ہو جاتا ہے۔')},
    {k:'باب 7', title:'بچت کی ادائیگی کی درخواست', body:
      T.p('ملازمت کا تعلق ختم ہونے پر (وزارتِ محنت میں حالت <b>منسوخ</b>) کارکن دو میں سے کسی ایک راستے سے ادائیگی کی درخواست دیتا ہے:')+
      fig('w-disb','بچت کی ادائیگی کی درخواست کی اسکرین')+
      T.cd([['پہلا راستہ: عمان چھوڑنا','درخواست روانگی سے پہلے جمع ہو کر <b>مسودہ</b> کے طور پر محفوظ ہوتی ہے اور تبدیل نہیں ہو سکتی؛ معاہدہ منسوخ ہوتے ہی خود بخود شروع ہوتی ہے۔'],['دوسرا راستہ: عمان میں رہنا','دوسرے ویزے پر، منسوخی کے 3 ماہ سے زیادہ بعد، اور کسی دوسرے معاہدے کے بغیر۔']])},
    {k:'باب 7', title:'ادائیگی کی کارروائی اور حالتیں', body:
      T.fl([['fa-file-signature','درخواست'],['fa-building','آجر کا بیان'],['fa-scale-balanced','تصفیہ'],['fa-user-check','منظوری'],['fa-money-bill-transfer','منتقلی']])+
      T.ul(['درخواست پہلے آجر کو بھیجی جاتی ہے، جو 10 کاروباری دنوں میں کارکن کے ذمے واجبات بتاتا ہے۔','ادائیگی سے پہلے حقوق اور واجبات کا تصفیہ <b>لازمی</b> ہے۔','ادائیگی کی رقم نظام خود شمار کرتا ہے؛ کارکن اسے درج یا تبدیل نہیں کر سکتا۔'])+
      T.nt('warn','شرحِ تبادلہ کا اقرار','درخواست صرف اس اقرار کے بعد قبول ہوتی ہے کہ شرحِ تبادلہ اور فیس اصل منتقلی کے وقت طے ہوں گی۔ منتقلی کی فیس اور شرح کے فرق بچت کنندہ برداشت کرتا ہے۔')},
    {k:'باب 7', title:'ادائیگی کی درخواست کی حالتیں', body:
      T.p('کارکن ادائیگی کی اسکرین سے اپنی درخواست کی پیروی کرتا ہے۔ ہر حالت کا مطلب:')+
      T.tb(['حالت','مطلب'],[['مسودہ','روانگی سے پہلے جمع کی گئی؛ معاہدہ منسوخ ہوتے ہی خود بخود شروع ہوتی ہے۔'],['کارروائی کا منتظر','درخواست جائزے کے لیے صندوق کے پاس ہے۔'],['آجر کے بیان کا منتظر','آجر کے پاس آپ کے ذمے رقوم بتانے کے لیے 10 کاروباری دن ہیں۔'],['منظور','ادائیگی کی رقم منظور ہو گئی۔'],['منتقلی جاری','رقم آپ کے بینک کھاتے میں منتقل ہو رہی ہے۔'],['منتقلی واپس','بینک نے منتقلی واپس کر دی؛ تفصیلات درست کرنا ضروری ہے۔'],['تصحیح کا منتظر','آپ کو منتقلی کی تفصیلات درست اور تصدیق کرنی ہیں۔'],['ادا شدہ','رقم آپ کے کھاتے میں پہنچ گئی۔']])+
      T.nt('info','واپس شدہ منتقلی','تفصیلات کی تصحیح و تصدیق کے بعد بغیر حد کے دوبارہ کوشش ہوتی ہے، اور ہر تین ماہ یاد دہانی بھیجی جاتی ہے۔')},
    {k:'باب 8', title:'عمان سے باہر سے داخلہ', body:
      T.p('روانگی کے بعد ڈیجیٹل شناخت دستیاب نہ ہو تو کارکن <b>محدود داخلے کا راستہ</b> استعمال کر سکتا ہے، جو رہائشی کارڈ کی میعاد پر منحصر نہیں۔')+
      fig('w-ext','بیرونِ عمان سے محدود داخلہ')+
      T.st(['کارکن سول (رہائشی) نمبر، فون نمبر اور ای میل درج کرتا ہے۔','رجسٹرڈ ای میل پر ایک بار استعمال ہونے والا پاس ورڈ بھیجا جاتا ہے، جو <b>5 منٹ</b> کے لیے کارآمد ہے۔','سیشن میں بیلنس دیکھنا، منتقلی کی تفصیلات تازہ کرنا، ادائیگی کی درخواست جمع کرنا اور اس کی پیروی، اور دستاویزات اپ لوڈ کرنا شامل ہے۔'])},
    {k:'باب 9', title:'کسی شخص کو وکیل مقرر کرنا', body:
      T.p('کارکن کسی شخص کو وکیل مقرر کر سکتا ہے جو مقرر کردہ اجازتوں اور مدت کے اندر کھاتے میں کارروائی کرے؛ یہ خاص طور پر عمان چھوڑنے کے بعد مفید ہے۔')+
      fig('o-del','وکلاء کا انتظام')+
      T.st(['کارکن وکیل کا سول نمبر درج کر کے نام کی تصدیق کرتا ہے۔','اجازتیں (دیکھنا، واجبات کی ادائیگی، ادائیگی کی درخواست) اور مدت منتخب کرتا ہے۔','مصدقہ مختار نامہ منسلک کرتا ہے؛ وکیل کے قبول کرنے پر توکیل نافذ ہو جاتی ہے۔'])+
      T.nt('info','عمان سے باہر سے','اگر ڈیجیٹل داخلہ ممکن نہ ہو تو عمانی سفارت خانے یا قونصل خانے سے مصدقہ مختار نامے کے ذریعے توکیل صندوق میں درج کی جاتی ہے۔')},
    {k:'باب 10', title:'درخواستیں اور شکایات', body:
      T.p('بچت کنندہ نظام کے اندر ایک قدم میں شکایت یا استفسار جمع کراتا ہے: موضوع منتخب کرنا، شکایت لکھنا، اور ضرورت ہو تو دستاویز منسلک کرنا۔ ہر شکایت کو پیروی نمبر ملتا ہے۔')+
      fig('w-crm','درخواستیں اور شکایات')+
      T.ul(['زمرہ ذمہ دار شعبہ اور جواب کی مدت طے کرتا ہے۔','بند ہونے سے پہلے ایک سے زیادہ بار جوابات کا تبادلہ ہو سکتا ہے۔','شکایت صرف مدلل فیصلے سے بند ہوتی ہے اور مقررہ مدت میں دوبارہ کھولی جا سکتی ہے۔'])},
    {k:'اختتام', title:'اکثر پوچھے جانے والے سوالات', body:
      T.qa([['کیا کارکن کو رجسٹریشن کرانی ہوگی؟','نہیں۔ تمام غیر عمانی کارکن خود بخود رجسٹر ہوتے ہیں، بشمول 60 سال یا زائد عمر والے۔'],['کیا اشتراک اجرت سے کاٹا جاتا ہے؟','نہیں۔ پوری بنیادی اجرت کا 9% آجر ادا کرتا ہے۔'],['کیا بیلنس کا کچھ حصہ نکالا جا سکتا ہے؟','نہیں۔ جزوی ادائیگی نہیں ہوتی؛ یکمشت یا اقساط پوری رقم کی ادائیگی کے طریقے ہیں۔'],['اگر آجر معاوضے کا فیصلہ نہ کرے؟','«معاہدۂ ملازمت ختم ہونے تک ادائیگی کا التوا» خود بخود درج ہوتا ہے اور کارکن کو اطلاع دی جاتی ہے۔'],['اگر آجر اشتراکات دیر سے ادا کرے تو کیا ہوگا؟','آپ کا بیلنس، منافع اور ادائیگی متاثر نہیں ہوتے؛ صندوق بقایا آجر سے وصول کرتا ہے۔']])}
  ]
};
I18N.ur.optional = {
  label:'اختیاری بچت کنندہ', title:'اختیاری بچت کنندہ کے لیے رہنما',
  sub:'اختیاری بچت: رجسٹریشن، جمع رقوم، اشتراکات کا زائد حصہ، واجبات کی ادائیگی، بچت کی ادائیگی اور اخراج۔',
  aud:'اختیاری بچت میں انفرادی بچت کنندہ (عمانی یا اہل غیر عمانی)',
  pages:()=>[
    {k:'تعارف', title:'اختیاری بچت کا جائزہ', body:
      T.p('اختیاری بچت 15 سال یا زائد عمر کے درج ذیل زمروں کے لیے ایک رضاکارانہ نظام ہے؛ بورڈ آف ڈائریکٹرز دیگر زمرے شامل کر سکتا ہے:')+
      T.ul(['سماجی بیمہ کی شاخوں میں بیمہ شدہ عمانی۔','سماجی بیمہ کی شاخوں میں غیر بیمہ شدہ عمانی۔','غیر عمانی کارکن، لازمی سطح سے زائد بچت کے لیے۔','آجر جو اپنے ملازمین کے لیے رقم جمع کرانا چاہیں۔'])+
      T.kp([['15+','سال رجسٹریشن کی تاریخ پر'],['100','ر.ع ہر جمع کی کم از کم رقم'],['36,000','ر.ع ہر ذریعۂ جمع کی سالانہ حد'],['≥ 2%','کم از کم سالانہ منافع']])+
      T.h('متحدہ ذاتی کھاتہ')+
      T.p('ہر بچت کنندہ کا عمانی ریال میں ایک کثیر ذرائع والا کھاتہ ہوتا ہے، جس میں اختیاری جمع رقوم، منافع، منتقل شدہ زائد اشتراکات اور دیگر براہِ راست جمع رقوم الگ الگ دکھائی جاتی ہیں۔')+
      T.nt('info','جمع کرانا','جمع ایک براہِ راست لین دین ہے جس کے لیے درخواست نہیں؛ رقم ایک ہی بار مکمل طور پر الیکٹرانک ادائیگی گیٹ وے یا صندوق کے منظور شدہ طریقے سے ادا ہوتی ہے۔')},
    {k:'باب 1', title:'اختیاری بچت میں رجسٹریشن', body:
      fig('o-reg','رجسٹریشن کے زمرے کا انتخاب')+
      T.st(['بچت کنندہ ثقہ کے ذریعے داخل ہو کر شناخت کی تصدیق کرتا ہے۔','نظام جانچتا ہے کہ عمر 15 سال یا زائد ہے اور زمرے کی شرائط پوری ہیں۔','صندوق کے پاس ڈیٹا نہ ہو تو سول نمبر اور کارڈ کی میعاد سے سول اسٹیٹس سے حاصل کیا جاتا ہے۔','کھاتہ بنتا ہے اور کم از کم 100 ر.ع کا <b>ابتدائی جمع بل</b> جاری ہوتا ہے۔','بل ادا ہونے پر رجسٹریشن مکمل ہوتی ہے۔'])},
    {k:'باب 2', title:'اختیاری جمع رقوم', body:
      fig('o-dep','انفرادی اختیاری بچت کا بل بنانا')+
      T.tb(['قاعدہ','تفصیل'],[['کم از کم','ہر جمع کے لیے 100 ر.ع۔'],['ادائیگی','پوری رقم ایک ہی بار، الیکٹرانک ادائیگی گیٹ وے یا صندوق کے منظور شدہ طریقۂ ادائیگی سے۔'],['منسوخی','صرف غیر ادا شدہ بل جس پر کوئی ادائیگی جاری نہ ہو۔'],['سالانہ حد','ہر ذریعۂ جمع کے لیے سالانہ 36,000 ر.ع؛ آجر آپ کے لیے جو جمع کرائے اس کی حد آپ کی حد سے الگ ہے۔']])+
      T.ch([['بل بنایا گیا'],['ادائیگی کا منتظر','p'],['ادا شدہ','s'],['مختص','s'],['منسوخ','d']])},
    {k:'باب 3', title:'زائد اشتراکات اور براہِ راست جمع رقوم', body:
      T.p('اگر کسی عمانی کارکن کے اشتراکات بڑھاپے، معذوری اور وفات کی شاخ کی مقررہ حد سے زیادہ ہوں، جیسے متعدد معاہدوں کی صورت میں، تو زائد رقم ماہانہ اس کے بچت کھاتے میں منتقل ہوتی ہے اور الگ ذریعے کے طور پر ظاہر ہوتی ہے۔')+
      T.tl([['جنوری – فروری','صرف <b>گزشتہ سال</b> کے زائد اشتراکات کی ادائیگی ایک درخواست میں، بغیر منافع کے، طلب کی جا سکتی ہے۔'],['فروری کے بعد','زائد رقم اپنے الگ حصے میں رہتی ہے اور شرطِ ادائیگی پوری ہونے پر پورے بیلنس کے ساتھ منافع سمیت ادا ہوتی ہے۔']])+
      T.nt('info','درخواست کی حدود','زائد رقم گزشتہ سال کی دستیاب رقم کی حد میں ادا ہوتی ہے، اور ہر سال صرف ایک درخواست قبول ہوتی ہے۔')+
      T.h('دیگر براہِ راست جمع رقوم')+
      T.ul(['شہریت ختم، واپس یا ساقط ہونے پر اشتراکات کی خالص رقم۔','تکمیلی پروگرام منسوخ ہونے پر کارکن کا حصہ۔'])},
    {k:'باب 4', title:'بچت سے واجبات کی ادائیگی', body:
      fig('o-obl','مالی واجبات کی ادائیگی')+
      T.st(['نظام واجبات کو تاریخِ واجب الادا، رقم اور حالت کے ساتھ دکھاتا ہے۔','بچت کنندہ ایک یا زیادہ منتخب کرتا ہے؛ مجموعہ دستیاب بیلنس سے زیادہ ہو تو تصدیق روک دی جاتی ہے۔','رقم پہلے اختیاری بیلنس سے، پھر اگر ہو تو لازمی بیلنس سے کاٹی جاتی ہے۔'])+
      T.nt('rule','خود ادائیگی پر','ادائیگی فوری ہوتی ہے، اور واجب صرف مکمل ادا ہوتا ہے؛ بیلنس ناکافی ہو تو غیر ادا شدہ رہتا ہے۔')},
    {k:'باب 4', title:'واجب الادا بقایا جات کی کٹوتی', body:
      T.p('اگر آپ صندوق کے واجبات کی ادائیگی میں کچھ عرصہ تاخیر کریں تو یہ رقم آپ کے بیلنس سے کاٹی جا سکتی ہے؛ اس صورت میں دستیاب بیلنس کی حد تک واجب کا کچھ حصہ بھی کاٹا جا سکتا ہے، اور ہر کٹوتی کی اطلاع آپ کو دی جاتی ہے۔')+
      fig('o-tx','لین دین کا ریکارڈ')+
      T.nt('info','کٹوتی کا بیان','«آپ کے بیلنس سے (تاریخ) کو (واجب) کے عوض (رقم) کاٹی گئی»، کٹوتی سے پہلے اور بعد کے بیلنس اور لین دین نمبر کے ساتھ۔')},
    {k:'باب 5', title:'بچت کی ادائیگی کی شرائط', body:
      T.p('بچت صرف قانون میں متعین کسی شرط کے پورا ہونے پر ادا کی جاتی ہے، اور تب پورا حق دار بیلنس ادا ہوتا ہے۔')+
      T.tb(['شرط','کس پر لاگو'],[['ملازمت کا خاتمہ اور عمان چھوڑنا، یا کسی دوسرے معاہدے کے بغیر 3 ماہ سے زیادہ وہاں رہنا۔','غیر عمانی'],['عمانی بچت کنندہ کی خدمت کا اختتام اور پنشن کا حق (جزوی مستقل پیشہ ورانہ معذوری پنشن کے سوا)، یا پنشن سے محرومی کا معاوضہ۔','عمانی'],['کم از کم 180 ماہ تک اشتراکات یا ماہانہ جمع رقوم۔','سب'],['بچت کنندہ کی وفات؛ شرعی ورثاء کو ادائیگی۔','سب'],['مستقل معذوری۔','سب']])+
      T.ul(['صرف لاگو شرائط دکھائی جاتی ہیں، نااہلی کی وجہ کے ساتھ۔','یکمشت یا اقساط پوری رقم کی ادائیگی کے طریقے ہیں؛ باقی بیلنس پر منافع جاری رہتا ہے۔','واجبات کی ادائیگی الگ راستہ ہے، ادائیگیٔ بچت نہیں۔'])},
    {k:'باب 5', title:'ادائیگی کی درخواست جمع کرانا', body:
      fig('w-disb','بچت کی ادائیگی کی درخواست')+
      T.st(['بچت کنندہ لاگو وجوہات میں سے ادائیگی کی وجہ منتخب کرتا ہے۔','یکمشت یا مساوی اقساط کا انتخاب کرتا ہے۔','<b>ملاءہ</b> سے حاصل شدہ فعال کھاتوں میں سے بینک کھاتہ منتخب کرتا ہے۔','ادائیگی تک درخواست کی پیروی کرتا ہے۔'])+
      T.nt('warn','کوئی بینک کھاتہ دستی طور پر درج نہیں ہوتا','فعال کھاتہ نہ ہو تو پہلے بینک میں کھاتہ کھولنا ہوگا تاکہ وہ نظام میں ظاہر ہو۔')},
    {k:'باب 6', title:'اختیاری بچت سے اخراج', body:
      fig('o-exit','اختیاری بچت سے اخراج')+
      T.st(['نظام موجودہ بیلنس دکھاتا ہے (کل جمع رقوم + تقسیم شدہ منافع)۔','بچت کنندہ اقرار کرتا ہے کہ اخراج سے نئی اختیاری جمع رقوم رک جاتی ہیں۔','اخراج، اس کی تاریخ اور حوالہ لین دین کے ریکارڈ میں محفوظ ہوتے ہیں۔'])+
      T.nt('info','اخراج کے بعد','اخراج کی اسکرین سے کوئی بینک منتقلی نہیں ہوتی؛ ادائیگی کی درخواست جمع کرانے کی یاد دہانی بنتی ہے۔ ضوابط کے مطابق دوبارہ شامل ہونا ممکن ہے۔')},
    {k:'باب 7', title:'وکیل مقرر کرنا', body:
      T.p('بچت کنندہ کسی دوسرے شخص کو وکیل مقرر کر سکتا ہے جو مقررہ اختیارات اور مدت کے اندر کھاتے پر عمل کرے۔')+
      fig('o-del','وکلاء کا انتظام')+
      T.st(['مؤکل وکیل کا سول نمبر درج کر کے نام کی تصدیق کرتا ہے۔','اختیارات (دیکھنا، جمع کرانا، واجبات ادا کرنا، ادائیگی کی درخواست) اور مدت منتخب کرتا ہے۔','مصدقہ مختار نامہ منسلک کرتا ہے؛ وکیل کی منظوری پر یہ نافذ ہوتا ہے۔'])+
      T.nt('tip','منسوخی','مؤکل کسی بھی وقت فوراً وکالت منسوخ کر سکتا ہے۔')},
    {k:'باب 8', title:'متوفی بچت کنندہ کی بچت کی ورثاء کو ادائیگی', body:
      T.p('بچت کنندہ کی وفات پر بچت اس کے شرعی ورثاء کو منتقل ہوتی ہے اور صرف شرعی وراثت نامے کے تحت ادا ہوتی ہے۔ ورثاء میں سے کوئی، یا نظام تک رسائی رکھنے والا کوئی بھی شخص، درج ذیل معلومات کے ساتھ <b>دوسرے کی جانب سے</b> درخواست دے سکتا ہے:')+
      T.tb(['معلومات','لزوم'],[['متوفی کا سول نمبر اور کارڈ کی میعاد','لازمی'],['شرعی وراثت نامہ','لازمی'],['وفات کا سرٹیفکیٹ','اختیاری'],['متوفی سے رشتہ','لازمی'],['ورثاء کی فہرست (نام، سول نمبر، تاریخِ پیدائش، رشتہ، حصہ)','لازمی']])+
      T.nt('rule','بنیادی قاعدہ','بچت کی رقم متعلقہ عدالت کو منتقل کی جاتی ہے، جو اسے ورثاء میں تقسیم کرتی ہے۔')},
    {k:'اختتام', title:'اکثر پوچھے جانے والے سوالات', body:
      T.qa([['کیا آجر بچت کنندہ کے لیے رقم جمع کرا سکتا ہے؟','ہاں، ہر کارکن کے لیے اپنی الگ سالانہ حد کے ساتھ۔'],['کیا بیلنس کا کچھ حصہ نکالا جا سکتا ہے؟','نہیں۔ استثناء جنوری اور فروری میں گزشتہ سال کے زائد اشتراکات ہیں۔'],['منافع کی شرح کب اعلان ہوتی ہے؟','اگلے سال کی پہلی سہ ماہی ختم ہونے سے پہلے (31 مارچ سے پہلے)۔'],['کیا دسمبر کی جمع رقم پر اسی سال کا منافع ملتا ہے؟','نہیں۔ ہر جمع کا اثر اگلے مہینے سے شروع ہوتا ہے۔'],['کیا جمع پر فیس ہے؟','پہلے اجراء میں صندوق کے ادائیگی کے ذرائع جمع رقوم پر کوئی فیس نہیں لیتے۔']])}
  ]
};

/* ============================== മലയാളം ============================== */
I18N.ml.worker = {
  label:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'ഒമാനി അല്ലാത്ത തൊഴിലാളിക്കുള്ള ഗൈഡ്',
  sub:'നിർബന്ധിത സേവിങ്സ്: വ്യക്തിഗത അക്കൗണ്ട്, രജിസ്റ്റർ ചെയ്ത വേതനത്തിനെതിരായ പരാതി, മുൻ സേവന ഗ്രാറ്റുവിറ്റി, സേവിങ്സ് വിതരണം.',
  aud:'നിർബന്ധിത സേവിങ്സിൽ രജിസ്റ്റർ ചെയ്ത ഒമാനി അല്ലാത്ത തൊഴിലാളി',
  pages:()=>[
    {k:'ആമുഖം', title:'നിർബന്ധിത സേവിങ്സ്: ഒരു അവലോകനം', body:
      T.p('തൊഴിൽ മന്ത്രാലയത്തിൽ നിന്നുള്ള തൊഴിൽ കരാർ വിവരങ്ങളുടെ അടിസ്ഥാനത്തിൽ എല്ലാ ഒമാനി അല്ലാത്ത തൊഴിലാളികളും നിർബന്ധിത സേവിങ്സിൽ സ്വയമേവ രജിസ്റ്റർ ചെയ്യപ്പെടുന്നു. സാമൂഹിക സംരക്ഷണ നിയമത്തിലെ ആർട്ടിക്കിൾ (137) പ്രകാരം സേവനാവസാന ഗ്രാറ്റുവിറ്റിയുടെ ഔദ്യോഗിക പകരക്കാരനാണ് ഈ സംവിധാനം.')+
      T.kp([['9%','മുഴുവൻ അടിസ്ഥാന വേതനത്തിന്റെ, പരിധിയില്ലാതെ, പ്രതിമാസം തൊഴിലുടമ അടയ്ക്കുന്നു'],['≥ 2%','കുറഞ്ഞ വാർഷിക നിക്ഷേപ ലാഭം'],['OMR','എല്ലാ തുകകളും ഒമാനി റിയാലിൽ']])+
      T.h('അക്കൗണ്ടിന്റെ ഘടകങ്ങൾ')+
      T.ul(['<b>ഏകീകൃത വ്യക്തിഗത അക്കൗണ്ട്:</b> ഓരോ സേവറിനും ഒരു ബഹുസ്രോത അക്കൗണ്ട്.','<b>നിർബന്ധിത വിഹിതം:</b> തൊഴിലുടമയുടെ പ്രതിമാസ ഇൻവോയ്സിൽ 9% പ്രത്യേക ഇനം.','<b>പ്രാരംഭ ബാലൻസ്:</b> തൊഴിലുടമ നിക്ഷേപിച്ചാൽ മുൻ സേവന ഗ്രാറ്റുവിറ്റി.','<b>തൊഴിലുടമയുടെ ഐച്ഛിക നിക്ഷേപങ്ങൾ:</b> തൊഴിലുടമ സ്വമേധയാ തൊഴിലാളിക്കായി നിക്ഷേപിക്കുന്ന തുക; അക്കൗണ്ടിൽ ചേർത്ത ശേഷം അത് തൊഴിലാളിയുടേതാണ്.','<b>നിക്ഷേപ ലാഭം:</b> പ്രതിമാസം കണക്കാക്കി പ്രത്യേക സ്രോതസ്സായി കാണിക്കുന്നു.'])+
      T.nt('info','ശമ്പളമില്ലാത്ത അവധി','ഈ കാലയളവിലും വിഹിതം തുടരും; അതിന്റെ ചെലവ് തൊഴിലുടമ വഹിക്കും.')},
    {k:'അധ്യായം 1', title:'സിസ്റ്റത്തിൽ പ്രവേശിക്കൽ', body:
      T.p('ദേശീയ ഡിജിറ്റൽ ഐഡന്റിറ്റി പോർട്ടലായ <b>ഥിഖ</b> വഴി തൊഴിലാളി തിരിച്ചറിയൽ സ്ഥിരീകരിക്കുന്നു; സിസ്റ്റം റോൾ, അനുമതികൾ, ഡാഷ്‌ബോർഡ് എന്നിവ നിശ്ചയിക്കുന്നു.')+
      fig('w-dash','സേവറിന്റെ ഡാഷ്‌ബോർഡ്')+
      T.st(['തൊഴിലാളി ഥിഖ വഴി പോർട്ടലിൽ പ്രവേശിക്കുന്നു.','ബാലൻസ്, പുതിയ ഇടപാടുകൾ, അറിയിപ്പുകൾ എന്നിവയോടെ ഡാഷ്‌ബോർഡ് കാണിക്കുന്നു.','സ്ഥിരീകരിക്കാത്ത ഇമെയിൽ, മറുപടി കാത്തിരിക്കുന്ന തൊഴിലുടമ തീരുമാനം പോലുള്ള മുന്നറിയിപ്പുകൾ പരിശോധിക്കുന്നു.'])},
    {k:'അധ്യായം 1', title:'ബന്ധപ്പെടാനുള്ള വിവരങ്ങളും സ്ഥിരീകരണവും', body:
      T.p('റെക്കോർഡ് സൃഷ്ടിക്കുമ്പോൾ ഇമെയിലും ഫോൺ നമ്പറും തൊഴിൽ കരാറിൽ നിന്ന് എടുക്കുന്നു. തൊഴിലാളി പോർട്ടലിൽ അവ പരിശോധിച്ച്, പുതുക്കി, സ്ഥിരീകരിക്കണം.')+
      T.ul(['ഓരോന്നും ആദ്യം <b>സ്ഥിരീകരിക്കാത്തത്</b> ആയിരിക്കും; ഇല്ലെങ്കിലോ സ്ഥിരീകരിക്കാതിരുന്നാലോ മുന്നറിയിപ്പ് കാണിക്കും.','ഏത് മാറ്റവും ആ ഫീൽഡിനെ വീണ്ടും സ്ഥിരീകരിക്കും വരെ സ്ഥിരീകരിക്കാത്തതാക്കും.','സ്ഥിരീകരിച്ച ശേഷം കരാർ അപ്‌ഡേറ്റുകൾ അതിനെ മാറ്റില്ല; വ്യത്യാസമുണ്ടെങ്കിൽ അറിയിക്കും.','ഓരോ മാറ്റവും അറിയിക്കും; താൻ ചെയ്യാത്ത മാറ്റം റിപ്പോർട്ട് ചെയ്താൽ അക്കൗണ്ട് ഉടൻ മരവിപ്പിക്കും.'])+
      T.nt('warn','ഒമാൻ വിടുന്നതിന് മുമ്പ്','വിദേശത്ത് നിന്നുള്ള പരിമിത പ്രവേശനത്തിന് ഇമെയിലും ഫോണും സ്ഥിരീകരിച്ചിരിക്കണം.')+
      T.nt('tip','സിവിൽ സ്റ്റാറ്റസിലെ ഫോൺ നമ്പർ','അറിയിപ്പുകളും കോഡുകളും ലഭിക്കാൻ സിവിൽ സ്റ്റാറ്റസിൽ ഫോൺ നമ്പർ പുതുക്കുക.')},
    {k:'അധ്യായം 2', title:'ഏകീകൃത വ്യക്തിഗത അക്കൗണ്ട്', body:
      T.p('മൊത്തം ബാലൻസ്, സ്രോതസ്സുകൾ, രജിസ്ട്രേഷൻ തീയതി, പുതിയ ഇടപാടുകൾ എന്നിവ അക്കൗണ്ട് സ്ക്രീൻ ഒരേ കാഴ്ചയിൽ കാണിക്കുന്നു.')+
      fig('w-account','അക്കൗണ്ട് വിവരങ്ങളും ബാലൻസ് സ്രോതസ്സുകളും')+
      T.nt('info','ലാഭം കണക്കാക്കുന്ന വിധം','ഓരോ മാസത്തെയും ലാഭം ആ മാസത്തെ പ്രാരംഭ ബാലൻസിൽ കണക്കാക്കും; ഇടപാടിന്റെ ഫലം അടുത്ത മാസം മുതൽ. വാർഷിക നിരക്ക് അംഗീകരിക്കും വരെ 2% ഉപയോഗിക്കും.')+
      T.nt('rule','സ്വകാര്യത','തൊഴിലാളിയുടെ ലാഭവും സ്വന്തം നിക്ഷേപങ്ങളും തൊഴിലുടമയ്ക്ക് കാണാനാവില്ല.')},
    {k:'അധ്യായം 3', title:'ആരംഭത്തിന് മുമ്പ് കരാർ വിവരങ്ങൾ പരിശോധിക്കൽ', body:
      T.p('ആരംഭത്തിന് മുമ്പ് കരാർ വിവരങ്ങൾ കാണിക്കും; പ്രധാനം <b>അടിസ്ഥാന വേതനവും അതിന്റെ തീയതിയും</b>.')+
      fig('w-pl','തൊഴിൽ കരാർ വിവര സ്ക്രീൻ')+
      T.st(['വേതനവും തീയതിയും ശരിയെന്ന് സ്ഥിരീകരിക്കാം; അത് രേഖപ്പെടുത്തി തൊഴിലുടമയെ അറിയിക്കും.','അല്ലെങ്കിൽ ശരിയായ വേതനവും തീയതിയും രേഖയോടൊപ്പം നൽകി തൊഴിലുടമയോട് പുനഃപരിശോധന ആവശ്യപ്പെടാം.','«തൊഴിലുടമയ്ക്കുള്ള എന്റെ അപേക്ഷകൾ» സ്ക്രീനിൽ മറുപടി പിന്തുടരാം.'])+
      T.nt('tip','സമയപരിധി','01/07/2027 വരെ പരിശോധനയും തിരുത്തലും സാധ്യമാണ്.')},
    {k:'അധ്യായം 4', title:'രജിസ്റ്റർ ചെയ്ത വേതനത്തിനെതിരായ പരാതി', body:
      T.p('ഫണ്ടിൽ രജിസ്റ്റർ ചെയ്ത അടിസ്ഥാന വേതനവും അതിലെ മാറ്റങ്ങളും തൊഴിലാളിയെ അറിയിക്കും; രജിസ്ട്രേഷൻ/മാറ്റം മുതൽ <b>90 ദിവസത്തിനകം</b> പരാതി നൽകാം.')+
      fig('w-obj','രജിസ്റ്റർ ചെയ്ത വേതനവും പരാതിയും')+
      T.st(['<b>ശരിയായ അടിസ്ഥാന വേതനവും</b> <b>അത് ലഭിച്ചു തുടങ്ങിയ തീയതിയും</b> നൽകുക.','തൊഴിൽ കരാർ, ശമ്പള സ്ലിപ്പ് പോലുള്ള രേഖകൾ ചേർക്കുക.','പരാതി സമർപ്പിക്കുക; തൊഴിലുടമയെ ഉടൻ അറിയിക്കും.'])},
    {k:'അധ്യായം 4', title:'പരാതി നടപടിയും സമയപരിധികളും', body:
      T.tl([['30 ദിവസം','തൊഴിലുടമ രേഖയോടൊപ്പം അംഗീകരിക്കുകയോ നിരസിക്കുകയോ വേതനം/തീയതി ഭേദഗതി ചെയ്യുകയോ ചെയ്യും. മറുപടിയില്ലെങ്കിൽ പരാതിയിലെ വേതനം <b>സ്വയമേവ അംഗീകരിക്കും</b>.'],['7 ദിവസം','തൊഴിലാളി ഭേദഗതി സ്ഥിരീകരിക്കും, അല്ലെങ്കിൽ <b>ഒരിക്കൽ കൂടി മാത്രം</b> മാറ്റും. മറുപടിയില്ലെങ്കിൽ തൊഴിലുടമയുടെ ഭേദഗതി അംഗീകരിക്കും.'],['7 ദിവസം','അന്തിമ തുകയ്ക്ക് തൊഴിലുടമ മറുപടി നൽകും: അംഗീകരിച്ചാലോ മറുപടിയില്ലെങ്കിലോ അംഗീകരിക്കും; നിരസിച്ചാൽ തൊഴിൽ പരാതിയിലേക്ക്.']])+
      T.h('നിരസിച്ചാൽ')+
      T.p('<b>തൊഴിൽ കരാർ പരാതികൾ</b> വിഭാഗത്തിൽ, <b>കരാറിലെ അടിസ്ഥാന വേതനം തെറ്റ്</b> എന്ന ഇനത്തിൽ തൊഴിൽ മന്ത്രാലയത്തിൽ പരാതി നൽകാൻ മാർഗനിർദേശം ലഭിക്കും. ഫലമോ കോടതി വിധിയോ പിന്നീട് ചേർത്ത് പരിശോധനയ്ക്കായി ഫണ്ടിലേക്ക് അയക്കാം.')+
      T.h('അപേക്ഷയുടെ നിലകൾ')+
      T.ch([['സമർപ്പിച്ചു'],['മറുപടി കാത്തിരിക്കുന്നു','p'],['തൊഴിലുടമ അംഗീകരിച്ചു','s'],['സ്വയമേവ അംഗീകരിച്ചു','s'],['തൊഴിലുടമ ഭേദഗതി ചെയ്തു','p'],['തൊഴിലുടമ നിരസിച്ചു','d'],['പരാതി ഫലം കാത്തിരിക്കുന്നു','p'],['അടച്ചു']])},
    {k:'അധ്യായം 5', title:'മുൻ സേവന ഗ്രാറ്റുവിറ്റി', body:
      T.p('<b>2027 ജൂലൈയിൽ</b> സിസ്റ്റം ആരംഭിക്കുന്നതിന് മുമ്പുള്ള സേവനത്തിന്റെ ഗ്രാറ്റുവിറ്റി സംബന്ധിച്ച തീരുമാനം തൊഴിലുടമ രേഖപ്പെടുത്തും; തീരുമാനവും രേഖയും തൊഴിലാളിയെ അറിയിക്കും.')+
      fig('w-eos','സേവനാവസാന സെറ്റിൽമെന്റ് അറിയിപ്പ്')},
    {k:'അധ്യായം 5', title:'സെറ്റിൽമെന്റ് ഓപ്ഷനുകളും തൊഴിലാളിയുടെ മറുപടിയും', body:
      T.p('തൊഴിലുടമയുടെ തീരുമാനം താഴെ പറയുന്ന മൂന്നിൽ ഒന്നായിരിക്കും:')+
      T.cd([['ബാങ്ക് അക്കൗണ്ടിലേക്ക് മാറ്റം','തുക നേരിട്ട് തൊഴിലാളിയുടെ ബാങ്ക് അക്കൗണ്ടിലേക്ക് മാറ്റി; അതിനാൽ സേവിങ്സ് സിസ്റ്റത്തിൽ കാണില്ല.'],['സേവിങ്സ് സിസ്റ്റത്തിൽ നിക്ഷേപം','തൊഴിലുടമ തുക ഫണ്ടിൽ അടയ്ക്കും; അത് തൊഴിലാളിയുടെ അക്കൗണ്ടിൽ <b>പ്രാരംഭ ബാലൻസ്</b> ആയി കാണിക്കും, നിക്ഷേപിച്ചതിന്റെ അടുത്ത മാസം മുതൽ ലാഭം ലഭിക്കും.'],['വിതരണം മാറ്റിവയ്ക്കൽ','കരാർ അവസാനിക്കും വരെ; തീരുമാനമില്ലെങ്കിൽ സ്വയമേവ ബാധകം.',1]])+
      T.nt('rule','രേഖപ്പെടുത്തലിന് മാത്രം','തൊഴിലാളി തീരുമാനം സ്ഥിരീകരിക്കുകയോ തെറ്റെന്ന് അറിയിക്കുകയോ ചെയ്യും; ഇതിന് മറ്റ് പ്രത്യാഘാതങ്ങളില്ല.')},
    {k:'അധ്യായം 6', title:'അന്താരാഷ്ട്ര കൈമാറ്റ വിവരങ്ങൾ', body:
      T.p('തുക പ്രധാനമായും പ്രാദേശിക അക്കൗണ്ടിലേക്ക്; വിദേശ കൈമാറ്റം അസാധാരണ സാഹചര്യങ്ങളിൽ മാത്രം.')+
      fig('w-intl','അന്താരാഷ്ട്ര കൈമാറ്റ വിവരങ്ങൾ')+
      T.tb(['ഗ്രൂപ്പ്','വിവരങ്ങൾ'],[['ഗുണഭോക്താവ്','പാസ്‌പോർട്ടിലെ പോലെ ലാറ്റിൻ അക്ഷരത്തിൽ പേര്, പാസ്‌പോർട്ട് നമ്പർ, ദേശീയത, വിലാസം, ഫോൺ, ഇമെയിൽ.'],['ബാങ്കും അക്കൗണ്ടും','രാജ്യം, ബാങ്ക്, SWIFT, ആവശ്യമെങ്കിൽ IFSC പോലുള്ള കോഡ്, അക്കൗണ്ട് നമ്പർ/IBAN, കറൻസി.']])+
      T.nt('rule','അക്കൗണ്ട് തൊഴിലാളിയുടെ പേരിൽ','മറ്റൊരാളുടെ അക്കൗണ്ടിലേക്ക് കൈമാറ്റമില്ല.')},
    {k:'അധ്യായം 7', title:'സേവിങ്സ് വിതരണത്തിനുള്ള അർഹത', body:
      T.p('താഴെ പറയുന്ന വ്യവസ്ഥകളിൽ ഒന്ന് പാലിക്കുമ്പോൾ തൊഴിലാളിക്ക് വിതരണത്തിന് അർഹതയുണ്ട്; മുഴുവൻ ബാലൻസും നൽകും:')+
      T.tb(['വ്യവസ്ഥ','വിശദീകരണം'],[['തൊഴിൽ അവസാനം','തൊഴിൽ മന്ത്രാലയത്തിൽ കരാർ നില <b>റദ്ദാക്കി</b>; ഒമാൻ വിടുകയോ മറ്റൊരു കരാറില്ലാതെ 3 മാസത്തിലധികം തുടരുകയോ ചെയ്യുക.'],['വിഹിത കാലയളവ്','കുറഞ്ഞത് 180 മാസത്തെ വിഹിതം.'],['സ്ഥിര വൈകല്യം','തൊഴിലാളിയുടെ സ്ഥിര വൈകല്യം സ്ഥിരീകരിക്കൽ.'],['മരണം','സേവിങ്സ് നിയമപരമായ അവകാശികൾക്ക് നൽകും.']])+
      T.nt('rule','തൊഴിലുടമയുടെ കുടിശ്ശിക','തൊഴിലുടമ അടയ്ക്കാത്ത വിഹിതം നിങ്ങളുടെ വിതരണത്തിൽ നിന്ന് കുറയ്ക്കില്ല; മുഴുവൻ തുകയും ലഭിക്കും, കുടിശ്ശിക ഫണ്ട് തൊഴിലുടമയിൽ നിന്ന് ഈടാക്കും.')+
      T.nt('info','അവകാശ കാലാവധി','അർഹത തീയതി മുതൽ അഞ്ച് വർഷം കഴിഞ്ഞാൽ അവകാശം നഷ്ടപ്പെടും.')},
    {k:'അധ്യായം 7', title:'സേവിങ്സ് വിതരണത്തിനുള്ള അപേക്ഷ', body:
      T.p('തൊഴിൽ ബന്ധം അവസാനിക്കുമ്പോൾ (തൊഴിൽ മന്ത്രാലയത്തിൽ നില <b>റദ്ദാക്കി</b>) രണ്ട് മാർഗങ്ങളിൽ ഒന്നിലൂടെ അപേക്ഷ നൽകാം:')+
      fig('w-disb','സേവിങ്സ് വിതരണ അപേക്ഷ സ്ക്രീൻ')+
      T.cd([['മാർഗം 1: ഒമാൻ വിടൽ','യാത്രയ്ക്ക് മുമ്പ് സമർപ്പിച്ച് <b>കരട്</b> ആയി സൂക്ഷിക്കും, മാറ്റാനാവില്ല; കരാർ റദ്ദാക്കുമ്പോൾ സ്വയമേവ ആരംഭിക്കും.'],['മാർഗം 2: ഒമാനിൽ തുടരൽ','മറ്റൊരു വിസയിൽ, റദ്ദാക്കി 3 മാസത്തിന് ശേഷം, മറ്റൊരു കരാറില്ലാതെ.']])},
    {k:'അധ്യായം 7', title:'വിതരണ നടപടിയും നിലകളും', body:
      T.fl([['fa-file-signature','അപേക്ഷ'],['fa-building','തൊഴിലുടമ പ്രസ്താവന'],['fa-scale-balanced','സെറ്റിൽമെന്റ്'],['fa-user-check','അംഗീകാരം'],['fa-money-bill-transfer','കൈമാറ്റം']])+
      T.ul(['അപേക്ഷ ആദ്യം തൊഴിലുടമയ്ക്ക് അയക്കും; തൊഴിലാളിയിൽ നിന്ന് ലഭിക്കേണ്ട തുക 10 പ്രവൃത്തി ദിവസത്തിനകം അറിയിക്കാം.','വിതരണത്തിന് മുമ്പ് ബാധ്യതകളുടെ സെറ്റിൽമെന്റ് <b>നിർബന്ധം</b>.','തുക സിസ്റ്റം കണക്കാക്കും; തൊഴിലാളിക്ക് മാറ്റാനാവില്ല.'])+
      T.nt('warn','വിനിമയ നിരക്ക് സ്വീകരണം','വിനിമയ നിരക്കും ഫീസും യഥാർത്ഥ കൈമാറ്റ സമയത്ത് നിശ്ചയിക്കുമെന്ന് സമ്മതിച്ചാൽ മാത്രം അപേക്ഷ സ്വീകരിക്കും. ഫീസും നിരക്ക് വ്യത്യാസവും സേവർ വഹിക്കും.')},
    {k:'അധ്യായം 7', title:'വിതരണ അപേക്ഷയുടെ നിലകൾ', body:
      T.p('വിതരണ സ്ക്രീനിൽ അപേക്ഷ പിന്തുടരാം. ഓരോ നിലയുടെയും അർത്ഥം:')+
      T.tb(['നില','അർത്ഥം'],[['കരട്','യാത്രയ്ക്ക് മുമ്പ് സമർപ്പിച്ചു; കരാർ റദ്ദാക്കുമ്പോൾ സ്വയമേവ ആരംഭിക്കും.'],['നടപടി കാത്തിരിക്കുന്നു','അപേക്ഷ ഫണ്ടിന്റെ പരിശോധനയിലാണ്.'],['തൊഴിലുടമ പ്രസ്താവന കാത്തിരിക്കുന്നു','നിങ്ങളിൽ നിന്ന് ലഭിക്കേണ്ട തുക അറിയിക്കാൻ തൊഴിലുടമയ്ക്ക് 10 പ്രവൃത്തി ദിവസം.'],['അംഗീകരിച്ചു','വിതരണ തുക അംഗീകരിച്ചു.'],['കൈമാറുന്നു','തുക നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ടിലേക്ക് മാറ്റുന്നു.'],['തിരിച്ചെത്തി','ബാങ്ക് കൈമാറ്റം തിരിച്ചയച്ചു; വിവരങ്ങൾ തിരുത്തണം.'],['തിരുത്തൽ കാത്തിരിക്കുന്നു','കൈമാറ്റ വിവരങ്ങൾ തിരുത്തി സ്ഥിരീകരിക്കണം.'],['നൽകി','തുക നിങ്ങളുടെ അക്കൗണ്ടിൽ എത്തി.']])+
      T.nt('info','തിരിച്ചെത്തിയ കൈമാറ്റം','വിവരങ്ങൾ തിരുത്തി സ്ഥിരീകരിച്ച ശേഷം പരിധിയില്ലാതെ വീണ്ടും ശ്രമിക്കും; മൂന്ന് മാസം കൂടുമ്പോൾ ഓർമ്മപ്പെടുത്തൽ.')},
    {k:'അധ്യായം 8', title:'ഒമാന് പുറത്ത് നിന്നുള്ള പ്രവേശനം', body:
      T.p('യാത്രയ്ക്ക് ശേഷം ഡിജിറ്റൽ ഐഡി ലഭ്യമല്ലെങ്കിൽ, റസിഡന്റ് കാർഡിനെ ആശ്രയിക്കാത്ത <b>പരിമിത പ്രവേശന മാർഗം</b> ഉപയോഗിക്കാം.')+
      fig('w-ext','വിദേശത്ത് നിന്നുള്ള പരിമിത പ്രവേശനം')+
      T.st(['സിവിൽ (റസിഡന്റ്) നമ്പർ, ഫോൺ, ഇമെയിൽ നൽകുക.','രജിസ്റ്റർ ചെയ്ത ഇമെയിലിലേക്ക് <b>5 മിനിറ്റ്</b> സാധുതയുള്ള ഒറ്റത്തവണ പാസ്‌വേഡ് അയക്കും.','ബാലൻസ് കാണൽ, കൈമാറ്റ വിവരങ്ങൾ പുതുക്കൽ, അപേക്ഷ സമർപ്പിക്കൽ/പിന്തുടരൽ, രേഖകൾ അപ്‌ലോഡ് ചെയ്യൽ എന്നിവ മാത്രം.'])},
    {k:'അധ്യായം 9', title:'ഏജന്റിനെ നിയമിക്കൽ', body:
      T.p('നിശ്ചിത അനുമതികൾക്കും കാലയളവിനും ഉള്ളിൽ അക്കൗണ്ടിൽ പ്രവർത്തിക്കാൻ ഒരാളെ ഏജന്റായി നിയമിക്കാം; ഒമാൻ വിട്ട ശേഷം ഇത് ഉപകാരപ്രദം.')+
      fig('o-del','ഏജന്റുമാരെ നിയന്ത്രിക്കൽ')+
      T.st(['ഏജന്റിന്റെ സിവിൽ നമ്പർ നൽകി പേര് സ്ഥിരീകരിക്കുക.','അനുമതികളും കാലയളവും തിരഞ്ഞെടുക്കുക (കാണൽ, ബാധ്യത, വിതരണം).','പവർ ഓഫ് അറ്റോർണി ചേർക്കുക; ഏജന്റ് സ്വീകരിച്ചാൽ പ്രാബല്യത്തിൽ.'])+
      T.nt('info','ഒമാന് പുറത്ത് നിന്ന്','ഡിജിറ്റൽ പ്രവേശനമില്ലെങ്കിൽ ഒമാനി എംബസി/കോൺസുലേറ്റ് സാക്ഷ്യപ്പെടുത്തിയ പവർ ഓഫ് അറ്റോർണി വഴി ഫണ്ടിൽ രജിസ്റ്റർ ചെയ്യാം.')},
    {k:'അധ്യായം 10', title:'അപേക്ഷകളും പരാതികളും', body:
      T.p('വിഷയം തിരഞ്ഞെടുത്ത്, പരാതി എഴുതി, ആവശ്യമെങ്കിൽ രേഖ ചേർത്ത് സിസ്റ്റത്തിനുള്ളിൽ നിന്ന് ഒറ്റ ഘട്ടത്തിൽ പരാതി നൽകാം. ഓരോ പരാതിക്കും ട്രാക്കിങ് നമ്പർ ലഭിക്കും.')+
      fig('w-crm','അപേക്ഷകളും പരാതികളും')+
      T.ul(['വിഭാഗം ഉത്തരവാദിത്ത യൂണിറ്റും മറുപടി സമയവും നിശ്ചയിക്കും.','അടയ്ക്കുന്നതിന് മുമ്പ് പലതവണ മറുപടികൾ കൈമാറാം.','കാരണം വ്യക്തമാക്കിയ തീരുമാനത്തോടെ മാത്രം അടയ്ക്കും; നിശ്ചിത സമയത്തിനകം വീണ്ടും തുറക്കാം.'])},
    {k:'സമാപനം', title:'പതിവ് ചോദ്യങ്ങൾ', body:
      T.qa([['തൊഴിലാളി രജിസ്റ്റർ ചെയ്യണോ?','വേണ്ട. 60 വയസ്സിന് മുകളിലുള്ളവർ ഉൾപ്പെടെ എല്ലാവരും സ്വയമേവ രജിസ്റ്റർ ചെയ്യപ്പെടും.'],['വിഹിതം ശമ്പളത്തിൽ നിന്ന് പിടിക്കുമോ?','ഇല്ല. മുഴുവൻ അടിസ്ഥാന വേതനത്തിന്റെ 9% തൊഴിലുടമ അടയ്ക്കുന്നു.'],['ബാലൻസിന്റെ ഒരു ഭാഗം എടുക്കാമോ?','ഇല്ല. ഭാഗിക വിതരണമില്ല; ഒറ്റത്തവണയോ തവണകളോ മുഴുവൻ തുക നൽകാനുള്ള രീതികളാണ്.'],['തൊഴിലുടമ ഗ്രാറ്റുവിറ്റി തീരുമാനം എടുത്തില്ലെങ്കിൽ?','«കരാർ അവസാനിക്കും വരെ വിതരണം മാറ്റിവച്ചു» എന്ന് സ്വയമേവ രേഖപ്പെടുത്തി അറിയിക്കും.'],['തൊഴിലുടമ വിഹിതം വൈകി അടച്ചാൽ?','നിങ്ങളുടെ ബാലൻസും ലാഭവും വിതരണവും ബാധിക്കില്ല; കുടിശ്ശിക ഫണ്ട് തൊഴിലുടമയിൽ നിന്ന് ഈടാക്കും.']])}
  ]
};
I18N.ml.optional = {
  label:'ഐച്ഛിക സേവർ', title:'ഐച്ഛിക സേവർക്കുള്ള ഗൈഡ്',
  sub:'ഐച്ഛിക സേവിങ്സ്: രജിസ്ട്രേഷൻ, നിക്ഷേപം, അധിക വിഹിതം, ബാധ്യതകൾ, വിതരണം, പിന്മാറ്റം.',
  aud:'ഐച്ഛിക സേവിങ്സിലെ വ്യക്തിഗത സേവർ (ഒമാനി അല്ലെങ്കിൽ യോഗ്യനായ ഒമാനി അല്ലാത്തയാൾ)',
  pages:()=>[
    {k:'ആമുഖം', title:'ഐച്ഛിക സേവിങ്സ്: ഒരു അവലോകനം', body:
      T.p('താഴെ പറയുന്ന വിഭാഗങ്ങളിൽപ്പെട്ട 15 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ളവർക്കുള്ള സ്വമേധയാ പദ്ധതി; ഡയറക്ടർ ബോർഡിന് മറ്റ് വിഭാഗങ്ങൾ ചേർക്കാം:')+
      T.ul(['സോഷ്യൽ ഇൻഷുറൻസിൽ ഇൻഷ്വർ ചെയ്ത ഒമാനികൾ.','സോഷ്യൽ ഇൻഷുറൻസിൽ ഇൻഷ്വർ ചെയ്യാത്ത ഒമാനികൾ.','നിർബന്ധിത നിലയ്ക്ക് മുകളിലുള്ള സേവിങ്സിന് ഒമാനി അല്ലാത്ത തൊഴിലാളികൾ.','ജീവനക്കാർക്കായി നിക്ഷേപിക്കാൻ ആഗ്രഹിക്കുന്ന തൊഴിലുടമകൾ.'])+
      T.kp([['15+','വയസ്സ് (രജിസ്ട്രേഷൻ തീയതിയിൽ)'],['100','OMR കുറഞ്ഞ നിക്ഷേപം'],['36,000','OMR ഓരോ നിക്ഷേപ സ്രോതസ്സിനും വാർഷിക പരിധി'],['≥ 2%','കുറഞ്ഞ വാർഷിക ലാഭം']])+
      T.h('ഏകീകൃത വ്യക്തിഗത അക്കൗണ്ട്')+
      T.p('ഓരോ സേവർക്കും ഒമാനി റിയാലിൽ ഒരു ബഹുസ്രോത അക്കൗണ്ട്; നിക്ഷേപങ്ങൾ, ലാഭം, അധിക വിഹിതം, മറ്റ് നേരിട്ടുള്ള നിക്ഷേപങ്ങൾ എന്നിവ വെവ്വേറെ കാണിക്കും.')+
      T.nt('info','നിക്ഷേപം','നിക്ഷേപം അപേക്ഷ ആവശ്യമില്ലാത്ത നേരിട്ടുള്ള ഇടപാടാണ്; ഇ-പേയ്‌മെന്റ് ഗേറ്റ്‌വേ വഴിയോ ഫണ്ടിന്റെ അംഗീകൃത മാർഗത്തിലൂടെയോ ഒറ്റത്തവണ മുഴുവനായി അടയ്ക്കാം.')},
    {k:'അധ്യായം 1', title:'ഐച്ഛിക സേവിങ്സിൽ രജിസ്ട്രേഷൻ', body:
      fig('o-reg','രജിസ്ട്രേഷൻ വിഭാഗം തിരഞ്ഞെടുക്കൽ')+
      T.st(['ഥിഖ വഴി പ്രവേശിച്ച് തിരിച്ചറിയൽ സ്ഥിരീകരിക്കുക.','15 വയസ്സും വിഭാഗ നിബന്ധനകളും സിസ്റ്റം പരിശോധിക്കും.','ഫണ്ടിൽ വിവരമില്ലെങ്കിൽ സിവിൽ നമ്പറും കാർഡ് കാലാവധിയും ഉപയോഗിച്ച് സിവിൽ സ്റ്റാറ്റസിൽ നിന്ന് എടുക്കും.','അക്കൗണ്ട് സൃഷ്ടിച്ച് കുറഞ്ഞത് OMR 100-ന്റെ <b>പ്രാരംഭ നിക്ഷേപ ഇൻവോയ്സ്</b> നൽകും.','ഇൻവോയ്സ് അടച്ചാൽ രജിസ്ട്രേഷൻ പൂർത്തിയാകും.'])},
    {k:'അധ്യായം 2', title:'ഐച്ഛിക നിക്ഷേപങ്ങൾ', body:
      fig('o-dep','വ്യക്തിഗത ഇൻവോയ്സ് സൃഷ്ടിക്കൽ')+
      T.tb(['നിയമം','വിശദാംശം'],[['കുറഞ്ഞത്','ഓരോ നിക്ഷേപത്തിനും OMR 100.'],['പേയ്‌മെന്റ്','ഒറ്റത്തവണ മുഴുവൻ തുക, ഇ-പേയ്‌മെന്റ് വഴിയോ അംഗീകൃത മാർഗത്തിലോ.'],['റദ്ദാക്കൽ','പണമടയ്ക്കാത്തതും ശ്രമം നടക്കാത്തതുമായ ഇൻവോയ്സ് മാത്രം.'],['വാർഷിക പരിധി','ഓരോ നിക്ഷേപ സ്രോതസ്സിനും വർഷം OMR 36,000; തൊഴിലുടമ നിങ്ങൾക്കായി നിക്ഷേപിക്കുന്നതിന് നിങ്ങളുടേതിൽ നിന്ന് വേറിട്ട പരിധി.']])+
      T.ch([['സൃഷ്ടിച്ചു'],['പേയ്‌മെന്റ് കാത്തിരിക്കുന്നു','p'],['അടച്ചു','s'],['വകയിരുത്തി','s'],['റദ്ദാക്കി','d']])},
    {k:'അധ്യായം 3', title:'അധിക വിഹിതവും നേരിട്ടുള്ള നിക്ഷേപങ്ങളും', body:
      T.p('ഒരു ഒമാനി തൊഴിലാളിയുടെ വിഹിതം വാർദ്ധക്യ, വൈകല്യ, മരണ ശാഖയുടെ നിശ്ചിത പരിധി കവിഞ്ഞാൽ (ഉദാ. ഒന്നിലധികം കരാറുകൾ), അധിക തുക പ്രതിമാസം സേവിങ്സ് അക്കൗണ്ടിലേക്ക് മാറ്റി പ്രത്യേക സ്രോതസ്സായി കാണിക്കും.')+
      T.tl([['ജനുവരി – ഫെബ്രുവരി','<b>കഴിഞ്ഞ വർഷത്തെ</b> അധിക വിഹിതം മാത്രം, ഒരു അപേക്ഷയിൽ, ലാഭമില്ലാതെ ആവശ്യപ്പെടാം.'],['ഫെബ്രുവരിക്ക് ശേഷം','അത് പ്രത്യേക ഭാഗത്ത് തുടരും; വിതരണ വ്യവസ്ഥ പാലിക്കുമ്പോൾ ലാഭത്തോടെ മുഴുവൻ ബാലൻസിനൊപ്പം നൽകും.']])+
      T.nt('info','അപേക്ഷാ പരിധി','കഴിഞ്ഞ വർഷം ലഭ്യമായ തുകയുടെ പരിധിക്കുള്ളിൽ നൽകും; വർഷത്തിൽ ഒരു അപേക്ഷ മാത്രം.')+
      T.h('മറ്റ് നേരിട്ടുള്ള നിക്ഷേപങ്ങൾ')+
      T.ul(['പൗരത്വം നഷ്ടപ്പെടുകയോ റദ്ദാക്കുകയോ ചെയ്യുമ്പോഴുള്ള അറ്റ വിഹിതം.','അനുബന്ധ പദ്ധതി റദ്ദാക്കുമ്പോൾ തൊഴിലാളിയുടെ പങ്ക്.'])},
    {k:'അധ്യായം 4', title:'സേവിങ്സിൽ നിന്ന് ബാധ്യതകൾ അടയ്ക്കൽ', body:
      fig('o-obl','സാമ്പത്തിക ബാധ്യതകൾ അടയ്ക്കൽ')+
      T.st(['ബാധ്യതകൾ അവസാന തീയതി, തുക, നില എന്നിവയോടെ കാണിക്കും.','ഒന്നോ അതിലധികമോ തിരഞ്ഞെടുക്കാം; ബാലൻസിൽ കൂടുതലാണെങ്കിൽ സ്ഥിരീകരണം തടയും.','ആദ്യം ഐച്ഛിക ബാലൻസിൽ നിന്നും, പിന്നീട് ഉണ്ടെങ്കിൽ നിർബന്ധിത ബാലൻസിൽ നിന്നും കുറയ്ക്കും.'])+
      T.nt('rule','സ്വയം അടയ്ക്കുമ്പോൾ','പേയ്‌മെന്റ് ഉടനടിയാണ്; ബാധ്യത പൂർണ്ണമായി മാത്രം അടയ്ക്കും; ബാലൻസ് മതിയാകില്ലെങ്കിൽ അടയ്ക്കാതെ തുടരും.')},
    {k:'അധ്യായം 4', title:'കുടിശ്ശിക ബാധ്യതകളുടെ കിഴിവ്', body:
      T.p('ഫണ്ടിനുള്ള ബാധ്യതകൾ കുറച്ചുകാലം അടയ്ക്കാതിരുന്നാൽ തുക നിങ്ങളുടെ ബാലൻസിൽ നിന്ന് കുറയ്ക്കാം; ലഭ്യമായ ബാലൻസ് വരെ ബാധ്യതയുടെ ഒരു ഭാഗവും കുറയ്ക്കാം. ഓരോ കിഴിവും നിങ്ങളെ അറിയിക്കും.')+
      fig('o-tx','ഇടപാട് ചരിത്രം')+
      T.nt('info','കിഴിവ് പ്രസ്താവന','«(തീയതി)-ന് (ബാധ്യത)-ക്കായി നിങ്ങളുടെ ബാലൻസിൽ നിന്ന് (തുക) കുറച്ചു», മുമ്പും ശേഷവുമുള്ള ബാലൻസും ഇടപാട് നമ്പറും സഹിതം.')},
    {k:'അധ്യായം 5', title:'സേവിങ്സ് വിതരണ വ്യവസ്ഥകൾ', body:
      T.p('നിയമം നിശ്ചയിച്ച വ്യവസ്ഥ പാലിക്കുമ്പോൾ മാത്രം സേവിങ്സ് നൽകും; അപ്പോൾ മുഴുവൻ ബാലൻസും നൽകും.')+
      T.tb(['വ്യവസ്ഥ','ബാധകം'],[['തൊഴിൽ അവസാനിച്ച് ഒമാൻ വിടൽ, അല്ലെങ്കിൽ മറ്റൊരു കരാറില്ലാതെ 3 മാസത്തിലധികം തുടരൽ.','ഒമാനി അല്ലാത്തവർ'],['ഒമാനി സേവറുടെ സേവനം അവസാനിച്ച് പെൻഷൻ (ഭാഗിക സ്ഥിര തൊഴിൽ വൈകല്യ പെൻഷൻ ഒഴികെ) അല്ലെങ്കിൽ പെൻഷൻ നഷ്ട ഗ്രാന്റ്.','ഒമാനികൾ'],['കുറഞ്ഞത് 180 മാസം വിഹിതം/നിക്ഷേപം.','എല്ലാവരും'],['സേവറുടെ മരണം; നിയമപരമായ അവകാശികൾക്ക്.','എല്ലാവരും'],['സ്ഥിര വൈകല്യം.','എല്ലാവരും']])+
      T.ul(['ബാധകമായ വ്യവസ്ഥകൾ മാത്രം, അയോഗ്യതയുടെ കാരണം സഹിതം കാണിക്കും.','ഒറ്റത്തവണയോ തവണകളോ മുഴുവൻ തുക നൽകാനുള്ള രീതികൾ; ബാക്കി ബാലൻസിൽ ലാഭം തുടരും.'])},
    {k:'അധ്യായം 5', title:'വിതരണ അപേക്ഷ സമർപ്പിക്കൽ', body:
      fig('w-disb','സേവിങ്സ് വിതരണ അപേക്ഷ')+
      T.st(['ബാധകമായ കാരണം തിരഞ്ഞെടുക്കുക.','ഒറ്റത്തവണയോ തുല്യ തവണകളോ തിരഞ്ഞെടുക്കുക.','<b>മലാഅ</b>യിൽ നിന്ന് ലഭിച്ച സജീവ അക്കൗണ്ടുകളിൽ നിന്ന് ബാങ്ക് അക്കൗണ്ട് തിരഞ്ഞെടുക്കുക.','പണം ലഭിക്കും വരെ അപേക്ഷ പിന്തുടരുക.'])+
      T.nt('warn','ബാങ്ക് അക്കൗണ്ട് കൈകൊണ്ട് നൽകില്ല','സജീവ അക്കൗണ്ട് ഇല്ലെങ്കിൽ ആദ്യം ബാങ്കിൽ അക്കൗണ്ട് തുറക്കണം; അത് സിസ്റ്റത്തിൽ കാണിക്കും.')},
    {k:'അധ്യായം 6', title:'ഐച്ഛിക സേവിങ്സിൽ നിന്ന് പിന്മാറൽ', body:
      fig('o-exit','ഐച്ഛിക സേവിങ്സിൽ നിന്ന് പിന്മാറൽ')+
      T.st(['നിലവിലെ ബാലൻസ് (നിക്ഷേപങ്ങൾ + ലാഭം) കാണിക്കും.','പിന്മാറ്റം പുതിയ നിക്ഷേപങ്ങൾ നിർത്തുമെന്ന് സേവർ സമ്മതിക്കും.','പിന്മാറ്റം, തീയതി, റഫറൻസ് എന്നിവ ഇടപാട് ചരിത്രത്തിൽ സൂക്ഷിക്കും.'])+
      T.nt('info','പിന്മാറ്റത്തിന് ശേഷം','ബാങ്ക് കൈമാറ്റമില്ല; വിതരണ അപേക്ഷ നൽകാനുള്ള ഓർമ്മപ്പെടുത്തൽ സൃഷ്ടിക്കും. പിന്നീട് വീണ്ടും ചേരാം.')},
    {k:'അധ്യായം 7', title:'ഏജന്റിനെ നിയമിക്കൽ', body:
      T.p('നിശ്ചിത അനുമതികളിലും കാലയളവിലും അക്കൗണ്ടിൽ പ്രവർത്തിക്കാൻ സേവർക്ക് മറ്റൊരാളെ ഏജന്റായി നിയമിക്കാം.')+
      fig('o-del','ഏജന്റുമാരെ നിയന്ത്രിക്കൽ')+
      T.st(['ഏജന്റിന്റെ സിവിൽ നമ്പർ നൽകി പേര് സ്ഥിരീകരിക്കുക.','അനുമതികളും (കാണൽ, നിക്ഷേപം, ബാധ്യത, വിതരണ അപേക്ഷ) കാലയളവും തിരഞ്ഞെടുക്കുക.','നോട്ടറൈസ് ചെയ്ത മുക്ത്യാർ ചേർക്കുക; ഏജന്റ് അംഗീകരിച്ചാൽ പ്രാബല്യത്തിൽ.'])+
      T.nt('tip','റദ്ദാക്കൽ','എപ്പോൾ വേണമെങ്കിലും ഉടൻ റദ്ദാക്കാം.')},
    {k:'അധ്യായം 8', title:'മരിച്ച സേവറുടെ സേവിങ്സ് അവകാശികൾക്ക്', body:
      T.p('സേവർ മരിച്ചാൽ സേവിങ്സ് നിയമപരമായ അവകാശികൾക്ക് ലഭിക്കും; നിയമപരമായ അനന്തരാവകാശ രേഖ പ്രകാരം മാത്രം നൽകും. അവകാശികളിൽ ഒരാൾക്കോ സിസ്റ്റം ആക്സസ് ഉള്ള ആർക്കോ താഴെ പറയുന്ന വിവരങ്ങളോടെ <b>മറ്റൊരാൾക്ക് വേണ്ടി</b> അപേക്ഷ നൽകാം:')+
      T.tb(['വിവരം','ആവശ്യം'],[['മരിച്ചയാളുടെ സിവിൽ നമ്പറും കാർഡ് കാലാവധിയും','നിർബന്ധം'],['അനന്തരാവകാശ രേഖ','നിർബന്ധം'],['മരണ സർട്ടിഫിക്കറ്റ്','ഐച്ഛികം'],['മരിച്ചയാളുമായുള്ള ബന്ധം','നിർബന്ധം'],['അവകാശികളുടെ പട്ടിക','നിർബന്ധം']])+
      T.nt('rule','അടിസ്ഥാന നിയമം','സേവിങ്സ് തുക ബന്ധപ്പെട്ട കോടതിയിലേക്ക് മാറ്റും; കോടതി അത് അവകാശികൾക്ക് വിതരണം ചെയ്യും.')},
    {k:'സമാപനം', title:'പതിവ് ചോദ്യങ്ങൾ', body:
      T.qa([['തൊഴിലുടമയ്ക്ക് സേവർക്കായി നിക്ഷേപിക്കാമോ?','ഉവ്വ്, ഓരോ തൊഴിലാളിക്കും പ്രത്യേക വാർഷിക പരിധിയോടെ.'],['ബാലൻസിന്റെ ഭാഗം എടുക്കാമോ?','ഇല്ല. ജനുവരി–ഫെബ്രുവരിയിലെ കഴിഞ്ഞ വർഷത്തെ അധിക വിഹിതം മാത്രമാണ് ഒഴിവ്.'],['ലാഭ നിരക്ക് എപ്പോൾ പ്രഖ്യാപിക്കും?','അടുത്ത വർഷത്തെ ആദ്യ പാദം അവസാനിക്കുന്നതിന് മുമ്പ് (മാർച്ച് 31-ന് മുമ്പ്).'],['ഡിസംബർ നിക്ഷേപത്തിന് ആ വർഷത്തെ ലാഭം ലഭിക്കുമോ?','ഇല്ല. ഓരോ നിക്ഷേപവും അടുത്ത മാസം മുതൽ.'],['നിക്ഷേപത്തിന് ഫീസുണ്ടോ?','ആദ്യ പതിപ്പിൽ ഫണ്ടിന്റെ ചാനലുകൾ ഫീസ് ഈടാക്കില്ല.']])}
  ]
};

/* ============================== हिन्दी ============================== */
I18N.hi.worker = {
  label:'गैर-ओमानी कामगार', title:'गैर-ओमानी कामगार मार्गदर्शिका',
  sub:'अनिवार्य बचत: व्यक्तिगत खाता, दर्ज वेतन पर आपत्ति, पूर्व सेवा ग्रेच्युटी का निपटान, और बचत का भुगतान।',
  aud:'अनिवार्य बचत में पंजीकृत गैर-ओमानी कामगार',
  pages:()=>[
    {k:'परिचय', title:'अनिवार्य बचत का अवलोकन', body:
      T.p('श्रम मंत्रालय से प्राप्त रोज़गार अनुबंधों के आधार पर सभी गैर-ओमानी कामगार अनिवार्य बचत में स्वतः पंजीकृत होते हैं। यह प्रणाली सामाजिक सुरक्षा कानून के अनुच्छेद (137) के अंतर्गत सेवा-समाप्ति ग्रेच्युटी का आधिकारिक विकल्प है।')+
      T.kp([['9%','पूरे मूल वेतन का, बिना सीमा, मासिक, नियोक्ता द्वारा देय'],['≥ 2%','न्यूनतम वार्षिक निवेश प्रतिफल'],['OMR','सभी राशियाँ ओमानी रियाल में']])+
      T.h('खाते के घटक')+
      T.ul(['<b>एकीकृत व्यक्तिगत खाता:</b> प्रत्येक बचतकर्ता का एक बहु-स्रोत खाता।','<b>अनिवार्य अंशदान:</b> नियोक्ता के मासिक बिल में 9% की अलग मद।','<b>प्रारंभिक शेष:</b> पूर्व सेवा की ग्रेच्युटी, यदि नियोक्ता उसे प्रणाली में जमा करे।','<b>नियोक्ता की वैकल्पिक जमा:</b> नियोक्ता द्वारा स्वेच्छा से कामगार के लिए जमा राशि; खाते में जुड़ने के बाद यह कामगार की होती है।','<b>निवेश प्रतिफल:</b> मासिक गणना, अलग स्रोत के रूप में दिखाया जाता है।'])+
      T.nt('info','अवैतनिक अवकाश','इस दौरान भी अंशदान जारी रहता है और उसका खर्च नियोक्ता वहन करता है।')},
    {k:'अध्याय 1', title:'प्रणाली में प्रवेश', body:
      T.p('कामगार राष्ट्रीय डिजिटल पहचान पोर्टल <b>सिक़ा</b> के माध्यम से पहचान सत्यापित करता है, और प्रणाली भूमिका, अनुमतियाँ और डैशबोर्ड निर्धारित करती है।')+
      fig('w-dash','बचतकर्ता का डैशबोर्ड')+
      T.st(['कामगार सिक़ा के माध्यम से पोर्टल में प्रवेश करता है।','प्रणाली भूमिका के अनुसार डैशबोर्ड दिखाती है: शेष राशि, नवीनतम लेनदेन और सूचनाएँ।','कामगार अलर्ट देखता है, जैसे असत्यापित ईमेल या नियोक्ता का ऐसा निर्णय जिस पर उत्तर अपेक्षित है।'])},
    {k:'अध्याय 1', title:'संपर्क विवरण और उनका सत्यापन', body:
      T.p('रिकॉर्ड बनते समय ईमेल और फ़ोन नंबर रोज़गार अनुबंध से लिए जाते हैं; कामगार को पोर्टल में इनकी समीक्षा, अद्यतन और सत्यापन करना होता है।')+
      T.ul(['प्रत्येक की प्रारंभिक स्थिति <b>असत्यापित</b> होती है; अनुपस्थित या असत्यापित रहने पर अलर्ट दिखता है।','हर बदलाव उस फ़ील्ड को पुनः सत्यापन तक असत्यापित कर देता है।','सत्यापन के बाद अनुबंध के बाद के अद्यतन सत्यापित मान को नहीं बदलते; अंतर होने पर सूचित किया जाता है।','हर बदलाव की सूचना मिलती है; स्वयं न किए गए बदलाव की रिपोर्ट करने पर खाता तुरंत रोक दिया जाता है।'])+
      T.nt('warn','ओमान छोड़ने से पहले','विदेश से सीमित प्रवेश के लिए ईमेल और फ़ोन नंबर का सत्यापित होना आवश्यक है।')+
      T.nt('tip','नागरिक स्थिति में फ़ोन नंबर','सूचनाएँ और सत्यापन कोड पाने के लिए नागरिक स्थिति विभाग में अपना फ़ोन नंबर अद्यतन करें।')},
    {k:'अध्याय 2', title:'एकीकृत व्यक्तिगत खाता', body:
      T.p('खाता स्क्रीन कुल शेष, उसके स्रोत, पंजीकरण तिथि और नवीनतम लेनदेन एक ही दृश्य में दिखाती है।')+
      fig('w-account','खाता विवरण और शेष के स्रोत')+
      T.nt('info','प्रतिफल की गणना','हर महीने का प्रतिफल उस महीने के प्रारंभिक शेष पर गणना होता है, और हर लेनदेन का प्रभाव अगले महीने से। वर्ष की दर स्वीकृत होने तक 2% न्यूनतम दर लागू होती है।')+
      T.nt('rule','गोपनीयता','नियोक्ता कामगार का निवेश प्रतिफल या उसकी स्वयं की जमा राशि नहीं देख सकता।')},
    {k:'अध्याय 3', title:'शुरुआत से पहले अनुबंध विवरण की समीक्षा', body:
      T.p('शुरुआत से पहले कामगार को श्रम मंत्रालय से प्राप्त अनुबंध विवरण दिखाए जाते हैं, जिनमें सबसे महत्वपूर्ण है <b>मूल वेतन और उसके मिलने की तिथि</b>।')+
      fig('w-pl','रोज़गार अनुबंध विवरण स्क्रीन')+
      T.st(['कामगार पुष्टि करता है कि मूल वेतन और तिथि सही हैं; पुष्टि दर्ज होती है और नियोक्ता को सूचित किया जाता है।','या सही वेतन और तिथि सहायक दस्तावेज़ के साथ दर्ज कर नियोक्ता से समीक्षा का अनुरोध करता है।','उत्तर «नियोक्ता को मेरे अनुरोध» स्क्रीन पर देखता है।'])+
      T.nt('tip','अवधि','समीक्षा और सुधार 01/07/2027 तक उपलब्ध है।')},
    {k:'अध्याय 4', title:'दर्ज वेतन पर आपत्ति', body:
      T.p('कोष में दर्ज मूल वेतन और उसमें हर बदलाव की सूचना कामगार को दी जाती है; पंजीकरण या बदलाव से <b>90 दिनों</b> के भीतर आपत्ति की जा सकती है।')+
      fig('w-obj','दर्ज मूल वेतन और आपत्ति')+
      T.st(['कामगार <b>सही मूल वेतन</b> और <b>उसके मिलने की तिथि</b> दर्ज करता है।','रोज़गार अनुबंध या वेतन पर्ची जैसे सहायक दस्तावेज़ संलग्न करता है।','आपत्ति जमा करता है, और नियोक्ता को तुरंत सूचित किया जाता है।'])},
    {k:'अध्याय 4', title:'आपत्ति की प्रक्रिया और समय-सीमाएँ', body:
      T.tl([['30 दिन','नियोक्ता सहायक दस्तावेज़ के साथ स्वीकार, अस्वीकार, या वेतन और/या तिथि में संशोधन करता है। उत्तर न देने पर आपत्ति का वेतन <b>स्वतः स्वीकृत</b> होता है।'],['7 दिन','कामगार संशोधन की पुष्टि करता है या उसे <b>अंतिम बार</b> बदलता है। उत्तर न देने पर नियोक्ता का संशोधन स्वीकृत होता है।'],['7 दिन','नियोक्ता अंतिम राशि पर उत्तर देता है: स्वीकार या उत्तर न देने पर स्वीकृत; अस्वीकार पर कामगार को श्रम शिकायत की ओर निर्देशित किया जाता है।']])+
      T.h('अस्वीकार होने पर')+
      T.p('कामगार को श्रम मंत्रालय में <b>रोज़गार अनुबंध शिकायतें</b> श्रेणी और <b>अनुबंध में दर्ज मूल वेतन गलत</b> प्रकार के तहत शिकायत दर्ज करने का मार्गदर्शन मिलता है। बाद में परिणाम या न्यायालय निर्णय जोड़कर अनुरोध समीक्षा के लिए कोष को भेजा जा सकता है।')+
      T.h('अनुरोध की स्थितियाँ')+
      T.ch([['जमा'],['उत्तर की प्रतीक्षा','p'],['नियोक्ता द्वारा स्वीकृत','s'],['स्वतः स्वीकृत','s'],['नियोक्ता द्वारा संशोधित','p'],['नियोक्ता द्वारा अस्वीकृत','d'],['शिकायत परिणाम की प्रतीक्षा','p'],['बंद']])},
    {k:'अध्याय 5', title:'पूर्व सेवा की सेवा-समाप्ति ग्रेच्युटी', body:
      T.p('<b>जुलाई 2027</b> के दौरान नियोक्ता प्रणाली शुरू होने से पहले की सेवा की ग्रेच्युटी के बारे में अपना निर्णय दर्ज करता है, और कामगार को निर्णय व सहायक दस्तावेज़ की सूचना दी जाती है।')+
      fig('w-eos','सेवा-समाप्ति निपटान सूचना')},
    {k:'अध्याय 5', title:'निपटान के विकल्प और कामगार का उत्तर', body:
      T.p('नियोक्ता का निर्णय निम्न तीन में से एक होता है:')+
      T.cd([['बैंक खाते में हस्तांतरण','राशि सीधे कामगार के बैंक खाते में भेजी गई, इसलिए बचत प्रणाली में नहीं दिखती।'],['बचत प्रणाली में जमा','नियोक्ता राशि कोष को चुकाता है, और यह कामगार के खाते में <b>प्रारंभिक शेष</b> के रूप में दिखती है तथा जमा के अगले महीने से प्रतिफल अर्जित करती है।'],['भुगतान स्थगित','अनुबंध समाप्त होने तक; निर्णय न होने पर स्वतः लागू।',1]])+
      T.nt('rule','केवल दस्तावेज़ीकरण हेतु','कामगार निर्णय की पुष्टि करता है या उसे गलत बताता है, और वार्षिक निपटान घोषणा पर अलग उत्तर देता है। उत्तर का कोई परिणाम नहीं होता।')},
    {k:'अध्याय 6', title:'अंतरराष्ट्रीय हस्तांतरण विवरण', body:
      T.p('भुगतान मुख्यतः स्थानीय बैंक खाते में होता है; विदेश हस्तांतरण केवल असाधारण मामलों में।')+
      fig('w-intl','अंतरराष्ट्रीय हस्तांतरण विवरण')+
      T.tb(['समूह','विवरण'],[['लाभार्थी','पासपोर्ट अनुसार लैटिन अक्षरों में नाम, पासपोर्ट संख्या, राष्ट्रीयता, पता, फ़ोन, ईमेल।'],['बैंक और खाता','देश, बैंक, SWIFT, आवश्यक हो तो IFSC जैसा कोड, खाता संख्या या IBAN, मुद्रा।']])+
      T.nt('rule','खाता कामगार के नाम पर','किसी अन्य व्यक्ति के खाते में हस्तांतरण नहीं होता; हर बदलाव का सत्यापन आवश्यक है।')},
    {k:'अध्याय 7', title:'बचत भुगतान की पात्रता', body:
      T.p('निम्न में से कोई एक शर्त पूरी होने पर कामगार भुगतान का हक़दार होता है, और पूरा देय शेष दिया जाता है:')+
      T.tb(['शर्त','स्पष्टीकरण'],[['रोज़गार की समाप्ति','श्रम मंत्रालय में अनुबंध की स्थिति <b>रद्द</b> हो, और कामगार ओमान छोड़ दे, या अन्य अनुबंध के बिना 3 महीने से अधिक रहे।'],['अंशदान अवधि','कम से कम 180 महीने का अंशदान।'],['स्थायी विकलांगता','कामगार की स्थायी विकलांगता सिद्ध होना।'],['मृत्यु','बचत विधिक उत्तराधिकारियों को दी जाती है।']])+
      T.nt('rule','नियोक्ता की देरी','नियोक्ता द्वारा न चुकाया गया अंशदान आपके भुगतान से कभी नहीं काटा जाता; आपको पूरा हक़ मिलता है, और बकाया कोष नियोक्ता से वसूलता है।')+
      T.nt('info','दावे की समय-सीमा','पात्रता तिथि से पाँच वर्ष बाद दावे का अधिकार समाप्त हो जाता है।')},
    {k:'अध्याय 7', title:'बचत भुगतान का अनुरोध', body:
      T.p('रोज़गार संबंध समाप्त होने पर (श्रम मंत्रालय में स्थिति <b>रद्द</b>) कामगार दो में से किसी एक मार्ग से अनुरोध करता है:')+
      fig('w-disb','बचत भुगतान अनुरोध स्क्रीन')+
      T.cd([['मार्ग 1: ओमान छोड़ना','प्रस्थान से पहले जमा कर <b>ड्राफ़्ट</b> के रूप में सहेजा जाता है, बदला नहीं जा सकता; अनुबंध रद्द होते ही स्वतः शुरू होता है।'],['मार्ग 2: ओमान में रहना','अन्य वीज़ा पर, रद्द होने के 3 महीने बाद, किसी अन्य अनुबंध के बिना।']])},
    {k:'अध्याय 7', title:'भुगतान प्रक्रिया और स्थितियाँ', body:
      T.fl([['fa-file-signature','अनुरोध'],['fa-building','नियोक्ता का विवरण'],['fa-scale-balanced','निपटान'],['fa-user-check','स्वीकृति'],['fa-money-bill-transfer','हस्तांतरण']])+
      T.ul(['अनुरोध पहले नियोक्ता को भेजा जाता है, जो 10 कार्य दिवसों में कामगार पर बकाया बताता है।','भुगतान से पहले देनदारियों का निपटान <b>अनिवार्य</b> है।','भुगतान राशि प्रणाली गणना करती है; कामगार उसे दर्ज या बदल नहीं सकता।'])+
      T.nt('warn','विनिमय दर की स्वीकृति','अनुरोध तभी स्वीकार होता है जब कामगार माने कि विनिमय दर और शुल्क वास्तविक हस्तांतरण के समय तय होंगे। शुल्क और दर अंतर बचतकर्ता वहन करता है।')},
    {k:'अध्याय 7', title:'भुगतान अनुरोध की स्थितियाँ', body:
      T.p('कामगार भुगतान स्क्रीन से अनुरोध देखता है। प्रत्येक स्थिति का अर्थ:')+
      T.tb(['स्थिति','अर्थ'],[['ड्राफ़्ट','प्रस्थान से पहले जमा; अनुबंध रद्द होते ही स्वतः शुरू।'],['प्रक्रिया की प्रतीक्षा','अनुरोध समीक्षा के लिए कोष के पास है।'],['नियोक्ता विवरण की प्रतीक्षा','नियोक्ता के पास आप पर बकाया बताने के लिए 10 कार्य दिवस हैं।'],['स्वीकृत','भुगतान राशि स्वीकृत हुई।'],['हस्तांतरण जारी','राशि आपके बैंक खाते में भेजी जा रही है।'],['हस्तांतरण लौटा','बैंक ने हस्तांतरण लौटाया; विवरण सुधारना होगा।'],['सुधार की प्रतीक्षा','आपको हस्तांतरण विवरण सुधार कर सत्यापित करना है।'],['भुगतान हुआ','राशि आपके खाते में पहुँच गई।']])+
      T.nt('info','लौटाया गया हस्तांतरण','विवरण सुधार और सत्यापन के बाद बिना सीमा के पुनः प्रयास; हर तीन महीने अनुस्मारक भेजा जाता है।')},
    {k:'अध्याय 8', title:'ओमान के बाहर से प्रवेश', body:
      T.p('प्रस्थान के बाद डिजिटल पहचान उपलब्ध न हो तो कामगार <b>सीमित प्रवेश मार्ग</b> का उपयोग कर सकता है, जो निवास कार्ड की वैधता पर निर्भर नहीं है।')+
      fig('w-ext','विदेश से सीमित प्रवेश')+
      T.st(['सिविल (निवासी) संख्या, फ़ोन नंबर और ईमेल दर्ज करें।','पंजीकृत ईमेल पर <b>5 मिनट</b> के लिए वैध एक-बार का पासवर्ड भेजा जाता है।','सत्र में शेष देखना, हस्तांतरण विवरण अद्यतन करना, भुगतान अनुरोध जमा करना/ट्रैक करना और दस्तावेज़ अपलोड करना शामिल है।'])},
    {k:'अध्याय 9', title:'एजेंट नियुक्त करना', body:
      T.p('कामगार किसी व्यक्ति को एजेंट नियुक्त कर सकता है जो तय अनुमतियों और अवधि में खाते पर कार्य करे; ओमान छोड़ने के बाद यह विशेष रूप से उपयोगी है।')+
      fig('o-del','एजेंटों का प्रबंधन')+
      T.st(['कामगार एजेंट की सिविल संख्या दर्ज कर नाम की पुष्टि करता है।','अनुमतियाँ (देखना, देनदारी भुगतान, भुगतान अनुरोध) और अवधि चुनता है।','प्रमाणित मुख्तारनामा संलग्न करता है; एजेंट के स्वीकार करने पर यह लागू होता है।'])+
      T.nt('info','ओमान के बाहर से','डिजिटल प्रवेश संभव न हो तो ओमानी दूतावास या वाणिज्य दूतावास से प्रमाणित मुख्तारनामे के माध्यम से कोष में पंजीकरण होता है।')},
    {k:'अध्याय 10', title:'अनुरोध और शिकायतें', body:
      T.p('बचतकर्ता प्रणाली के भीतर एक चरण में शिकायत या पूछताछ जमा करता है: विषय चुनना, शिकायत लिखना, और आवश्यक हो तो दस्तावेज़ संलग्न करना। हर शिकायत को ट्रैकिंग नंबर मिलता है।')+
      fig('w-crm','अनुरोध और शिकायतें')+
      T.ul(['श्रेणी जिम्मेदार इकाई और उत्तर की अवधि तय करती है।','बंद होने से पहले कई बार उत्तरों का आदान-प्रदान हो सकता है।','शिकायत केवल कारण सहित निर्णय से बंद होती है और निर्धारित अवधि में फिर खोली जा सकती है।'])},
    {k:'समापन', title:'अक्सर पूछे जाने वाले प्रश्न', body:
      T.qa([['क्या कामगार को पंजीकरण कराना होगा?','नहीं। 60 वर्ष या अधिक आयु वालों सहित सभी स्वतः पंजीकृत होते हैं।'],['क्या अंशदान वेतन से काटा जाता है?','नहीं। पूरे मूल वेतन का 9% नियोक्ता देता है।'],['क्या शेष का कुछ भाग निकाला जा सकता है?','नहीं। आंशिक भुगतान नहीं है; एकमुश्त या किस्तें पूरी राशि देने के तरीके हैं।'],['यदि नियोक्ता ग्रेच्युटी का निर्णय न करे?','«अनुबंध समाप्त होने तक भुगतान स्थगित» स्वतः दर्ज होता है और कामगार को सूचित किया जाता है।'],['यदि नियोक्ता अंशदान देर से चुकाए तो?','आपका शेष, प्रतिफल और भुगतान प्रभावित नहीं होते; बकाया कोष नियोक्ता से वसूलता है।']])}
  ]
};
I18N.hi.optional = {
  label:'वैकल्पिक बचतकर्ता', title:'वैकल्पिक बचतकर्ता मार्गदर्शिका',
  sub:'वैकल्पिक बचत: पंजीकरण, जमा, अधिशेष अंशदान, देनदारियों का भुगतान, भुगतान और निकास।',
  aud:'वैकल्पिक बचत में व्यक्तिगत बचतकर्ता (ओमानी या पात्र गैर-ओमानी)',
  pages:()=>[
    {k:'परिचय', title:'वैकल्पिक बचत का अवलोकन', body:
      T.p('वैकल्पिक बचत निम्न श्रेणियों के 15 वर्ष या अधिक आयु के व्यक्तियों के लिए एक स्वैच्छिक योजना है; निदेशक मंडल अन्य श्रेणियाँ जोड़ सकता है:')+
      T.ul(['सामाजिक बीमा शाखाओं में बीमित ओमानी।','सामाजिक बीमा शाखाओं में अबीमित ओमानी।','गैर-ओमानी कामगार, अनिवार्य स्तर से अधिक बचत के लिए।','अपने कर्मचारियों के लिए जमा करना चाहने वाले नियोक्ता।'])+
      T.kp([['15+','वर्ष, पंजीकरण तिथि पर'],['100','OMR न्यूनतम प्रति जमा'],['36,000','OMR प्रति जमा स्रोत वार्षिक सीमा'],['≥ 2%','न्यूनतम वार्षिक प्रतिफल']])+
      T.h('एकीकृत व्यक्तिगत खाता')+
      T.p('प्रत्येक बचतकर्ता का ओमानी रियाल में एक बहु-स्रोत खाता होता है, जिसमें जमा, प्रतिफल, हस्तांतरित अधिशेष और अन्य प्रत्यक्ष जमा अलग-अलग दिखते हैं।')+
      T.nt('info','जमा करना','जमा एक प्रत्यक्ष लेनदेन है, अनुरोध की आवश्यकता नहीं; राशि एक ही बार में पूरी, ई-भुगतान गेटवे या कोष की स्वीकृत विधि से दी जाती है।')},
    {k:'अध्याय 1', title:'वैकल्पिक बचत में पंजीकरण', body:
      fig('o-reg','पंजीकरण श्रेणी का चयन')+
      T.st(['सिक़ा से प्रवेश कर पहचान सत्यापित करें।','प्रणाली 15 वर्ष की आयु और श्रेणी की शर्तें जाँचती है।','कोष के पास डेटा न हो तो सिविल संख्या और कार्ड समाप्ति तिथि से नागरिक स्थिति से लिया जाता है।','खाता बनता है और कम से कम OMR 100 का <b>प्रारंभिक जमा बिल</b> जारी होता है।','बिल भुगतान के बाद पंजीकरण पूर्ण होता है।'])},
    {k:'अध्याय 2', title:'वैकल्पिक जमा', body:
      fig('o-dep','व्यक्तिगत वैकल्पिक बचत बिल बनाना')+
      T.tb(['नियम','विवरण'],[['न्यूनतम','प्रति जमा OMR 100।'],['भुगतान','पूरी राशि एक ही बार में, ई-भुगतान गेटवे या कोष की स्वीकृत भुगतान विधि से।'],['रद्दीकरण','केवल अदत्त बिल, जिस पर कोई भुगतान जारी न हो।'],['वार्षिक सीमा','प्रत्येक जमा स्रोत के लिए प्रति वर्ष OMR 36,000; नियोक्ता आपके लिए जो जमा करे उसकी सीमा आपकी सीमा से अलग है।']])+
      T.ch([['बिल बना'],['भुगतान की प्रतीक्षा','p'],['भुगतान हुआ','s'],['आवंटित','s'],['रद्द','d']])},
    {k:'अध्याय 3', title:'अधिशेष अंशदान और प्रत्यक्ष जमा', body:
      T.p('यदि किसी ओमानी कामगार का अंशदान वृद्धावस्था, विकलांगता और मृत्यु शाखा की निर्धारित सीमा से अधिक हो, जैसे कई अनुबंधों में, तो अधिशेष मासिक रूप से उसके बचत खाते में भेजा जाता है और अलग स्रोत के रूप में दिखता है।')+
      T.tl([['जनवरी – फ़रवरी','केवल <b>पिछले वर्ष</b> के अधिशेष का भुगतान, एक अनुरोध में, बिना प्रतिफल के माँगा जा सकता है।'],['फ़रवरी के बाद','अधिशेष अपने अलग भाग में रहता है और भुगतान शर्त पूरी होने पर पूरे शेष के साथ प्रतिफल सहित दिया जाता है।']])+
      T.nt('info','अनुरोध की सीमा','अधिशेष पिछले वर्ष उपलब्ध राशि की सीमा में दिया जाता है, और हर वर्ष केवल एक अनुरोध स्वीकार होता है।')+
      T.h('अन्य प्रत्यक्ष जमा')+
      T.ul(['राष्ट्रीयता समाप्त, वापस या रद्द होने पर शुद्ध अंशदान।','पूरक कार्यक्रम रद्द होने पर कामगार का हिस्सा।'])},
    {k:'अध्याय 4', title:'बचत से देनदारियों का भुगतान', body:
      fig('o-obl','वित्तीय देनदारियों का भुगतान')+
      T.st(['प्रणाली देनदारियाँ नियत तिथि, राशि और स्थिति के साथ दिखाती है।','एक या अधिक चुनें; कुल राशि उपलब्ध शेष से अधिक हो तो पुष्टि रोकी जाती है।','पहले वैकल्पिक शेष से, फिर यदि हो तो अनिवार्य शेष से कटौती होती है।'])+
      T.nt('rule','स्वयं भुगतान पर','भुगतान तत्काल होता है, और देनदारी केवल पूरी चुकाई जाती है; शेष अपर्याप्त हो तो अदत्त रहती है।')},
    {k:'अध्याय 4', title:'बकाया देनदारियों की कटौती', body:
      T.p('यदि आप कोष की देनदारियाँ कुछ समय तक न चुकाएँ, तो राशि आपके शेष से काटी जा सकती है; इस स्थिति में उपलब्ध शेष तक देनदारी का कुछ भाग भी काटा जा सकता है, और हर कटौती की सूचना दी जाती है।')+
      fig('o-tx','लेनदेन इतिहास')+
      T.nt('info','कटौती विवरण','«(तिथि) को (देनदारी) के लिए आपके शेष से (राशि) काटी गई», पहले और बाद के शेष तथा लेनदेन संख्या सहित।')},
    {k:'अध्याय 5', title:'बचत भुगतान की शर्तें', body:
      T.p('बचत केवल कानून द्वारा निर्धारित शर्त पूरी होने पर दी जाती है, और तब पूरा हक़दार शेष दिया जाता है।')+
      T.tb(['शर्त','किस पर लागू'],[['रोज़गार समाप्ति और ओमान छोड़ना, या अन्य अनुबंध के बिना 3 महीने से अधिक रहना।','गैर-ओमानी'],['ओमानी बचतकर्ता की सेवा समाप्ति और पेंशन का हक़ (आंशिक स्थायी व्यावसायिक विकलांगता पेंशन को छोड़कर), या पेंशन हानि अनुदान।','ओमानी'],['कम से कम 180 महीने अंशदान या मासिक जमा।','सभी'],['बचतकर्ता की मृत्यु; विधिक उत्तराधिकारियों को।','सभी'],['स्थायी विकलांगता।','सभी']])+
      T.ul(['केवल लागू शर्तें, अपात्रता के कारण सहित, दिखाई जाती हैं।','एकमुश्त या किस्तें पूरी राशि देने के तरीके हैं; शेष पर प्रतिफल जारी रहता है।'])},
    {k:'अध्याय 5', title:'भुगतान अनुरोध जमा करना', body:
      fig('w-disb','बचत भुगतान अनुरोध')+
      T.st(['लागू कारणों में से भुगतान का कारण चुनें।','एकमुश्त या समान किस्तें चुनें।','<b>मलाआ</b> से प्राप्त सक्रिय खातों में से बैंक खाता चुनें।','भुगतान तक अनुरोध ट्रैक करें।'])+
      T.nt('warn','कोई बैंक खाता हाथ से दर्ज नहीं होता','सक्रिय खाता न हो तो पहले बैंक में खाता खोलें, ताकि वह प्रणाली में दिखे।')},
    {k:'अध्याय 6', title:'वैकल्पिक बचत से निकास', body:
      fig('o-exit','वैकल्पिक बचत से निकास')+
      T.st(['प्रणाली वर्तमान शेष (कुल जमा + वितरित प्रतिफल) दिखाती है।','बचतकर्ता स्वीकार करता है कि निकास से नई वैकल्पिक जमा रुक जाती है।','निकास, उसकी तिथि और संदर्भ लेनदेन इतिहास में सहेजे जाते हैं।'])+
      T.nt('info','निकास के बाद','निकास स्क्रीन से कोई बैंक हस्तांतरण नहीं होता; भुगतान अनुरोध जमा करने का अनुस्मारक बनता है। नियमों के अनुसार फिर से जुड़ा जा सकता है।')},
    {k:'अध्याय 7', title:'एजेंट नियुक्त करना', body:
      T.p('बचतकर्ता किसी अन्य व्यक्ति को एजेंट नियुक्त कर सकता है जो निर्धारित अनुमतियों और अवधि में खाते पर कार्य करे।')+
      fig('o-del','एजेंटों का प्रबंधन')+
      T.st(['एजेंट की सिविल संख्या दर्ज कर नाम की पुष्टि करें।','अनुमतियाँ (देखना, जमा, देनदारी, भुगतान अनुरोध) और अवधि चुनें।','नोटरीकृत मुख्तारनामा संलग्न करें; एजेंट की स्वीकृति पर प्रभावी।'])+
      T.nt('tip','रद्दीकरण','प्रधान किसी भी समय तुरंत रद्द कर सकता है।')},
    {k:'अध्याय 8', title:'मृत बचतकर्ता की बचत का उत्तराधिकारियों को भुगतान', body:
      T.p('बचतकर्ता की मृत्यु पर बचत उसके विधिक उत्तराधिकारियों को मिलती है और केवल विधिक उत्तराधिकार प्रमाणपत्र के अनुसार दी जाती है। कोई उत्तराधिकारी, या प्रणाली तक पहुँच रखने वाला कोई भी व्यक्ति, निम्न विवरण के साथ <b>दूसरे की ओर से</b> अनुरोध कर सकता है:')+
      T.tb(['विवरण','आवश्यकता'],[['मृतक की सिविल संख्या और कार्ड समाप्ति तिथि','अनिवार्य'],['विधिक उत्तराधिकार प्रमाणपत्र','अनिवार्य'],['मृत्यु प्रमाणपत्र','वैकल्पिक'],['मृतक से संबंध','अनिवार्य'],['उत्तराधिकारियों की सूची','अनिवार्य']])+
      T.nt('rule','मूल नियम','बचत राशि सक्षम न्यायालय को भेजी जाती है, जो इसे उत्तराधिकारियों में वितरित करता है।')},
    {k:'समापन', title:'अक्सर पूछे जाने वाले प्रश्न', body:
      T.qa([['क्या नियोक्ता बचतकर्ता के लिए जमा कर सकता है?','हाँ, प्रत्येक कामगार के लिए अपनी अलग वार्षिक सीमा के साथ।'],['क्या शेष का कुछ भाग निकाला जा सकता है?','नहीं। अपवाद जनवरी–फ़रवरी में पिछले वर्ष का अधिशेष है।'],['प्रतिफल दर कब घोषित होती है?','अगले वर्ष की पहली तिमाही समाप्त होने से पहले (31 मार्च से पहले)।'],['क्या दिसंबर की जमा पर उसी वर्ष का प्रतिफल मिलता है?','नहीं। हर जमा का प्रभाव अगले महीने से शुरू होता है।'],['क्या जमा पर शुल्क है?','पहले संस्करण में कोष के भुगतान माध्यम कोई शुल्क नहीं लेते।']])}
  ]
};

/* ============================== FILIPINO ============================== */
I18N.tl.worker = {
  label:'Manggagawang Hindi Omani', title:'Gabay para sa Manggagawang Hindi Omani',
  sub:'Mandatory savings: personal account, pagtutol sa nakarehistrong sahod, settlement ng end-of-service gratuity, at pagbabayad ng ipon.',
  aud:'manggagawang hindi Omani na nakarehistro sa mandatory savings',
  pages:()=>[
    {k:'Panimula', title:'Pangkalahatang-ideya ng Mandatory Savings', body:
      T.p('Awtomatikong nirerehistro sa mandatory savings ang lahat ng manggagawang hindi Omani batay sa datos ng kontrata mula sa Ministry of Labour. Ito ang opisyal na kapalit ng end-of-service gratuity ayon sa Artikulo (137) ng Social Protection Law.')+
      T.kp([['9%','ng buong basic wage buwan-buwan, walang ceiling, binabayaran ng employer'],['≥ 2%','minimum na taunang kita'],['OMR','lahat ng halaga sa Omani rial']])+
      T.h('Mga bahagi ng account')+
      T.ul(['<b>Unified personal account:</b> isang account na may maraming pinagmulan bawat saver.','<b>Mandatory contributions:</b> hiwalay na 9% sa buwanang invoice ng employer.','<b>Opening balance:</b> ang gratuity ng nakaraang serbisyo, kung idedeposito ito ng employer.','<b>Optional deposit ng employer:</b> halagang kusang idinedeposito ng employer para sa manggagawa; pag-aari na ito ng manggagawa kapag naidagdag sa account.','<b>Kita sa pamumuhunan:</b> kinakalkula buwan-buwan at ipinapakita nang hiwalay.'])+
      T.nt('info','Leave na walang sahod','Tuloy ang kontribusyon sa panahong ito, at ang employer ang magbabayad nito.')},
    {k:'Kabanata 1', title:'Pag-login sa System', body:
      T.p('Bine-verify ng manggagawa ang kanyang pagkakakilanlan sa pambansang digital identity gateway na <b>Thiqa</b>, at itinatakda ng system ang kanyang role, pahintulot at dashboard.')+
      fig('w-dash','Dashboard ng saver')+
      T.st(['Mag-login sa portal gamit ang Thiqa.','Ipinapakita ng system ang dashboard: balanse, pinakabagong transaksyon at notipikasyon.','Suriin ang mga alerto, gaya ng hindi pa verified na email o desisyon ng employer na naghihintay ng sagot.'])},
    {k:'Kabanata 1', title:'Contact Details at Verification', body:
      T.p('Kinukuha ang email at numero ng telepono mula sa kontrata sa pagbuo ng record. Dapat itong suriin, i-update at i-verify ng manggagawa sa portal.')+
      T.ul(['Nagsisimula ang bawat isa bilang <b>hindi verified</b>; may alerto kung wala o hindi pa verified.','Anumang pagbabago ay ibinabalik ang field sa hindi verified hanggang ma-verify muli.','Kapag verified na, hindi na ito papalitan ng mga susunod na update sa kontrata; aabisuhan ka kung may pagkakaiba.','Inaabisuhan ka sa bawat pagbabago; kung i-report mo ang pagbabagong hindi mo ginawa, agad na ifi-freeze ang account.'])+
      T.nt('warn','Bago umalis ng Oman','Kailangang verified ang email at telepono para magamit ang limitadong login mula sa labas ng Oman.')+
      T.nt('tip','Telepono sa Civil Status','I-update ang iyong numero sa Civil Status Directorate para matanggap ang mga abiso at verification code.')},
    {k:'Kabanata 2', title:'Unified Personal Account', body:
      T.p('Ipinapakita ng account screen ang kabuuang balanse, mga pinagmulan nito, petsa ng pagpaparehistro at pinakabagong transaksyon sa iisang tanaw.')+
      fig('w-account','Detalye ng account at pinagmulan ng balanse')+
      T.nt('info','Paano kinakalkula ang kita','Kinakalkula ang kita ng bawat buwan sa opening balance ng buwang iyon; ang epekto ng transaksyon ay sa susunod na buwan. Hangga’t hindi aprubado ang taunang rate, 2% ang ginagamit.')+
      T.nt('rule','Privacy','Hindi nakikita ng employer ang kita sa pamumuhunan o ang sariling deposito ng manggagawa.')},
    {k:'Kabanata 3', title:'Pagsusuri ng Kontrata Bago ang Launch', body:
      T.p('Bago ang launch, makikita ng manggagawa ang datos ng kontrata, lalo na ang <b>basic wage at ang petsa nito</b>.')+
      fig('w-pl','Screen ng datos ng kontrata')+
      T.st(['Kumpirmahin na tama ang basic wage at petsa; itatala ito at aabisuhan ang employer.','O hilingin sa employer na suriin ito, ilagay ang tamang sahod at petsa kasama ang dokumento.','Subaybayan ang sagot sa screen na «Aking mga kahilingan sa employer».'])+
      T.nt('tip','Takdang panahon','Bukas ang pagsusuri at pagwawasto hanggang 01/07/2027.')},
    {k:'Kabanata 4', title:'Pagtutol sa Nakarehistrong Sahod', body:
      T.p('Inaabisuhan ang manggagawa sa basic wage na nakarehistro sa Fund at sa anumang pagbabago, at maaari siyang tumutol sa loob ng <b>90 araw</b> mula sa pagrehistro o pagbabago.')+
      fig('w-obj','Nakarehistrong basic wage at pagtutol')+
      T.st(['Ilagay ang <b>tamang basic wage</b> at <b>petsa ng pagsisimula nito</b>.','Maglakip ng dokumento, gaya ng kontrata o payslip.','Isumite ang pagtutol; agad na aabisuhan ang employer.'])},
    {k:'Kabanata 4', title:'Proseso at Takdang Panahon ng Pagtutol', body:
      T.tl([['30 araw','Tatanggapin, tatanggihan, o babaguhin ng employer ang sahod at/o petsa, may dokumento. Kung walang sagot, <b>awtomatikong aprubado</b> ang sahod sa pagtutol.'],['7 araw','Kukumpirmahin ng manggagawa ang pagbabago o babaguhin ito <b>sa huling pagkakataon</b>. Kung walang sagot, aprubado ang pagbabago ng employer.'],['7 araw','Sasagot ang employer sa huling halaga: kung tinanggap o walang sagot, aprubado; kung tinanggihan, ididirekta ang manggagawa sa labour complaint.']])+
      T.h('Kung tinanggihan')+
      T.p('Gagabayan ang manggagawa na magsampa ng labour complaint sa Ministry of Labour sa kategoryang <b>Employment contract complaints</b>, uri <b>Maling basic wage sa kontrata</b>. Maaaring i-update ang kahilingan sa resulta o hatol ng korte at ipasa sa Fund para suriin.')+
      T.h('Mga status')+
      T.ch([['Naisumite'],['Naghihintay ng sagot','p'],['Tinanggap ng employer','s'],['Awtomatikong aprubado','s'],['Binago ng employer','p'],['Tinanggihan ng employer','d'],['Naghihintay ng resulta ng reklamo','p'],['Sarado']])},
    {k:'Kabanata 5', title:'End-of-Service Gratuity ng Nakaraang Serbisyo', body:
      T.p('Sa <b>Hulyo 2027</b>, itatala ng employer ang ginawa sa gratuity para sa serbisyo bago nagsimula ang system, at aabisuhan ang manggagawa sa desisyon at dokumento nito.')+
      fig('w-eos','Abiso ng end-of-service settlement')},
    {k:'Kabanata 5', title:'Mga Opsyon sa Settlement at Sagot ng Manggagawa', body:
      T.p('Ang desisyon ng employer ay isa sa tatlong ito:')+
      T.cd([['Paglipat sa bank account','Direktang inilipat ang halaga sa bank account ng manggagawa, kaya hindi ito makikita sa Savings System.'],['Deposito sa Savings System','Babayaran ng employer ang halaga sa Fund, at lalabas ito sa account ng manggagawa bilang <b>opening balance</b> na kikita mula sa buwan pagkatapos ng deposito.'],['Ipinagpaliban ang bayad','Hanggang matapos ang kontrata; awtomatiko kung walang desisyon.',1]])+
      T.nt('rule','Para sa dokumentasyon lamang','Kinukumpirma ng manggagawa ang desisyon o sinasabing mali ito, at hiwalay na sumasagot sa annual-settlement declaration. Walang epekto ang sagot.')},
    {k:'Kabanata 6', title:'Detalye ng International Transfer', body:
      T.p('Pangunahing sa lokal na bank account ang bayad; para lamang sa eksepsiyonal na kaso ang paglipat sa ibang bansa.')+
      fig('w-intl','Detalye ng international transfer')+
      T.tb(['Grupo','Detalye'],[['Benepisyaryo','Pangalan sa Latin letters gaya ng sa pasaporte, numero ng pasaporte, nasyonalidad, address, telepono, email.'],['Bangko at account','Bansa, bangko, SWIFT, routing code kung kailangan, account number o IBAN, currency.']])+
      T.nt('rule','Account sa sariling pangalan','Hindi ililipat sa account ng ibang tao; bawat pagbabago ay kailangang i-verify.')},
    {k:'Kabanata 7', title:'Kailan Maaaring Ibayad ang Ipon', body:
      T.p('May karapatan sa bayad ang manggagawa kapag natugunan ang isa sa mga kondisyong ito, at buong balanse ang ibabayad:')+
      T.tb(['Kondisyon','Paliwanag'],[['Pagtatapos ng trabaho','<b>Cancelled</b> ang status ng kontrata sa Ministry of Labour, at umalis sa Oman, o nanatili nang mahigit 3 buwan nang walang ibang kontrata.'],['Panahon ng kontribusyon','Kontribusyon nang hindi bababa sa 180 buwan.'],['Permanenteng kapansanan','Napatunayang permanenteng kapansanan ng manggagawa.'],['Pagkamatay','Ibabayad ang ipon sa mga legal na tagapagmana.']])+
      T.nt('rule','Huling bayad ng employer','Hindi kailanman ibabawas sa iyong bayad ang kontribusyong hindi binayaran ng employer; matatanggap mo ang buong halaga, at sisingilin ng Fund ang employer.')+
      T.nt('info','Takdang panahon','Mawawala ang karapatang maghabol limang taon matapos ang petsa ng karapatan.')},
    {k:'Kabanata 7', title:'Paghiling ng Bayad ng Ipon', body:
      T.p('Kapag natapos ang ugnayan sa trabaho (status <b>Cancelled</b> sa Ministry of Labour), magsusumite ang manggagawa ng kahilingan sa isa sa dalawang paraan:')+
      fig('w-disb','Screen ng kahilingan sa bayad')+
      T.cd([['Paraan 1: Pag-alis sa Oman','Isinusumite bago umalis at sine-save bilang <b>draft</b> na hindi na mababago; awtomatikong magsisimula kapag na-cancel ang kontrata.'],['Paraan 2: Pananatili sa Oman','Sa ibang visa, mahigit 3 buwan matapos ang cancellation, at walang ibang kontrata.']])},
    {k:'Kabanata 7', title:'Pagproseso at mga Status ng Bayad', body:
      T.fl([['fa-file-signature','Kahilingan'],['fa-building','Pahayag ng employer'],['fa-scale-balanced','Settlement'],['fa-user-check','Pag-apruba'],['fa-money-bill-transfer','Paglipat']])+
      T.ul(['Unang ipinapasa sa employer, na may 10 araw ng trabaho para ipahayag ang utang ng manggagawa.','<b>Kailangan</b> ang settlement ng mga obligasyon bago magbayad.','Ang system ang nagkakalkula ng halaga; hindi ito maaaring baguhin ng manggagawa.'])+
      T.nt('warn','Pagkilala sa exchange rate','Tatanggapin lamang ang kahilingan kapag kinilala ng manggagawa na ang exchange rate at bayarin ay itatakda sa aktwal na paglipat. Saver ang sasagot sa bayarin at diperensya.')},
    {k:'Kabanata 7', title:'Mga Status ng Kahilingan sa Bayad', body:
      T.p('Sinusubaybayan ng manggagawa ang kahilingan sa screen ng bayad. Ang kahulugan ng bawat status:')+
      T.tb(['Status','Kahulugan'],[['Draft','Isinumite bago umalis; awtomatikong magsisimula kapag na-cancel ang kontrata.'],['Naghihintay ng proseso','Nasa Fund ang kahilingan para suriin.'],['Naghihintay sa employer','May 10 araw ng trabaho ang employer para ipahayag ang utang mo.'],['Aprubado','Naaprubahan ang halaga ng bayad.'],['Inililipat','Inililipat ang halaga sa iyong bank account.'],['Ibinalik ang transfer','Ibinalik ng bangko ang transfer; kailangang itama ang detalye.'],['Naghihintay ng pagwawasto','Kailangan mong itama at i-verify ang detalye ng transfer.'],['Nabayaran','Nakarating na ang halaga sa iyong account.']])+
      T.nt('info','Ibinalik na transfer','Uulitin pagkatapos maitama at ma-verify ang detalye, walang limitasyon; may paalala tuwing tatlong buwan.')},
    {k:'Kabanata 8', title:'Pag-login Mula sa Labas ng Oman', body:
      T.p('Kung wala na ang digital identity pagkaalis, may <b>limitadong login</b> na hindi nakadepende sa bisa ng residence card.')+
      fig('w-ext','Limitadong login mula sa labas ng Oman')+
      T.st(['Ilagay ang civil (resident) number, telepono at email.','Magpapadala ng one-time password sa nakarehistrong email, valid sa loob ng <b>5 minuto</b>.','Limitado ang session sa: pagtingin ng balanse, pag-update ng transfer details, pagsumite at pagsubaybay ng kahilingan, at pag-upload ng dokumento.'])},
    {k:'Kabanata 9', title:'Pagtatalaga ng Ahente', body:
      T.p('Maaaring magtalaga ng ahente para kumilos sa account ayon sa itinakdang pahintulot at panahon; kapaki-pakinabang ito pagkaalis sa Oman.')+
      fig('o-del','Pamamahala ng mga ahente')+
      T.st(['Ilagay ang civil number ng ahente at kumpirmahin ang pangalan.','Piliin ang pahintulot (pagtingin, pagbabayad ng obligasyon, kahilingan sa bayad) at panahon.','Ilakip ang notarised na power of attorney; epektibo ito kapag tinanggap ng ahente.'])+
      T.nt('info','Mula sa labas ng Oman','Kung hindi makapag-login, irerehistro ito sa Fund gamit ang power of attorney na pinatunayan ng embahada o konsulado ng Oman.')},
    {k:'Kabanata 10', title:'Mga Kahilingan at Reklamo', body:
      T.p('Nagsusumite ang saver ng reklamo o tanong sa loob ng system sa isang hakbang: piliin ang paksa, isulat ang reklamo, at maglakip ng dokumento kung kailangan. May tracking number ang bawat reklamo.')+
      fig('w-crm','Mga kahilingan at reklamo')+
      T.ul(['Itinatakda ng kategorya ang responsableng unit at oras ng sagot.','Maaaring magpalitan ng sagot nang higit sa isang beses.','Isinasara lamang sa may-dahilang desisyon at maaaring buksan muli sa takdang panahon.'])},
    {k:'Pagtatapos', title:'Mga Madalas Itanong', body:
      T.qa([['Kailangan bang magparehistro ang manggagawa?','Hindi. Awtomatikong nirerehistro ang lahat, kasama ang 60 taong gulang pataas.'],['Ibinabawas ba sa sahod ang kontribusyon?','Hindi. Ang employer ang nagbabayad ng 9% ng buong basic wage.'],['Maaari bang kunin ang bahagi ng balanse?','Hindi. Walang partial na bayad; ang lump sum o hulugan ay paraan ng pagbabayad ng buong halaga.'],['Paano kung walang desisyon ang employer sa gratuity?','Awtomatikong itatala ang «Ipinagpaliban ang bayad hanggang matapos ang kontrata», at aabisuhan ang manggagawa.'],['Paano kung huli ang bayad ng employer?','Hindi apektado ang iyong balanse, kita at bayad; sisingilin ng Fund ang employer.']])}
  ]
};
I18N.tl.optional = {
  label:'Optional Saver', title:'Gabay para sa Optional Saver',
  sub:'Optional savings: pagpaparehistro, deposito, contribution surplus, pagbabayad ng obligasyon, bayad at paglabas.',
  aud:'indibidwal na saver (Omani o kwalipikadong hindi Omani) sa optional savings',
  pages:()=>[
    {k:'Panimula', title:'Pangkalahatang-ideya ng Optional Savings', body:
      T.p('Ang optional savings ay boluntaryong plano para sa may edad 15 pataas mula sa mga kategoryang ito; maaaring magdagdag ng kategorya ang Board of Directors:')+
      T.ul(['Omani na insured sa social insurance.','Omani na hindi insured sa social insurance.','Hindi Omaning manggagawa, para sa ipon na lampas sa mandatory.','Employer na gustong magdeposito para sa mga empleyado.'])+
      T.kp([['15+','taon sa petsa ng pagpaparehistro'],['100','OMR minimum bawat deposito'],['36,000','OMR taunang limit bawat pinagmulan'],['≥ 2%','minimum na taunang kita']])+
      T.h('Unified personal account')+
      T.p('May isang account sa Omani rial ang bawat saver, na pinagsasama ang deposito, kita, inilipat na surplus at iba pang direktang deposito, na ipinapakita nang hiwalay.')+
      T.nt('info','Pagdedeposito','Direktang transaksyon ang deposito at walang kahilingan; isang beses itong babayaran nang buo sa e-payment gateway o aprubadong paraan ng Fund.')},
    {k:'Kabanata 1', title:'Pagpaparehistro sa Optional Savings', body:
      fig('o-reg','Pagpili ng kategorya')+
      T.st(['Mag-login at mag-verify sa Thiqa.','Sinusuri ng system ang edad (15 pataas) at kondisyon ng kategorya.','Kung walang datos sa Fund, kinukuha ito sa Civil Status gamit ang civil number at expiry ng card.','Gagawin ang account at maglalabas ng <b>initial deposit invoice</b> na hindi bababa sa OMR 100.','Kumpleto ang pagpaparehistro kapag nabayaran ang invoice.'])},
    {k:'Kabanata 2', title:'Optional Deposits', body:
      fig('o-dep','Paggawa ng indibidwal na invoice')+
      T.tb(['Patakaran','Detalye'],[['Minimum','OMR 100 bawat deposito.'],['Pagbabayad','Isang bayad ng buong halaga, sa e-payment gateway o aprubadong paraan ng bayad ng Fund.'],['Pagkansela','Para lamang sa hindi bayad na invoice na walang kasalukuyang bayad.'],['Taunang limit','OMR 36,000 bawat taon sa bawat pinagmulan ng deposito; may sariling limit ang idinedeposito ng employer para sa iyo.']])+
      T.ch([['Ginawa'],['Naghihintay ng bayad','p'],['Bayad na','s'],['Nailaan','s'],['Kinansela','d']])},
    {k:'Kabanata 3', title:'Contribution Surplus at Direktang Deposito', body:
      T.p('Kapag lumampas ang kontribusyon ng Omani sa itinakdang limit ng old-age, disability at death branch, gaya ng may maraming kontrata, buwan-buwang inililipat ang surplus sa kanyang savings account bilang hiwalay na pinagmulan.')+
      T.tl([['Enero – Pebrero','Ang surplus ng <b>nakaraang taon</b> lamang ang maaaring hilingin, sa isang kahilingan, walang kita.'],['Pagkatapos ng Pebrero','Mananatili ito sa sariling bahagi at ibabayad kasama ng buong balanse, may kita, kapag natugunan ang kondisyon.']])+
      T.nt('info','Limit ng kahilingan','Ibabayad ang surplus hanggang sa halagang available sa iyo sa nakaraang taon, at isang kahilingan lamang bawat taon.')+
      T.h('Iba pang direktang deposito')+
      T.ul(['Net na kontribusyon kapag nawala o binawi ang nasyonalidad.','Bahagi ng manggagawa sa supplementary programme kapag kinansela.'])},
    {k:'Kabanata 4', title:'Pagbabayad ng Obligasyon Mula sa Ipon', body:
      fig('o-obl','Pagbabayad ng obligasyon')+
      T.st(['Ipinapakita ang obligasyon na may due date, halaga at status.','Pumili ng isa o higit pa; haharangin kung lampas sa balanse.','Ibabawas muna sa optional balance, saka sa mandatory balance kung mayroon.'])+
      T.nt('rule','Kapag ikaw ang nagbayad','Agaran ang bayad, at babayaran lamang nang buo; kung kulang ang balanse, mananatiling hindi bayad.')},
    {k:'Kabanata 4', title:'Pagbabawas ng Overdue na Obligasyon', body:
      T.p('Kung matagal kang hindi nakabayad ng obligasyon sa Fund, maaaring ibawas ito sa iyong balanse; maaari ring ibawas ang bahagi lamang hanggang sa available na balanse, at aabisuhan ka sa bawat bawas.')+
      fig('o-tx','Kasaysayan ng transaksyon')+
      T.nt('info','Pahayag ng bawas','«Ibinawas ang (halaga) sa iyong balanse noong (petsa) para sa (obligasyon)», kasama ang balanse bago at pagkatapos at numero ng transaksyon.')},
    {k:'Kabanata 5', title:'Mga Kondisyon sa Pagbabayad ng Ipon', body:
      T.p('Binabayaran lamang ang ipon kapag natugunan ang kondisyong itinakda ng batas, at buong balanse ang ibinabayad.')+
      T.tb(['Kondisyon','Para kanino'],[['Pagtatapos ng trabaho at pag-alis sa Oman, o pananatili nang mahigit 3 buwan nang walang ibang kontrata.','Hindi Omani'],['Pagtatapos ng serbisyo ng Omani na may pensyon (maliban sa partial permanent occupational disability pension), o loss-of-pension grant.','Omani'],['Kontribusyon o buwanang deposito nang hindi bababa sa 180 buwan.','Lahat'],['Pagkamatay ng saver; ibabayad sa mga legal na tagapagmana.','Lahat'],['Permanenteng kapansanan.','Lahat']])+
      T.ul(['Ang mga naaangkop na kondisyon lamang ang ipinapakita, kasama ang dahilan kung hindi kwalipikado.','Ang lump sum o hulugan ay paraan ng pagbabayad ng buong halaga; tuloy ang kita sa natitira.'])},
    {k:'Kabanata 5', title:'Pagsumite ng Kahilingan sa Bayad', body:
      fig('w-disb','Kahilingan sa bayad ng ipon')+
      T.st(['Piliin ang dahilan mula sa mga naaangkop.','Piliin ang lump sum o pantay na hulugan.','Piliin ang bank account mula sa aktibong account na nakuha sa <b>Mala’a</b>.','Subaybayan hanggang mabayaran.'])+
      T.nt('warn','Walang manual na bank account','Kung walang aktibong account, magbukas muna sa bangko para lumabas ito sa system.')},
    {k:'Kabanata 6', title:'Paglabas sa Optional Savings', body:
      fig('o-exit','Paglabas sa optional savings')+
      T.st(['Ipinapakita ang kasalukuyang balanse (deposito + kita).','Kinikilala ng saver na titigil ang bagong deposito.','Itinatala ang paglabas, petsa at reference sa kasaysayan.'])+
      T.nt('info','Pagkatapos lumabas','Walang bank transfer mula sa screen; gagawa ng paalala na magsumite ng kahilingan sa bayad. Maaaring sumali muli ayon sa patakaran.')},
    {k:'Kabanata 7', title:'Pagtatalaga ng Ahente', body:
      T.p('Maaaring magtalaga ang saver ng ibang tao bilang ahente na kikilos sa account ayon sa pahintulot at panahong itinakda.')+
      fig('o-del','Pamamahala ng mga ahente')+
      T.st(['Ilagay ang civil number ng ahente at kumpirmahin ang pangalan.','Piliin ang pahintulot (tingnan, magdeposito, magbayad, humiling ng bayad) at panahon.','Ilakip ang notaryadong power of attorney; magkakabisa kapag tinanggap ng ahente.'])+
      T.nt('tip','Pagkansela','Maaaring kanselahin anumang oras, agad-agad.')},
    {k:'Kabanata 8', title:'Bayad ng Ipon ng Namatay na Saver sa mga Tagapagmana', body:
      T.p('Kapag namatay ang saver, mapupunta ang ipon sa mga legal na tagapagmana at ibabayad lamang batay sa legal na dokumento ng mana. Maaaring magsumite <b>para sa iba</b> ang isang tagapagmana o sinumang may access, gamit ang mga detalyeng ito:')+
      T.tb(['Detalye','Kailangan'],[['Civil number ng namatay at expiry ng card','Kailangan'],['Legal na dokumento ng mana','Kailangan'],['Death certificate','Opsyonal'],['Relasyon sa namatay','Kailangan'],['Talaan ng mga tagapagmana','Kailangan']])+
      T.nt('rule','Pangunahing patakaran','Ililipat ang ipon sa kinauukulang korte, na siyang hahati nito sa mga tagapagmana.')},
    {k:'Pagtatapos', title:'Mga Madalas Itanong', body:
      T.qa([['Maaari bang magdeposito ang employer para sa saver?','Oo, na may sariling taunang limit bawat manggagawa.'],['Maaari bang kunin ang bahagi ng balanse?','Hindi. Eksepsiyon ang surplus ng nakaraang taon sa Enero at Pebrero.'],['Kailan inaanunsyo ang rate ng kita?','Bago matapos ang unang quarter ng susunod na taon (bago ang 31 Marso).'],['May kita ba ang deposito ng Disyembre sa taong iyon?','Wala. Ang bawat deposito ay may epekto sa susunod na buwan.'],['May bayad ba ang pagdeposito?','Walang singil ang mga payment channel ng Fund sa unang release.']])}
  ]
};
