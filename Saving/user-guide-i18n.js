/* =====================================================================
   ترجمات دليل العامل غير العماني ودليل المدخر الاختياري والأسئلة الشائعة (الأسئلة العامة وأسئلة العامل)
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
      T.tb(['Condition','Applies to'],[['End of employment and leaving Oman, or staying more than 3 months without another employment contract.','Non-Omanis'],['End of service of an Omani saver with a pension (except a partial permanent occupational disability pension), or a lump-sum compensation.','Omanis'],['Contributions or monthly deposits for at least 180 months.','All'],['Death of the saver; paid to the legal heirs.','All'],['Permanent disability.','All']])+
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
      T.tb(['شرط','کس پر لاگو'],[['ملازمت کا خاتمہ اور عمان چھوڑنا، یا کسی دوسرے معاہدے کے بغیر 3 ماہ سے زیادہ وہاں رہنا۔','غیر عمانی'],['عمانی بچت کنندہ کی خدمت کا اختتام اور پنشن کا حق (جزوی مستقل پیشہ ورانہ معذوری پنشن کے سوا)، یا یکمشت معاوضہ۔','عمانی'],['کم از کم 180 ماہ تک اشتراکات یا ماہانہ جمع رقوم۔','سب'],['بچت کنندہ کی وفات؛ شرعی ورثاء کو ادائیگی۔','سب'],['مستقل معذوری۔','سب']])+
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
      T.tb(['വ്യവസ്ഥ','ബാധകം'],[['തൊഴിൽ അവസാനിച്ച് ഒമാൻ വിടൽ, അല്ലെങ്കിൽ മറ്റൊരു കരാറില്ലാതെ 3 മാസത്തിലധികം തുടരൽ.','ഒമാനി അല്ലാത്തവർ'],['ഒമാനി സേവറുടെ സേവനം അവസാനിച്ച് പെൻഷൻ (ഭാഗിക സ്ഥിര തൊഴിൽ വൈകല്യ പെൻഷൻ ഒഴികെ) അല്ലെങ്കിൽ ഒറ്റത്തവണ നഷ്ടപരിഹാരം.','ഒമാനികൾ'],['കുറഞ്ഞത് 180 മാസം വിഹിതം/നിക്ഷേപം.','എല്ലാവരും'],['സേവറുടെ മരണം; നിയമപരമായ അവകാശികൾക്ക്.','എല്ലാവരും'],['സ്ഥിര വൈകല്യം.','എല്ലാവരും']])+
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
      T.tb(['शर्त','किस पर लागू'],[['रोज़गार समाप्ति और ओमान छोड़ना, या अन्य अनुबंध के बिना 3 महीने से अधिक रहना।','गैर-ओमानी'],['ओमानी बचतकर्ता की सेवा समाप्ति और पेंशन का हक़ (आंशिक स्थायी व्यावसायिक विकलांगता पेंशन को छोड़कर), या एकमुश्त मुआवज़ा।','ओमानी'],['कम से कम 180 महीने अंशदान या मासिक जमा।','सभी'],['बचतकर्ता की मृत्यु; विधिक उत्तराधिकारियों को।','सभी'],['स्थायी विकलांगता।','सभी']])+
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
      T.tb(['Kondisyon','Para kanino'],[['Pagtatapos ng trabaho at pag-alis sa Oman, o pananatili nang mahigit 3 buwan nang walang ibang kontrata.','Hindi Omani'],['Pagtatapos ng serbisyo ng Omani na may pensyon (maliban sa partial permanent occupational disability pension), o lump-sum compensation.','Omani'],['Kontribusyon o buwanang deposito nang hindi bababa sa 180 buwan.','Lahat'],['Pagkamatay ng saver; ibabayad sa mga legal na tagapagmana.','Lahat'],['Permanenteng kapansanan.','Lahat']])+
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

/* ============================== FAQ — ENGLISH ============================== */
I18N.en.faq = {
  label:'FAQ', title:'Savings System — Frequently Asked Questions',
  sub:'Short answers to the most common questions: general questions, non-Omani workers, and optional savings.',
  aud:'non-Omani workers',
  about:'This guide brings together the questions most often asked about the Savings System, with short answers, grouped into general questions, questions from non-Omani workers, and optional savings, which is open to Omanis, non-Omani workers and employers. Employer questions are available in the Arabic edition. For full steps and screens, see the Non-Omani Worker Guide.',
  pages:()=>[
    {ch:'General questions', k:'General questions', title:'About the Savings System', body:
      T.qa([
        ['What is the Savings System?','A system of the Social Protection Fund, established under the Social Protection Law. It manages mandatory savings for non-Omani workers and optional savings for eligible groups, and invests the savings for their owners.'],
        ['Who is a saver?','Anyone who participates in the Savings System, whether on a mandatory or optional basis.'],
        ['What is the difference between mandatory and optional savings?','Mandatory savings apply automatically to all non-Omani workers, with a monthly contribution paid by the employer. Optional savings are voluntary: you join by request and deposit what you wish within the set limits.'],
        ['Does the system replace the end-of-service gratuity?','Yes, for non-Omani workers, for the period of service after the system starts. For the earlier period, the employer decides what to do for each worker.'],
        ['When does the system start?','The awareness campaign starts in December 2026. Employers and workers review wage data until 01/07/2027, and employers record their decisions on the previous gratuity during July 2027.']])
    },
    {ch:'General questions', k:'General questions', title:'Your account and returns', body:
      T.qa([
        ['What is the unified personal account?','One account per saver that holds all contributions, deposits and returns, with each source shown separately.'],
        ['In which currency are savings kept?','All amounts in the account are in Omani rials.'],
        ['Are my savings invested?','Yes. The Fund invests the system’s money, and the net return is shared among savers’ accounts.'],
        ['Is there a minimum return?','Yes. The return is not less than 2% a year, for each year separately.'],
        ['Are there fees on deposits?','No fees are charged on amounts deposited. For an international transfer at payout, you pay the transfer fees and exchange-rate differences.']])
    },
    {ch:'General questions', k:'General questions', title:'Calculating and announcing the return', body:
      T.qa([
        ['How and when is the return calculated?','Every month, on the balance at the start of the month, and it is added to the balance. A deposit starts earning from the following month, so a December deposit earns nothing for that same year.'],
        ['When is the return rate announced?','Before 31 March of the following year. Until then the return is calculated at the 2% minimum; if a higher rate is approved, it is recalculated.'],
        ['How is the annual return rate set?','Based on the actual or estimated return on investing the system’s money and the 2% minimum, after deducting administrative and operating expenses and reserves.'],
        ['What if my savings are paid before the return rate is announced?','The return for the period not yet announced is calculated at the 2% minimum, and it is not recalculated after the announcement.']])
    },
    {ch:'General questions', k:'General questions', title:'Payout methods and official information', body:
      T.qa([
        ['How can savings be paid out?','At your request: in one payment or in instalments. The remaining balance keeps earning a return until it is used up.'],
        ['How are instalments paid?','You set the number of instalments in advance. The approved amount is divided equally among them, the first instalment is paid in the month after approval, and no instalment may be below the approved monthly minimum.'],
        ['Can other payout cases be added?','Yes. The Fund’s Board may add or change payout cases by a decision that sets out their basis and rules.'],
        ['Where can I find official information about the system?','Through the official channels of the Social Protection Fund and the awareness material it approves.']])
    },
    {ch:'General questions', k:'General questions', title:'Access and services', body:
      T.qa([
        ['How do I log in?','Through the digital identity gateway <b>Thiqa</b>. The system then shows the dashboard and services for your category.'],
        ['In which languages are services available?','Arabic and English, and screens can be shown in other languages. The worker guide, the optional saver guide and this FAQ are available in several languages.'],
        ['Will I receive notifications?','Yes. You are notified of every movement on your balance and of any change that affects how it is calculated.'],
        ['Can I appoint someone to act for me?','Yes. You choose the permissions and the period and attach an official certified power of attorney. It takes effect once the person accepts, and you can cancel it at any time.'],
        ['How do I make a complaint or enquiry?','Inside the system: choose the subject, write your complaint and attach a document if needed. You get a reference number to follow it up.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Registration and contributions', body:
      T.qa([
        ['Do I need to register myself?','No. All non-Omani workers are registered automatically from their employment contract data at the Ministry of Labour.'],
        ['Is the contribution deducted from my salary?','No. The contribution is 9% of your full basic wage and is paid by the employer alone.'],
        ['Is there a cap on the wage used for the contribution?','No. It is calculated on the full basic wage, with no cap.'],
        ['I am 60 or older. Am I covered?','Yes. You are registered in savings and your contribution is calculated.'],
        ['Does the contribution continue during unpaid leave?','Yes, and the employer pays it.'],
        ['When does the contribution stop?','When your status in the Ministry of Labour system becomes inactive, for example when the contract ends or you leave work. That month is calculated by the days you worked.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Registration and crediting contributions', body:
      T.qa([
        ['Am I registered if I am registered in a social insurance branch?','Yes. A non-Omani worker in Oman is counted as registered in the Savings System once registered in any social insurance branch.'],
        ['What if my employer did not register me on time?','The Fund may register you retroactively once it is proven you were not registered, but not before the date the system started.'],
        ['When are contributions added to my account?','After your employer pays and settles the monthly invoice. They earn a return from the month after they are added.'],
        ['Is the contribution calculated on the gross wage?','No. It is calculated on the basic wage only, without allowances.'],
        ['Are my savings paid if I move to a new employment contract?','No. Your account continues, and the end of the previous contract does not trigger payout while you are tied to another contract when you apply.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Your registered wage', body:
      T.qa([
        ['How do I know my registered wage?','Your account shows your basic wage and the date you started receiving it, as received from the Ministry of Labour. You are notified of any change.'],
        ['What if the wage is wrong before launch?','Until 01/07/2027 you can confirm the data, or ask your employer to review it by entering the correct wage and date with a supporting document.'],
        ['How do I object to the wage after that?','Within <b>90 days</b> of the wage being registered or changed: enter the correct wage and start date and attach proof, such as your contract or payslip.'],
        ['What if my employer does not reply?','The employer has 30 days to reply. If it does not, the wage in your objection is approved.'],
        ['What if my employer rejects my objection?','The system tells you how to file a labour complaint with the Ministry of Labour. You can later update your request with the result of the complaint or a court ruling.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Gratuity for previous service', body:
      T.qa([
        ['What happens to my gratuity for the period before the system?','During July 2027 your employer chooses one action for it, and you are notified of the decision and its supporting document.'],
        ['What are the possible actions?','Transfer the amount to your bank account, deposit it in your savings account, or postpone payment until your contract ends.'],
        ['What if my employer makes no decision?','Postponing payment until the contract ends is applied automatically, and you are notified.'],
        ['If the gratuity is deposited in my account, does it earn a return?','Yes. It appears as an opening balance and earns a return from the month after it is deposited.'],
        ['What if I think the decision is wrong?','You can record that it is not correct, for documentation only; this does not change the decision. For your labour rights, contact the competent authorities.'],
        ['Can I see the estimated gratuity amount?','Yes. The system shows it, with the service period counted and the last registered basic wage.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Your employer and your account', body:
      T.qa([
        ['What if my employer pays contributions late?','Your balance, your return and your payout are not affected. The Fund collects the late amount from the employer.'],
        ['Can my employer see my balance?','No. The employer sees only what it deposited itself, not your returns or your own deposits.'],
        ['What happens to my account if I move to another employer?','Your account and balance stay as they are, and the new employer starts paying your contribution from the date you join.'],
        ['Can my employer deposit extra amounts for me?','Yes, and the amount becomes yours once it is added to your account.'],
        ['Can I save extra amounts myself?','Yes, through optional savings, with a minimum of 100 OMR per deposit.'],
        ['Why must I verify my email and phone number?','To receive notifications and verification codes, and because they are required to log in from outside Oman after you leave.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Payout of savings', body:
      T.qa([
        ['When am I entitled to receive my savings?','When your employment ends and you leave Oman, or stay more than 3 months without another contract; after 180 months of contributions; on permanent disability; or on death.'],
        ['Should I apply before leaving?','Yes, it is best to apply a while before you leave. The request is saved as a draft and starts automatically when the contract is cancelled.'],
        ['Can I withdraw part of my balance?','No. The full balance due is paid, in one payment or in instalments, and the remainder keeps earning a return.'],
        ['Can my employer’s claims be deducted from my savings?','Your employer is asked, within 10 working days, to state any amounts it is owed by you, with proof. The Fund decides the settlement with a reasoned decision.'],
        ['Do I enter the payout amount myself?','No. The system calculates it after settlement, and you can follow the request until payment.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Transfers and access from abroad', body:
      T.qa([
        ['To which account are my savings transferred?','To your active local bank account, which is retrieved electronically and is never entered by hand.'],
        ['Can the money go to an account outside Oman?','Yes, in exceptional cases, and only to an account in your own name. You pay the transfer fees and exchange-rate differences.'],
        ['What if the bank returns the transfer?','You are notified to correct your transfer details, and the transfer is made again once they are corrected and verified.'],
        ['How do I access my account after leaving?','Through a limited login: your civil number, phone and email, and a one-time code sent to your email, valid for 5 minutes.'],
        ['What can I do from abroad?','View your balance, update transfer details, submit and follow a payout request, and upload documents.'],
        ['Can I appoint someone in Oman to act for me?','Yes, inside the system, or with a power of attorney certified by an Omani embassy or consulate if digital access is not possible.']])
    },
    {ch:'Non-Omani worker', k:'Non-Omani worker', title:'Death, disability and time limit', body:
      T.qa([
        ['What happens to my savings if I die?','They form part of the estate for the legal heirs. The amount is transferred to the competent court, which distributes it among them.'],
        ['Who applies on behalf of a deceased worker?','One of the heirs, or anyone with access, by applying on behalf of another person with the legal inheritance certificate.'],
        ['What if the request cannot be submitted?','This usually happens when the death has not been updated at the Civil Status; it must be updated first.'],
        ['Is permanent disability a reason for payout?','Yes. The worker is entitled to the full savings once permanent disability is established.'],
        ['Do I lose my right if I wait too long?','The right to claim lapses five years after the entitlement date.']])+
      T.nt('tip','More information','Detailed steps and screens are in the <b>Non-Omani Worker Guide</b>.')
    },
    {ch:'Optional savings', k:'Optional savings', title:'Joining optional savings', body:
      T.qa([
        ['Who can join optional savings?','Anyone aged 15 or over from the following four groups; the Board may add other groups:']])+
      T.cd([['Insured Omanis','in the social insurance branches.'],['Uninsured Omanis','in the social insurance branches.'],['Non-Omani workers','for what they save on top of mandatory savings.'],['Employers','wishing to deposit for their workers.']])+
      T.qa([
        ['Is joining compulsory?','No. Optional savings are entirely voluntary.'],
        ['I am a non-Omani worker in mandatory savings. Can I join?','Yes. What you deposit appears in your unified personal account as a separate source from your mandatory contributions.'],
        ['How do I register?','Log in through Thiqa; the system checks your age and eligibility, issues an initial deposit invoice, and registration is complete once it is paid.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Deposits and payment', body:
      T.qa([
        ['What are the deposit limits?','At least 100 OMR per deposit, including the initial one, and up to 36,000 OMR a year for each deposit source separately; what your employer deposits for you has its own limit.'],
        ['Do I need to submit a request to deposit?','No. A deposit is a direct transaction you make from your account whenever you wish.'],
        ['How do I pay?','Through the e-payment gateway or one of the Fund’s approved payment methods.'],
        ['Can I pay a deposit in instalments?','No. The deposit is paid once, in full.'],
        ['When does the deposit appear in my account?','Once receipt of the amount is confirmed by the payment provider; it earns a return from the following month.'],
        ['Can a deposit invoice be cancelled?','Yes, if it is unpaid and no payment attempt is in progress.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Contribution surplus and obligations', body:
      T.qa([
        ['What is the contribution surplus?','It concerns <b>Omani workers</b>: contributions above the set limit for the old-age, disability and death branch, as with several employment contracts, transferred monthly to the savings account.'],
        ['Can I withdraw the surplus?','Yes, only the <b>previous year’s</b> surplus, with one request during January and February, without a return.'],
        ['What if I do not request it in January or February?','It stays in your account and is paid with the full balance and its return when a payout condition is met.'],
        ['Can I pay my obligations to the Fund from my savings?','Yes, immediately from your account, if the balance covers the full obligation. It is taken from the optional balance first, then the mandatory balance.'],
        ['Can money be deducted from my balance without my request?','Yes, if you are late paying obligations due to the Fund; you are notified of every deduction.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Payout and exit', body:
      T.qa([
        ['When am I entitled to a payout?','<b>Omanis:</b> at end of service with a pension (except a partial permanent occupational disability pension) or a lump-sum compensation. <b>Non-Omanis:</b> when employment ends and they leave, or stay over 3 months without another contract. <b>Everyone:</b> after 180 months of contributions or deposits, permanent disability, or death.'],
        ['Can I withdraw part of the balance?','No. The full balance is paid, in one payment or instalments, and the remainder keeps earning. The exception is the previous year’s contribution surplus.'],
        ['Can I leave optional savings?','Yes. Leaving stops new deposits, and you then apply for payout under the rules. It does not end a non-Omani worker’s mandatory savings while employment continues.'],
        ['Can I rejoin after leaving?','Yes, you may rejoin later.'],
        ['What happens to my savings if I die?','They are transferred to the competent court, which distributes them among the legal heirs.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Notice of exit and separating funds', body:
      T.qa([
        ['What if I do not notify the Fund of my exit within a month?','You must notify the Fund of your exit, or of losing any eligibility condition, and request your savings within one month. If you are late, the period after you stopped participating earns only the 2% minimum for one year, and no return after that.'],
        ['Are optional savings funds kept separate from mandatory ones?','The Fund may separate them, including the return rate, its minimum and the reserves, and will announce this if it is decided.']])
    }
  ]
};

/* ============================== FAQ — اردو ============================== */
I18N.ur.faq = {
  label:'عام سوالات', title:'نظامِ بچت — عام سوالات',
  sub:'سب سے زیادہ پوچھے جانے والے سوالات کے مختصر جوابات: عمومی سوالات، غیر عمانی کارکن، اور اختیاری بچت۔',
  aud:'غیر عمانی کارکن',
  about:'یہ رہنما نظامِ بچت کے بارے میں اکثر پوچھے جانے والے سوالات اور ان کے مختصر جوابات کو یکجا کرتی ہے، جو عمومی سوالات، غیر عمانی کارکن کے سوالات، اور اختیاری بچت میں تقسیم ہیں، جو عمانیوں، غیر عمانی کارکنوں اور آجروں کے لیے کھلی ہے۔ آجروں کے سوالات عربی نسخے میں دستیاب ہیں۔ مکمل مراحل اور اسکرینوں کے لیے غیر عمانی کارکن کی رہنما دیکھیں۔',
  pages:()=>[
    {ch:'عمومی سوالات', k:'عمومی سوالات', title:'نظامِ بچت کا تعارف', body:
      T.qa([
        ['نظامِ بچت کیا ہے؟','صندوقِ سماجی تحفظ کا ایک نظام جو سماجی تحفظ کے قانون کے تحت قائم ہوا۔ یہ غیر عمانی کارکنوں کی لازمی بچت اور اہل افراد کی اختیاری بچت کا انتظام کرتا ہے اور بچت کو اس کے مالکان کے مفاد میں سرمایہ کاری میں لگاتا ہے۔'],
        ['بچت کنندہ کون ہے؟','ہر وہ شخص جو بچت نظام میں شریک ہو، چاہے لازمی طور پر ہو یا اختیاری طور پر۔'],
        ['لازمی اور اختیاری بچت میں کیا فرق ہے؟','لازمی بچت تمام غیر عمانی کارکنوں پر خودکار طور پر لاگو ہوتی ہے اور اس کا ماہانہ اشتراک آجر ادا کرتا ہے۔ اختیاری بچت رضاکارانہ ہے: آپ درخواست دے کر شامل ہوتے ہیں اور مقررہ حدود میں جتنا چاہیں جمع کرتے ہیں۔'],
        ['کیا یہ نظام اختتامِ خدمت کے معاوضے کی جگہ لیتا ہے؟','ہاں، غیر عمانی کارکنوں کے لیے، نظام کے آغاز کے بعد کی خدمت کے لیے۔ اس سے پہلے کی مدت کے بارے میں آجر ہر کارکن کے لیے فیصلہ کرتا ہے۔'],
        ['نظام کب شروع ہوگا؟','آگاہی مہم دسمبر 2026 میں شروع ہوگی۔ آجر اور کارکن 01/07/2027 تک اجرت کے اعداد و شمار کا جائزہ لیں گے، اور آجر جولائی 2027 میں سابقہ معاوضے کے فیصلے درج کریں گے۔']])
    },
    {ch:'عمومی سوالات', k:'عمومی سوالات', title:'آپ کا کھاتہ اور منافع', body:
      T.qa([
        ['متحدہ ذاتی کھاتہ کیا ہے؟','ہر بچت کنندہ کا ایک کھاتہ جس میں تمام اشتراکات، جمع رقوم اور منافع ہوتے ہیں، اور ہر ذریعہ الگ دکھایا جاتا ہے۔'],
        ['بچت کس کرنسی میں رکھی جاتی ہے؟','کھاتے کی تمام رقوم عمانی ریال میں ہیں۔'],
        ['کیا میری بچت کی سرمایہ کاری ہوتی ہے؟','ہاں۔ صندوق نظام کی رقوم کی سرمایہ کاری کرتا ہے اور خالص منافع بچت کنندگان کے کھاتوں میں تقسیم ہوتا ہے۔'],
        ['کیا منافع کی کوئی کم از کم شرح ہے؟','ہاں۔ منافع ہر سال کے لیے الگ الگ 2% سالانہ سے کم نہیں ہوتا۔'],
        ['کیا جمع رقم پر کوئی فیس ہے؟','جمع شدہ رقوم پر کوئی فیس نہیں۔ ادائیگی کے وقت بین الاقوامی منتقلی کی صورت میں منتقلی کی فیس اور شرحِ مبادلہ کا فرق آپ ادا کرتے ہیں۔']])
    },
    {ch:'عمومی سوالات', k:'عمومی سوالات', title:'منافع کا حساب اور اعلان', body:
      T.qa([
        ['منافع کیسے اور کب حساب ہوتا ہے؟','ہر مہینے، مہینے کے آغاز کے بیلنس پر، اور بیلنس میں شامل کر دیا جاتا ہے۔ کوئی بھی جمع رقم اگلے مہینے سے منافع کماتی ہے، اس لیے دسمبر کی رقم اسی سال کا منافع نہیں کماتی۔'],
        ['منافع کی شرح کب اعلان ہوتی ہے؟','اگلے سال 31 مارچ سے پہلے۔ تب تک منافع کم از کم 2% پر حساب ہوتا ہے؛ زیادہ شرح منظور ہو تو دوبارہ حساب کیا جاتا ہے۔'],
        ['سالانہ منافع کی شرح کیسے طے ہوتی ہے؟','نظام کی رقوم کی سرمایہ کاری کے حقیقی یا تخمینی منافع اور 2% کی کم از کم حد کو مدنظر رکھ کر، انتظامی و آپریشنل اخراجات اور ذخائر منہا کرنے کے بعد۔'],
        ['اگر شرح کے اعلان سے پہلے میری بچت ادا کر دی جائے تو؟','جس مدت کی شرح کا اعلان نہیں ہوا اس کا منافع کم از کم 2% پر لگایا جاتا ہے، اور اعلان کے بعد دوبارہ حساب نہیں ہوتا۔']])
    },
    {ch:'عمومی سوالات', k:'عمومی سوالات', title:'ادائیگی کے طریقے اور سرکاری معلومات', body:
      T.qa([
        ['بچت کیسے ادا کی جاتی ہے؟','آپ کی درخواست پر: یکمشت یا اقساط میں۔ باقی رقم پر ختم ہونے تک منافع ملتا رہتا ہے۔'],
        ['اقساط کیسے ادا ہوتی ہیں؟','آپ پہلے سے اقساط کی تعداد طے کرتے ہیں۔ منظور شدہ رقم برابر تقسیم ہوتی ہے، پہلی قسط منظوری کے اگلے مہینے ملتی ہے، اور کوئی قسط منظور شدہ ماہانہ کم از کم حد سے کم نہیں ہو سکتی۔'],
        ['کیا ادائیگی کی دیگر صورتیں شامل کی جا سکتی ہیں؟','جی ہاں۔ فنڈ کا بورڈ ایسے فیصلے کے ذریعے صورتیں شامل یا تبدیل کر سکتا ہے جس میں ان کی بنیاد اور ضوابط بیان ہوں۔'],
        ['نظام کے بارے میں سرکاری معلومات کہاں ملیں گی؟','سوشل پروٹیکشن فنڈ کے سرکاری ذرائع اور اس کے منظور شدہ آگاہی مواد میں۔']])
    },
    {ch:'عمومی سوالات', k:'عمومی سوالات', title:'رسائی اور خدمات', body:
      T.qa([
        ['میں نظام میں کیسے داخل ہوں؟','ڈیجیٹل شناختی پورٹل <b>ثقہ</b> کے ذریعے۔ پھر نظام آپ کے زمرے کا ڈیش بورڈ اور خدمات دکھاتا ہے۔'],
        ['خدمات کن زبانوں میں دستیاب ہیں؟','عربی اور انگریزی میں، اور اسکرینیں دوسری زبانوں میں بھی دکھائی جا سکتی ہیں۔ کارکن کی رہنما، اختیاری بچت کی رہنما اور یہ رہنما کئی زبانوں میں دستیاب ہیں۔'],
        ['کیا مجھے اطلاعات ملیں گی؟','ہاں۔ آپ کے بیلنس پر ہر لین دین اور اس کے حساب کو متاثر کرنے والی ہر تبدیلی کی اطلاع دی جاتی ہے۔'],
        ['کیا میں کسی کو اپنا وکیل بنا سکتا ہوں؟','ہاں۔ آپ اختیارات اور مدت منتخب کرتے ہیں اور سرکاری تصدیق شدہ وکالت نامہ منسلک کرتے ہیں۔ وکیل کے قبول کرنے پر یہ نافذ ہوتا ہے، اور آپ اسے کسی بھی وقت منسوخ کر سکتے ہیں۔'],
        ['شکایت یا استفسار کیسے کروں؟','نظام کے اندر سے: موضوع منتخب کریں، شکایت لکھیں اور ضرورت ہو تو دستاویز منسلک کریں۔ پیروی کے لیے آپ کو ایک حوالہ نمبر ملتا ہے۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'رجسٹریشن اور اشتراکات', body:
      T.qa([
        ['کیا مجھے خود رجسٹر ہونا ہوگا؟','نہیں۔ تمام غیر عمانی کارکن وزارتِ محنت میں درج معاہدے کی بنیاد پر خودکار طور پر رجسٹر ہوتے ہیں۔'],
        ['کیا اشتراک میری تنخواہ سے کٹتا ہے؟','نہیں۔ اشتراک پوری بنیادی اجرت کا 9% ہے اور صرف آجر ادا کرتا ہے۔'],
        ['کیا اجرت کی کوئی حد ہے؟','نہیں۔ یہ پوری بنیادی اجرت پر بغیر کسی حد کے حساب ہوتا ہے۔'],
        ['میری عمر 60 سال یا زیادہ ہے، کیا میں شامل ہوں؟','ہاں۔ آپ بچت میں رجسٹر ہوتے ہیں اور آپ کا اشتراک حساب ہوتا ہے۔'],
        ['کیا بغیر تنخواہ کی چھٹی میں اشتراک جاری رہتا ہے؟','ہاں، اور آجر اسے ادا کرتا ہے۔'],
        ['اشتراک کب رکتا ہے؟','جب وزارتِ محنت کے نظام میں آپ کی حیثیت غیر فعال ہو جائے، مثلاً معاہدہ ختم ہو یا آپ کام چھوڑ دیں۔ اس مہینے کا اشتراک کام کے دنوں کے حساب سے ہوتا ہے۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'رجسٹریشن اور اکاؤنٹ میں شراکت کی شمولیت', body:
      T.qa([
        ['اگر میں کسی سماجی بیمہ شاخ میں رجسٹرڈ ہوں تو کیا بچت میں بھی رجسٹرڈ ہوں؟','جی ہاں۔ عمان میں موجود غیر عمانی کارکن کسی بھی سماجی بیمہ شاخ میں رجسٹر ہوتے ہی بچت نظام میں رجسٹرڈ شمار ہوتا ہے۔'],
        ['اگر آجر نے مجھے وقت پر رجسٹر نہیں کیا تو؟','عدم رجسٹریشن ثابت ہونے پر فنڈ آپ کو سابقہ تاریخ سے رجسٹر کر سکتا ہے، لیکن نظام کے آغاز کی تاریخ سے پہلے نہیں۔'],
        ['شراکتیں میرے اکاؤنٹ میں کب شامل ہوتی ہیں؟','آجر کی جانب سے ماہانہ بل کی ادائیگی اور تصفیے کے بعد۔ شامل ہونے کے اگلے مہینے سے ان پر منافع ملتا ہے۔'],
        ['کیا شراکت کل تنخواہ پر لگتی ہے؟','نہیں۔ یہ صرف بنیادی اجرت پر لگتی ہے، الاؤنسز کے بغیر۔'],
        ['اگر میں نئے ملازمتی معاہدے پر چلا جاؤں تو کیا بچت ادا ہو گی؟','نہیں۔ آپ کا اکاؤنٹ جاری رہتا ہے، اور اگر درخواست کے وقت آپ کسی دوسرے معاہدے سے منسلک ہوں تو سابقہ معاہدے کا خاتمہ ادائیگی کا سبب نہیں بنتا۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'آپ کی رجسٹرڈ اجرت', body:
      T.qa([
        ['مجھے اپنی رجسٹرڈ اجرت کیسے معلوم ہو؟','آپ کے کھاتے میں بنیادی اجرت اور اس کی وصولی کی تاریخ وزارتِ محنت سے موصول شکل میں دکھائی جاتی ہے، اور ہر تبدیلی کی اطلاع ملتی ہے۔'],
        ['اگر آغاز سے پہلے اجرت غلط ہو تو؟','01/07/2027 تک آپ معلومات کی تصدیق کر سکتے ہیں یا درست اجرت اور تاریخ معاون دستاویز کے ساتھ درج کر کے آجر سے نظرِ ثانی کی درخواست کر سکتے ہیں۔'],
        ['اس کے بعد اجرت پر اعتراض کیسے کروں؟','اجرت کے اندراج یا تبدیلی کے <b>90 دن</b> کے اندر: درست اجرت اور آغاز کی تاریخ درج کریں اور ثبوت، جیسے معاہدہ یا تنخواہ کی پرچی، منسلک کریں۔'],
        ['اگر آجر جواب نہ دے تو؟','آجر کے پاس جواب کے لیے 30 دن ہیں۔ جواب نہ آنے پر آپ کے اعتراض والی اجرت منظور ہو جاتی ہے۔'],
        ['اگر آجر اعتراض مسترد کر دے تو؟','نظام آپ کو وزارتِ محنت میں مزدور شکایت درج کرنے کا طریقہ بتاتا ہے۔ بعد میں آپ شکایت کے نتیجے یا عدالتی فیصلے سے درخواست کو اپ ڈیٹ کر سکتے ہیں۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'سابقہ خدمت کا اختتامی معاوضہ', body:
      T.qa([
        ['نظام سے پہلے کی مدت کے معاوضے کا کیا ہوگا؟','جولائی 2027 میں آپ کا آجر اس کے لیے ایک اقدام منتخب کرتا ہے، اور آپ کو فیصلے اور اس کی دستاویز کی اطلاع دی جاتی ہے۔'],
        ['ممکنہ اقدامات کیا ہیں؟','رقم آپ کے بینک کھاتے میں منتقل کرنا، آپ کے بچت کھاتے میں جمع کرنا، یا معاہدے کے اختتام تک ادائیگی مؤخر کرنا۔'],
        ['اگر آجر کوئی فیصلہ نہ کرے تو؟','معاہدے کے اختتام تک ادائیگی کا التوا خودکار طور پر لاگو ہوتا ہے اور آپ کو اطلاع دی جاتی ہے۔'],
        ['اگر معاوضہ میرے کھاتے میں جمع ہو تو کیا اس پر منافع ملے گا؟','ہاں۔ یہ ابتدائی بیلنس کے طور پر ظاہر ہوتا ہے اور جمع ہونے کے اگلے مہینے سے منافع کماتا ہے۔'],
        ['اگر میرے خیال میں فیصلہ غلط ہو تو؟','آپ صرف ریکارڈ کے لیے درج کر سکتے ہیں کہ یہ درست نہیں؛ اس سے فیصلہ نہیں بدلتا۔ اپنے مزدور حقوق کے لیے متعلقہ حکام سے رجوع کریں۔'],
        ['کیا میں معاوضے کی تخمینی رقم دیکھ سکتا ہوں؟','ہاں۔ نظام اسے شمار شدہ مدتِ خدمت اور آخری رجسٹرڈ بنیادی اجرت کے ساتھ دکھاتا ہے۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'آجر اور آپ کا کھاتہ', body:
      T.qa([
        ['اگر آجر اشتراکات دیر سے ادا کرے تو؟','آپ کا بیلنس، منافع اور ادائیگی متاثر نہیں ہوتے۔ صندوق تاخیر شدہ رقم آجر سے وصول کرتا ہے۔'],
        ['کیا آجر میرا بیلنس دیکھ سکتا ہے؟','نہیں۔ آجر صرف وہی دیکھتا ہے جو اس نے خود جمع کیا، آپ کا منافع یا آپ کی ذاتی جمع رقوم نہیں۔'],
        ['اگر میں دوسرے آجر کے پاس چلا جاؤں تو میرے کھاتے کا کیا ہوگا؟','آپ کا کھاتہ اور بیلنس برقرار رہتے ہیں، اور نیا آجر آپ کے شامل ہونے کی تاریخ سے اشتراک ادا کرتا ہے۔'],
        ['کیا آجر میرے لیے اضافی رقم جمع کر سکتا ہے؟','ہاں، اور کھاتے میں شامل ہونے کے بعد رقم آپ کی ملکیت ہو جاتی ہے۔'],
        ['کیا میں خود اضافی بچت کر سکتا ہوں؟','ہاں، اختیاری بچت کے ذریعے، ہر جمع رقم کم از کم 100 ریال۔'],
        ['ای میل اور فون نمبر کی تصدیق کیوں ضروری ہے؟','اطلاعات اور تصدیقی کوڈ وصول کرنے کے لیے، اور اس لیے کہ عمان چھوڑنے کے بعد باہر سے داخلے کے لیے یہ شرط ہیں۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'بچت کی ادائیگی', body:
      T.qa([
        ['مجھے بچت کب ملے گی؟','جب ملازمت ختم ہو اور آپ عمان چھوڑ دیں، یا کسی نئے معاہدے کے بغیر 3 ماہ سے زیادہ رہیں؛ 180 ماہ کے اشتراکات کے بعد؛ مستقل معذوری پر؛ یا وفات پر۔'],
        ['کیا روانگی سے پہلے درخواست دوں؟','ہاں، روانگی سے کچھ پہلے درخواست دینا بہتر ہے۔ درخواست مسودے کے طور پر محفوظ ہوتی ہے اور معاہدہ منسوخ ہوتے ہی خودکار طور پر شروع ہو جاتی ہے۔'],
        ['کیا بیلنس کا کچھ حصہ نکال سکتا ہوں؟','نہیں۔ پورا واجب بیلنس ادا ہوتا ہے، یکمشت یا اقساط میں، اور باقی رقم پر منافع جاری رہتا ہے۔'],
        ['کیا آجر کے مطالبات میری بچت سے کٹ سکتے ہیں؟','آجر سے 10 کاروباری دنوں میں ثبوت کے ساتھ آپ کے ذمے اپنی کسی رقم کی اطلاع مانگی جاتی ہے۔ تصفیہ صندوق مدلل فیصلے سے طے کرتا ہے۔'],
        ['کیا ادائیگی کی رقم میں خود درج کروں؟','نہیں۔ نظام تصفیے کے بعد رقم حساب کرتا ہے، اور آپ ادائیگی تک درخواست کی پیروی کر سکتے ہیں۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'منتقلی اور بیرونِ ملک سے رسائی', body:
      T.qa([
        ['میری بچت کس کھاتے میں منتقل ہوگی؟','آپ کے فعال مقامی بینک کھاتے میں۔'],
        ['کیا رقم عمان سے باہر کے کھاتے میں جا سکتی ہے؟','ہاں، استثنائی صورتوں میں، اور صرف آپ کے اپنے نام کے کھاتے میں۔ منتقلی کی فیس اور شرحِ مبادلہ کا فرق آپ ادا کرتے ہیں۔'],
        ['اگر بینک رقم واپس کر دے تو؟','آپ کو منتقلی کی تفصیلات درست کرنے کی اطلاع دی جاتی ہے، اور درستی و تصدیق کے بعد منتقلی دوبارہ کی جاتی ہے۔'],
        ['روانگی کے بعد کھاتے تک کیسے پہنچوں؟','محدود داخلے کے ذریعے: سول نمبر، فون اور ای میل، اور ای میل پر بھیجا گیا ایک بار کا کوڈ جو 5 منٹ کے لیے درست ہے۔'],
        ['بیرونِ ملک سے کیا کر سکتا ہوں؟','بیلنس دیکھنا، منتقلی کی تفصیلات اپ ڈیٹ کرنا، ادائیگی کی درخواست دینا اور اس کی پیروی کرنا، اور دستاویزات اپ لوڈ کرنا۔'],
        ['کیا عمان میں کسی کو وکیل بنا سکتا ہوں؟','ہاں، نظام کے اندر سے، یا عمانی سفارت خانے/قونصل خانے سے تصدیق شدہ وکالت نامے کے ذریعے۔']])
    },
    {ch:'غیر عمانی کارکن', k:'غیر عمانی کارکن', title:'وفات، معذوری اور حق کی میعاد', body:
      T.qa([
        ['وفات کی صورت میں میری بچت کا کیا ہوگا؟','یہ شرعی ورثاء کے لیے ترکے کا حصہ ہے۔ رقم متعلقہ عدالت کو منتقل کی جاتی ہے جو اسے ان میں تقسیم کرتی ہے۔'],
        ['متوفی کی طرف سے درخواست کون دیتا ہے؟','ورثاء میں سے کوئی، یا رسائی رکھنے والا کوئی بھی شخص، شرعی وراثت نامے کے ساتھ کسی اور کی جانب سے درخواست دے کر۔'],
        ['اگر درخواست جمع نہ ہو سکے تو؟','عموماً ایسا تب ہوتا ہے جب سول اسٹیٹس میں وفات کا اندراج نہ ہوا ہو؛ پہلے اسے اپ ڈیٹ کرنا ہوگا۔'],
        ['کیا مستقل معذوری ادائیگی کی وجہ ہے؟','ہاں۔ مستقل معذوری ثابت ہونے پر کارکن پوری بچت کا حقدار ہے۔'],
        ['اگر میں دیر کروں تو کیا حق ختم ہو جائے گا؟','استحقاق کی تاریخ سے پانچ سال گزرنے پر دعوے کا حق ختم ہو جاتا ہے۔']])+
      T.nt('tip','مزید معلومات','تفصیلی مراحل اور اسکرینیں <b>غیر عمانی کارکن کی رہنما</b> میں ہیں۔')
    },
    {ch:'اختیاری بچت', k:'اختیاری بچت', title:'اختیاری بچت میں شمولیت', body:
      T.qa([
        ['اختیاری بچت میں کون شامل ہو سکتا ہے؟','درج ذیل چار زمروں میں سے 15 سال یا زیادہ عمر کا ہر فرد؛ مجلسِ انتظامیہ دیگر زمرے شامل کر سکتی ہے:']])+
      T.cd([['بیمہ شدہ عمانی','سماجی بیمہ کی شاخوں میں۔'],['غیر بیمہ شدہ عمانی','سماجی بیمہ کی شاخوں میں۔'],['غیر عمانی کارکن','لازمی بچت سے زائد جو بچت وہ کریں۔'],['آجر','جو اپنے کارکنوں کے لیے رقم جمع کرانا چاہیں۔']])+
      T.qa([
        ['کیا شمولیت لازمی ہے؟','نہیں۔ اختیاری بچت مکمل طور پر رضاکارانہ ہے۔'],
        ['میں لازمی بچت میں رجسٹرڈ غیر عمانی کارکن ہوں، کیا شامل ہو سکتا ہوں؟','ہاں۔ آپ کی جمع رقم متحدہ ذاتی کھاتے میں لازمی اشتراکات سے الگ ذریعے کے طور پر ظاہر ہوتی ہے۔'],
        ['رجسٹریشن کیسے کروں؟','ثقہ کے ذریعے داخل ہوں؛ نظام عمر اور اہلیت جانچتا ہے، ابتدائی جمع کا بل جاری ہوتا ہے، اور اس کی ادائیگی پر رجسٹریشن مکمل ہوتی ہے۔']])
    },
    {ch:'اختیاری بچت', k:'اختیاری بچت', title:'جمع رقم اور ادائیگی', body:
      T.qa([
        ['جمع رقم کی حدیں کیا ہیں؟','ہر جمع کم از کم 100 ریال، ابتدائی جمع سمیت، اور ہر ذریعے کے لیے الگ الگ سالانہ 36,000 ریال تک؛ آجر کی جمع کردہ رقم کی حد آپ کی رقم سے الگ ہے۔'],
        ['کیا جمع کرانے کے لیے درخواست دینی ہوگی؟','نہیں۔ جمع ایک براہِ راست لین دین ہے جو آپ جب چاہیں اپنے کھاتے سے کرتے ہیں۔'],
        ['ادائیگی کیسے کروں؟','الیکٹرانک ادائیگی گیٹ وے یا صندوق کے منظور شدہ طریقوں میں سے کسی ایک کے ذریعے۔'],
        ['کیا جمع رقم قسطوں میں دی جا سکتی ہے؟','نہیں۔ جمع رقم ایک ہی بار پوری ادا کی جاتی ہے۔'],
        ['جمع رقم کھاتے میں کب ظاہر ہوتی ہے؟','ادائیگی فراہم کنندہ سے رقم کی وصولی کی تصدیق کے بعد؛ اگلے مہینے سے منافع ملتا ہے۔'],
        ['کیا جمع کا بل منسوخ ہو سکتا ہے؟','ہاں، اگر ادا نہ ہوا ہو اور اس پر کوئی ادائیگی جاری نہ ہو۔']])
    },
    {ch:'اختیاری بچت', k:'اختیاری بچت', title:'اشتراکات کا زائد حصہ اور واجبات', body:
      T.qa([
        ['اشتراکات کا زائد حصہ کیا ہے؟','یہ <b>عمانی کارکن</b> سے متعلق ہے: بڑھاپا، معذوری اور وفات کی شاخ کی مقررہ حد سے زائد اشتراکات، جیسے متعدد معاہدوں کی صورت میں، جو ماہانہ بچت کھاتے میں منتقل ہوتے ہیں۔'],
        ['کیا زائد حصہ نکال سکتا ہوں؟','ہاں، صرف <b>پچھلے سال</b> کا، جنوری اور فروری میں ایک درخواست سے، بغیر منافع کے۔'],
        ['اگر جنوری یا فروری میں درخواست نہ دوں تو؟','یہ کھاتے میں رہتا ہے اور ادائیگی کی کوئی شرط پوری ہونے پر پورے بیلنس اور منافع کے ساتھ ادا ہوتا ہے۔'],
        ['کیا صندوق کے واجبات اپنی بچت سے ادا کر سکتا ہوں؟','ہاں، فوراً اپنے کھاتے سے، اگر بیلنس پورا واجب ادا کرنے کو کافی ہو۔ پہلے اختیاری بیلنس سے، پھر لازمی سے کٹوتی ہوتی ہے۔'],
        ['کیا میری درخواست کے بغیر کٹوتی ہو سکتی ہے؟','ہاں، اگر صندوق کے واجب الادا واجبات میں تاخیر ہو؛ ہر کٹوتی کی اطلاع دی جاتی ہے۔']])
    },
    {ch:'اختیاری بچت', k:'اختیاری بچت', title:'ادائیگی اور اخراج', body:
      T.qa([
        ['مجھے ادائیگی کا حق کب ہے؟','<b>عمانی:</b> پنشن کے ساتھ خدمت کے اختتام پر (جزوی مستقل پیشہ ورانہ معذوری پنشن کے سوا) یا یکمشت معاوضے پر۔ <b>غیر عمانی:</b> ملازمت ختم ہونے اور روانگی پر، یا نئے معاہدے کے بغیر 3 ماہ سے زیادہ رہنے پر۔ <b>سب:</b> 180 ماہ کے اشتراکات یا جمع کے بعد، مستقل معذوری یا وفات پر۔'],
        ['کیا بیلنس کا کچھ حصہ نکال سکتا ہوں؟','نہیں۔ پورا بیلنس یکمشت یا اقساط میں ادا ہوتا ہے اور باقی پر منافع جاری رہتا ہے۔ استثنا پچھلے سال کا زائد اشتراک ہے۔'],
        ['کیا اختیاری بچت چھوڑ سکتا ہوں؟','ہاں۔ اخراج سے نئی جمع رک جاتی ہے، پھر ضوابط کے مطابق ادائیگی کی درخواست دیتے ہیں۔ ملازمت جاری ہو تو غیر عمانی کی لازمی بچت ختم نہیں ہوتی۔'],
        ['کیا چھوڑنے کے بعد دوبارہ شامل ہو سکتا ہوں؟','ہاں، بعد میں دوبارہ شامل ہو سکتے ہیں۔'],
        ['وفات پر میری بچت کا کیا ہوگا؟','یہ متعلقہ عدالت کو منتقل ہوتی ہے جو اسے شرعی ورثاء میں تقسیم کرتی ہے۔']])
    },
    {ch:'اختیاری بچت', k:'اختیاری بچت', title:'اخراج کی اطلاع اور رقوم کی علیحدگی', body:
      T.qa([
        ['اگر میں ایک ماہ کے اندر فنڈ کو اپنے اخراج کی اطلاع نہ دوں تو؟','آپ پر لازم ہے کہ اخراج یا کسی شرط کے ختم ہونے کی اطلاع دیں اور ایک ماہ کے اندر بچت کی درخواست کریں۔ تاخیر کی صورت میں، شرکت ختم ہونے کے بعد کی مدت پر ایک سال تک صرف کم از کم 2% منافع ملے گا، اور اس کے بعد کوئی منافع نہیں۔'],
        ['کیا اختیاری بچت کی رقوم لازمی بچت سے الگ رکھی جاتی ہیں؟','فنڈ انہیں الگ کر سکتا ہے، بشمول منافع کی شرح، اس کی کم از کم حد اور ذخائر، اور اگر فیصلہ ہوا تو اس کا اعلان کرے گا۔']])
    }
  ]
};

/* ============================== FAQ — മലയാളം ============================== */
I18N.ml.faq = {
  label:'പതിവ് ചോദ്യങ്ങൾ', title:'സേവിങ്സ് സിസ്റ്റം — പതിവ് ചോദ്യങ്ങൾ',
  sub:'ഏറ്റവും സാധാരണമായ ചോദ്യങ്ങൾക്ക് ചുരുക്ക ഉത്തരങ്ങൾ: പൊതുവായ ചോദ്യങ്ങൾ, ഒമാനി അല്ലാത്ത തൊഴിലാളികൾ, ഐച്ഛിക സേവിങ്സ്.',
  aud:'ഒമാനി അല്ലാത്ത തൊഴിലാളികൾ',
  about:'സേവിങ്സ് സിസ്റ്റത്തെക്കുറിച്ച് പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങളും അവയുടെ ചുരുക്ക ഉത്തരങ്ങളും ഈ ഗൈഡിൽ ഉണ്ട്; പൊതുവായ ചോദ്യങ്ങൾ, ഒമാനി അല്ലാത്ത തൊഴിലാളികളുടെ ചോദ്യങ്ങൾ, ഒമാനികൾക്കും ഒമാനി അല്ലാത്ത തൊഴിലാളികൾക്കും തൊഴിലുടമകൾക്കും തുറന്ന ഐച്ഛിക സേവിങ്സ് എന്നിങ്ങനെ തരംതിരിച്ചിരിക്കുന്നു. തൊഴിലുടമകളുടെ ചോദ്യങ്ങൾ അറബി പതിപ്പിൽ ലഭ്യമാണ്. പൂർണ്ണ ഘട്ടങ്ങൾക്കും സ്ക്രീനുകൾക്കും ഒമാനി അല്ലാത്ത തൊഴിലാളിക്കുള്ള ഗൈഡ് കാണുക.',
  pages:()=>[
    {ch:'പൊതുവായ ചോദ്യങ്ങൾ', k:'പൊതുവായ ചോദ്യങ്ങൾ', title:'സേവിങ്സ് സിസ്റ്റം പരിചയം', body:
      T.qa([
        ['സേവിങ്സ് സിസ്റ്റം എന്താണ്?','സോഷ്യൽ പ്രൊട്ടക്ഷൻ ഫണ്ടിന്റെ ഒരു സംവിധാനം; ഒമാനി അല്ലാത്ത തൊഴിലാളികളുടെ നിർബന്ധിത സേവിങ്സും യോഗ്യരായവരുടെ ഐച്ഛിക സേവിങ്സും കൈകാര്യം ചെയ്ത് നിക്ഷേപിക്കുന്നു.'],
        ['സമ്പാദ്യക്കാരൻ ആരാണ്?','നിർബന്ധമായോ ഐച്ഛികമായോ സമ്പാദ്യ സംവിധാനത്തിൽ പങ്കാളിയായ ഏതൊരാളും.'],
        ['നിർബന്ധിത, ഐച്ഛിക സേവിങ്സ് തമ്മിലുള്ള വ്യത്യാസം?','നിർബന്ധിത സേവിങ്സ് എല്ലാ ഒമാനി അല്ലാത്ത തൊഴിലാളികൾക്കും സ്വയമേവ ബാധകം; വിഹിതം തൊഴിലുടമ അടയ്ക്കുന്നു. ഐച്ഛിക സേവിങ്സ് സ്വമേധയാ ചേരുന്നതാണ്, പരിധിക്കുള്ളിൽ നിക്ഷേപിക്കാം.'],
        ['സിസ്റ്റം സേവനാന്ത ഗ്രാറ്റുവിറ്റിക്ക് പകരമാണോ?','അതെ, ഒമാനി അല്ലാത്ത തൊഴിലാളികൾക്ക്, സിസ്റ്റം ആരംഭിച്ച ശേഷമുള്ള സേവനകാലത്തിന്. മുൻ കാലയളവിനെക്കുറിച്ച് ഓരോ തൊഴിലാളിക്കും തൊഴിലുടമ തീരുമാനിക്കുന്നു.'],
        ['സിസ്റ്റം എപ്പോൾ ആരംഭിക്കും?','ബോധവൽക്കരണ കാമ്പെയ്ൻ 2026 ഡിസംബറിൽ ആരംഭിക്കും. 01/07/2027 വരെ തൊഴിലുടമകളും തൊഴിലാളികളും വേതന വിവരങ്ങൾ പരിശോധിക്കും; 2027 ജൂലൈയിൽ തൊഴിലുടമകൾ മുൻ ഗ്രാറ്റുവിറ്റി തീരുമാനങ്ങൾ രേഖപ്പെടുത്തും.']])
    },
    {ch:'പൊതുവായ ചോദ്യങ്ങൾ', k:'പൊതുവായ ചോദ്യങ്ങൾ', title:'അക്കൗണ്ടും വരുമാനവും', body:
      T.qa([
        ['ഏകീകൃത വ്യക്തിഗത അക്കൗണ്ട് എന്താണ്?','ഓരോ സേവറിനും എല്ലാ സ്രോതസ്സുകളും വെവ്വേറെ കാണിക്കുന്ന ഒരു അക്കൗണ്ട്.'],
        ['സമ്പാദ്യം ഏത് കറൻസിയിലാണ്?','അക്കൗണ്ടിലെ എല്ലാ തുകകളും ഒമാനി റിയാലിലാണ്.'],
        ['എന്റെ സമ്പാദ്യം നിക്ഷേപിക്കപ്പെടുന്നുണ്ടോ?','അതെ. ഫണ്ട് സിസ്റ്റത്തിന്റെ പണം നിക്ഷേപിക്കുന്നു; അറ്റ വരുമാനം സേവർമാരുടെ അക്കൗണ്ടുകളിലേക്ക് വിതരണം ചെയ്യുന്നു.'],
        ['കുറഞ്ഞ വരുമാന നിരക്ക് ഉണ്ടോ?','അതെ. ഓരോ വർഷത്തിനും പ്രത്യേകം, വരുമാനം വർഷം 2%-ൽ കുറയില്ല.'],
        ['നിക്ഷേപത്തിന് ഫീസ് ഉണ്ടോ?','ഇല്ല. അന്താരാഷ്ട്ര കൈമാറ്റത്തിൽ മാത്രം കൈമാറ്റ ഫീസും വിനിമയ വ്യത്യാസവും നിങ്ങൾ വഹിക്കണം.']])
    },
    {ch:'പൊതുവായ ചോദ്യങ്ങൾ', k:'പൊതുവായ ചോദ്യങ്ങൾ', title:'ആദായത്തിന്റെ കണക്കും പ്രഖ്യാപനവും', body:
      T.qa([
        ['വരുമാനം എങ്ങനെ, എപ്പോൾ കണക്കാക്കുന്നു?','എല്ലാ മാസവും മാസാരംഭത്തിലെ ബാലൻസിൽ കണക്കാക്കി ബാലൻസിൽ ചേർക്കുന്നു. നിക്ഷേപം അടുത്ത മാസം മുതൽ വരുമാനം നേടും.'],
        ['വരുമാന നിരക്ക് എപ്പോൾ പ്രഖ്യാപിക്കും?','അടുത്ത വർഷം മാർച്ച് 31-ന് മുമ്പ്; അതുവരെ 2% നിരക്കിൽ കണക്കാക്കും.'],
        ['വാർഷിക ആദായ നിരക്ക് എങ്ങനെ നിശ്ചയിക്കുന്നു?','സംവിധാനത്തിന്റെ പണം നിക്ഷേപിച്ചതിന്റെ യഥാർഥ അല്ലെങ്കിൽ കണക്കാക്കിയ ആദായവും 2% കുറഞ്ഞ നിരക്കും പരിഗണിച്ച്, ഭരണ-പ്രവർത്തന ചെലവുകളും കരുതൽ ധനവും കുറച്ചശേഷം.'],
        ['നിരക്ക് പ്രഖ്യാപിക്കുന്നതിന് മുമ്പ് എന്റെ സമ്പാദ്യം നൽകിയാൽ?','പ്രഖ്യാപിക്കാത്ത കാലയളവിലെ ആദായം 2% കുറഞ്ഞ നിരക്കിൽ കണക്കാക്കും; പ്രഖ്യാപനത്തിനുശേഷം വീണ്ടും കണക്കാക്കില്ല.']])
    },
    {ch:'പൊതുവായ ചോദ്യങ്ങൾ', k:'പൊതുവായ ചോദ്യങ്ങൾ', title:'വിതരണ രീതികളും ഔദ്യോഗിക വിവരങ്ങളും', body:
      T.qa([
        ['സമ്പാദ്യം എങ്ങനെ നൽകും?','നിങ്ങളുടെ അപേക്ഷ പ്രകാരം: ഒറ്റത്തവണയായോ ഗഡുക്കളായോ. ബാക്കി തുക തീരുന്നതുവരെ ആദായം ലഭിച്ചുകൊണ്ടിരിക്കും.'],
        ['ഗഡുക്കൾ എങ്ങനെ നൽകുന്നു?','ഗഡുക്കളുടെ എണ്ണം നിങ്ങൾ മുൻകൂട്ടി നിശ്ചയിക്കുന്നു. അംഗീകൃത തുക തുല്യമായി വിഭജിക്കും, ആദ്യ ഗഡു അംഗീകാരത്തിന്റെ അടുത്ത മാസം നൽകും; ഒരു ഗഡുവും അംഗീകൃത പ്രതിമാസ കുറഞ്ഞ തുകയിൽ കുറയരുത്.'],
        ['മറ്റ് വിതരണ സാഹചര്യങ്ങൾ ചേർക്കാമോ?','അതെ. അടിസ്ഥാനവും നിയമങ്ങളും വ്യക്തമാക്കുന്ന തീരുമാനത്തിലൂടെ ഫണ്ട് ബോർഡിന് സാഹചര്യങ്ങൾ ചേർക്കാനോ മാറ്റാനോ കഴിയും.'],
        ['സംവിധാനത്തെക്കുറിച്ചുള്ള ഔദ്യോഗിക വിവരങ്ങൾ എവിടെ ലഭിക്കും?','സോഷ്യൽ പ്രൊട്ടക്ഷൻ ഫണ്ടിന്റെ ഔദ്യോഗിക ചാനലുകളിലും അത് അംഗീകരിക്കുന്ന ബോധവൽക്കരണ സാമഗ്രികളിലും.']])
    },
    {ch:'പൊതുവായ ചോദ്യങ്ങൾ', k:'പൊതുവായ ചോദ്യങ്ങൾ', title:'പ്രവേശനവും സേവനങ്ങളും', body:
      T.qa([
        ['സിസ്റ്റത്തിൽ എങ്ങനെ പ്രവേശിക്കും?','ഡിജിറ്റൽ ഐഡന്റിറ്റി ഗേറ്റ്‌വേ <b>Thiqa</b> വഴി. തുടർന്ന് നിങ്ങളുടെ വിഭാഗത്തിനുള്ള ഡാഷ്‌ബോർഡും സേവനങ്ങളും കാണിക്കും.'],
        ['സേവനങ്ങൾ ഏതെല്ലാം ഭാഷകളിൽ?','അറബിയിലും ഇംഗ്ലീഷിലും; സ്ക്രീനുകൾ മറ്റ് ഭാഷകളിലും കാണിക്കാം. ഈ ഗൈഡ് ഉൾപ്പെടെ ചില ഗൈഡുകൾ പല ഭാഷകളിൽ ലഭ്യമാണ്.'],
        ['എനിക്ക് അറിയിപ്പുകൾ ലഭിക്കുമോ?','അതെ. ബാലൻസിലെ ഓരോ ഇടപാടും അതിന്റെ കണക്കിനെ ബാധിക്കുന്ന ഓരോ മാറ്റവും അറിയിക്കും.'],
        ['എനിക്കുവേണ്ടി പ്രവർത്തിക്കാൻ ഒരാളെ നിയോഗിക്കാമോ?','അതെ. അധികാരങ്ങളും കാലാവധിയും തിരഞ്ഞെടുത്ത് സാക്ഷ്യപ്പെടുത്തിയ പവർ ഓഫ് അറ്റോർണി ചേർക്കുക; എപ്പോൾ വേണമെങ്കിലും റദ്ദാക്കാം.'],
        ['പരാതിയോ അന്വേഷണമോ എങ്ങനെ നൽകും?','സിസ്റ്റത്തിനുള്ളിൽ നിന്ന്: വിഷയം തിരഞ്ഞെടുത്ത് പരാതി എഴുതി, ആവശ്യമെങ്കിൽ രേഖ ചേർക്കുക. പിന്തുടരാൻ ഒരു റഫറൻസ് നമ്പർ ലഭിക്കും.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'രജിസ്ട്രേഷനും വിഹിതവും', body:
      T.qa([
        ['ഞാൻ സ്വയം രജിസ്റ്റർ ചെയ്യണോ?','ഇല്ല. തൊഴിൽ മന്ത്രാലയത്തിലെ കരാർ വിവരങ്ങളിൽ നിന്ന് എല്ലാ ഒമാനി അല്ലാത്ത തൊഴിലാളികളും സ്വയമേവ രജിസ്റ്റർ ചെയ്യപ്പെടുന്നു.'],
        ['വിഹിതം എന്റെ ശമ്പളത്തിൽ നിന്ന് കുറയ്ക്കുമോ?','ഇല്ല. വിഹിതം മുഴുവൻ അടിസ്ഥാന വേതനത്തിന്റെ 9% ആണ്, തൊഴിലുടമ മാത്രം അടയ്ക്കുന്നു.'],
        ['വേതനത്തിന് പരിധിയുണ്ടോ?','ഇല്ല. പരിധിയില്ലാതെ മുഴുവൻ അടിസ്ഥാന വേതനത്തിലും കണക്കാക്കുന്നു.'],
        ['എനിക്ക് 60 വയസ്സോ അതിൽ കൂടുതലോ ആണ്. ഞാൻ ഉൾപ്പെടുമോ?','അതെ. നിങ്ങൾ സേവിങ്സിൽ രജിസ്റ്റർ ചെയ്യപ്പെടും, വിഹിതം കണക്കാക്കും.'],
        ['ശമ്പളമില്ലാത്ത അവധിയിൽ വിഹിതം തുടരുമോ?','അതെ, തൊഴിലുടമ അത് അടയ്ക്കും.'],
        ['വിഹിതം എപ്പോൾ നിലയ്ക്കും?','തൊഴിൽ മന്ത്രാലയ സിസ്റ്റത്തിൽ നിങ്ങളുടെ നില നിഷ്ക്രിയമാകുമ്പോൾ, ഉദാ. കരാർ അവസാനിക്കുമ്പോഴോ ജോലി വിടുമ്പോഴോ. ആ മാസത്തേത് ജോലി ചെയ്ത ദിവസങ്ങൾ അനുസരിച്ച് കണക്കാക്കും.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'രജിസ്ട്രേഷനും വിഹിതം അക്കൗണ്ടിൽ ചേർക്കലും', body:
      T.qa([
        ['ഒരു സാമൂഹിക ഇൻഷുറൻസ് ശാഖയിൽ രജിസ്റ്റർ ചെയ്തിട്ടുണ്ടെങ്കിൽ ഞാൻ സമ്പാദ്യത്തിലും രജിസ്റ്റർ ചെയ്തതായി കണക്കാക്കുമോ?','അതെ. ഒമാനിലുള്ള ഒമാനി അല്ലാത്ത തൊഴിലാളി ഏതെങ്കിലും സാമൂഹിക ഇൻഷുറൻസ് ശാഖയിൽ രജിസ്റ്റർ ചെയ്താൽ സമ്പാദ്യ സംവിധാനത്തിലും രജിസ്റ്റർ ചെയ്തതായി കണക്കാക്കും.'],
        ['തൊഴിലുടമ എന്നെ സമയത്ത് രജിസ്റ്റർ ചെയ്തില്ലെങ്കിൽ?','രജിസ്റ്റർ ചെയ്തിട്ടില്ലെന്ന് തെളിഞ്ഞാൽ ഫണ്ടിന് മുൻകാല പ്രാബല്യത്തോടെ രജിസ്റ്റർ ചെയ്യാം, എന്നാൽ സംവിധാനം ആരംഭിച്ച തീയതിക്ക് മുമ്പല്ല.'],
        ['വിഹിതം എപ്പോൾ എന്റെ അക്കൗണ്ടിൽ ചേർക്കും?','തൊഴിലുടമ പ്രതിമാസ ഇൻവോയ്സ് അടച്ച് തീർപ്പാക്കിയ ശേഷം. ചേർത്തതിന്റെ അടുത്ത മാസം മുതൽ ആദായം ലഭിക്കും.'],
        ['വിഹിതം മൊത്ത വേതനത്തിലാണോ കണക്കാക്കുന്നത്?','അല്ല. അലവൻസുകൾ ഇല്ലാതെ അടിസ്ഥാന വേതനത്തിൽ മാത്രം.'],
        ['പുതിയ തൊഴിൽ കരാറിലേക്ക് മാറിയാൽ എന്റെ സമ്പാദ്യം നൽകുമോ?','ഇല്ല. നിങ്ങളുടെ അക്കൗണ്ട് തുടരും; അപേക്ഷിക്കുമ്പോൾ മറ്റൊരു കരാറിലുണ്ടെങ്കിൽ മുൻ കരാർ അവസാനിച്ചത് വിതരണത്തിന് കാരണമാകില്ല.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'രജിസ്റ്റർ ചെയ്ത വേതനം', body:
      T.qa([
        ['എന്റെ രജിസ്റ്റർ ചെയ്ത വേതനം എങ്ങനെ അറിയാം?','തൊഴിൽ മന്ത്രാലയത്തിൽ നിന്ന് ലഭിച്ചതുപോലെ അടിസ്ഥാന വേതനവും അത് ലഭിച്ചുതുടങ്ങിയ തീയതിയും അക്കൗണ്ടിൽ കാണാം; ഏത് മാറ്റവും അറിയിക്കും.'],
        ['ആരംഭത്തിന് മുമ്പ് വേതനം തെറ്റാണെങ്കിൽ?','01/07/2027 വരെ വിവരങ്ങൾ സ്ഥിരീകരിക്കാം, അല്ലെങ്കിൽ ശരിയായ വേതനവും തീയതിയും പിന്തുണ രേഖയോടെ നൽകി തൊഴിലുടമയോട് പുനഃപരിശോധന ആവശ്യപ്പെടാം.'],
        ['അതിനുശേഷം വേതനത്തിനെതിരെ എങ്ങനെ പരാതിപ്പെടും?','വേതനം രജിസ്റ്റർ ചെയ്തതിനോ മാറ്റിയതിനോ <b>90 ദിവസത്തിനകം</b>: ശരിയായ വേതനവും ആരംഭ തീയതിയും നൽകി കരാറോ ശമ്പള സ്ലിപ്പോ പോലുള്ള തെളിവ് ചേർക്കുക.'],
        ['തൊഴിലുടമ മറുപടി നൽകിയില്ലെങ്കിൽ?','തൊഴിലുടമയ്ക്ക് 30 ദിവസമുണ്ട്. മറുപടിയില്ലെങ്കിൽ നിങ്ങളുടെ പരാതിയിലെ വേതനം അംഗീകരിക്കപ്പെടും.'],
        ['തൊഴിലുടമ പരാതി നിരസിച്ചാൽ?','തൊഴിൽ മന്ത്രാലയത്തിൽ തൊഴിൽ പരാതി നൽകേണ്ട വിധം സിസ്റ്റം അറിയിക്കും. പിന്നീട് പരാതിയുടെ ഫലമോ കോടതി വിധിയോ ചേർത്ത് അപേക്ഷ പുതുക്കാം.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'മുൻ സേവന ഗ്രാറ്റുവിറ്റി', body:
      T.qa([
        ['സിസ്റ്റത്തിന് മുമ്പുള്ള കാലത്തെ ഗ്രാറ്റുവിറ്റിക്ക് എന്ത് സംഭവിക്കും?','2027 ജൂലൈയിൽ തൊഴിലുടമ ഒരു നടപടി തിരഞ്ഞെടുക്കും; തീരുമാനവും രേഖയും നിങ്ങളെ അറിയിക്കും.'],
        ['സാധ്യമായ നടപടികൾ ഏവ?','തുക നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ടിലേക്ക് മാറ്റുക, സേവിങ്സ് അക്കൗണ്ടിൽ നിക്ഷേപിക്കുക, അല്ലെങ്കിൽ കരാർ അവസാനിക്കുന്നതുവരെ മാറ്റിവയ്ക്കുക.'],
        ['തൊഴിലുടമ തീരുമാനമെടുത്തില്ലെങ്കിൽ?','കരാർ അവസാനിക്കുന്നതുവരെ മാറ്റിവയ്ക്കൽ സ്വയമേവ ബാധകമാകും; നിങ്ങളെ അറിയിക്കും.'],
        ['ഗ്രാറ്റുവിറ്റി അക്കൗണ്ടിൽ നിക്ഷേപിച്ചാൽ വരുമാനം ലഭിക്കുമോ?','അതെ. അത് ഓപ്പണിംഗ് ബാലൻസായി കാണിക്കും; നിക്ഷേപിച്ചതിന്റെ അടുത്ത മാസം മുതൽ വരുമാനം നേടും.'],
        ['തീരുമാനം തെറ്റാണെന്ന് തോന്നിയാൽ?','രേഖപ്പെടുത്തലിന് മാത്രമായി അത് ശരിയല്ലെന്ന് അറിയിക്കാം; ഇത് തീരുമാനം മാറ്റില്ല. തൊഴിൽ അവകാശങ്ങൾക്ക് ബന്ധപ്പെട്ട അധികാരികളെ സമീപിക്കുക.'],
        ['കണക്കാക്കിയ ഗ്രാറ്റുവിറ്റി തുക കാണാമോ?','അതെ. കണക്കാക്കിയ സേവനകാലവും അവസാനം രജിസ്റ്റർ ചെയ്ത അടിസ്ഥാന വേതനവും സഹിതം സിസ്റ്റം കാണിക്കും.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'തൊഴിലുടമയും നിങ്ങളുടെ അക്കൗണ്ടും', body:
      T.qa([
        ['തൊഴിലുടമ വിഹിതം വൈകി അടച്ചാൽ?','നിങ്ങളുടെ ബാലൻസും വരുമാനവും വിതരണവും ബാധിക്കില്ല. വൈകിയ തുക ഫണ്ട് തൊഴിലുടമയിൽ നിന്ന് ഈടാക്കും.'],
        ['തൊഴിലുടമയ്ക്ക് എന്റെ ബാലൻസ് കാണാമോ?','ഇല്ല. തൊഴിലുടമ സ്വയം നിക്ഷേപിച്ചത് മാത്രമേ കാണൂ; നിങ്ങളുടെ വരുമാനമോ സ്വന്തം നിക്ഷേപങ്ങളോ കാണില്ല.'],
        ['മറ്റൊരു തൊഴിലുടമയിലേക്ക് മാറിയാൽ അക്കൗണ്ടിന് എന്ത് സംഭവിക്കും?','അക്കൗണ്ടും ബാലൻസും അതേപടി തുടരും; പുതിയ തൊഴിലുടമ നിങ്ങൾ ചേർന്ന തീയതി മുതൽ വിഹിതം അടയ്ക്കും.'],
        ['തൊഴിലുടമയ്ക്ക് എനിക്കായി അധിക തുക നിക്ഷേപിക്കാമോ?','അതെ; അക്കൗണ്ടിൽ ചേർത്തുകഴിഞ്ഞാൽ തുക നിങ്ങളുടേതാകും.'],
        ['എനിക്ക് സ്വയം അധികം സമ്പാദിക്കാമോ?','അതെ, ഐച്ഛിക സേവിങ്സ് വഴി, ഓരോ നിക്ഷേപത്തിനും കുറഞ്ഞത് 100 റിയാൽ.'],
        ['ഇമെയിലും ഫോൺ നമ്പറും എന്തിന് സ്ഥിരീകരിക്കണം?','അറിയിപ്പുകളും സ്ഥിരീകരണ കോഡുകളും ലഭിക്കാൻ; ഒമാൻ വിട്ടശേഷം പുറത്തുനിന്ന് പ്രവേശിക്കാൻ ഇവ നിർബന്ധമാണ്.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'സമ്പാദ്യ വിതരണം', body:
      T.qa([
        ['സമ്പാദ്യം എപ്പോൾ ലഭിക്കും?','ജോലി അവസാനിച്ച് ഒമാൻ വിടുമ്പോൾ, അല്ലെങ്കിൽ പുതിയ കരാറില്ലാതെ 3 മാസത്തിലധികം തുടരുമ്പോൾ; 180 മാസത്തെ വിഹിതത്തിനുശേഷം; സ്ഥിരമായ വൈകല്യത്തിൽ; അല്ലെങ്കിൽ മരണത്തിൽ.'],
        ['പോകുന്നതിന് മുമ്പ് അപേക്ഷിക്കണോ?','അതെ, പോകുന്നതിന് കുറച്ച് മുമ്പ് അപേക്ഷിക്കുന്നതാണ് നല്ലത്. അപേക്ഷ ഡ്രാഫ്റ്റായി സൂക്ഷിക്കും, കരാർ റദ്ദാക്കുമ്പോൾ സ്വയമേവ ആരംഭിക്കും.'],
        ['ബാലൻസിന്റെ ഒരു ഭാഗം പിൻവലിക്കാമോ?','ഇല്ല. മുഴുവൻ തുകയും ഒറ്റത്തവണയായോ തവണകളായോ നൽകും; ബാക്കിക്ക് വരുമാനം തുടരും.'],
        ['തൊഴിലുടമയുടെ അവകാശവാദങ്ങൾ സമ്പാദ്യത്തിൽ നിന്ന് കുറയ്ക്കുമോ?','നിങ്ങൾ നൽകാനുള്ള തുകകൾ തെളിവോടെ 10 പ്രവൃത്തി ദിവസത്തിനകം അറിയിക്കാൻ തൊഴിലുടമയോട് ആവശ്യപ്പെടും. ഫണ്ട് കാരണസഹിത തീരുമാനത്തിലൂടെ തീർപ്പാക്കും.'],
        ['വിതരണ തുക ഞാൻ നൽകണോ?','ഇല്ല. തീർപ്പിനുശേഷം സിസ്റ്റം കണക്കാക്കും; പണം ലഭിക്കുന്നതുവരെ അപേക്ഷ പിന്തുടരാം.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'കൈമാറ്റവും വിദേശത്തുനിന്നുള്ള പ്രവേശനവും', body:
      T.qa([
        ['സമ്പാദ്യം ഏത് അക്കൗണ്ടിലേക്ക് മാറ്റും?','നിങ്ങളുടെ സജീവ പ്രാദേശിക ബാങ്ക് അക്കൗണ്ടിലേക്ക്.'],
        ['ഒമാന് പുറത്തുള്ള അക്കൗണ്ടിലേക്ക് പോകാമോ?','അതെ, അസാധാരണ സാഹചര്യങ്ങളിൽ, നിങ്ങളുടെ സ്വന്തം പേരിലുള്ള അക്കൗണ്ടിലേക്ക് മാത്രം. കൈമാറ്റ ഫീസും വിനിമയ വ്യത്യാസവും നിങ്ങൾ വഹിക്കണം.'],
        ['ബാങ്ക് കൈമാറ്റം തിരിച്ചയച്ചാൽ?','കൈമാറ്റ വിവരങ്ങൾ തിരുത്താൻ അറിയിപ്പ് ലഭിക്കും; തിരുത്തി സ്ഥിരീകരിച്ചശേഷം വീണ്ടും അയയ്ക്കും.'],
        ['പോയശേഷം അക്കൗണ്ടിൽ എങ്ങനെ പ്രവേശിക്കും?','പരിമിത പ്രവേശനം വഴി: സിവിൽ നമ്പർ, ഫോൺ, ഇമെയിൽ, ഇമെയിലിൽ ലഭിക്കുന്ന 5 മിനിറ്റ് സാധുതയുള്ള ഒറ്റത്തവണ കോഡ്.'],
        ['വിദേശത്തുനിന്ന് എന്തെല്ലാം ചെയ്യാം?','ബാലൻസ് കാണുക, കൈമാറ്റ വിവരങ്ങൾ പുതുക്കുക, വിതരണ അപേക്ഷ നൽകി പിന്തുടരുക, രേഖകൾ അപ്‌ലോഡ് ചെയ്യുക.'],
        ['ഒമാനിലുള്ള ഒരാളെ പ്രതിനിധിയാക്കാമോ?','അതെ, സിസ്റ്റത്തിനുള്ളിൽ നിന്ന്; ഡിജിറ്റൽ പ്രവേശനം സാധ്യമല്ലെങ്കിൽ ഒമാനി എംബസിയോ കോൺസുലേറ്റോ സാക്ഷ്യപ്പെടുത്തിയ പവർ ഓഫ് അറ്റോർണി വഴി.']])
    },
    {ch:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', k:'ഒമാനി അല്ലാത്ത തൊഴിലാളി', title:'മരണം, വൈകല്യം, സമയപരിധി', body:
      T.qa([
        ['മരണപ്പെട്ടാൽ സമ്പാദ്യത്തിന് എന്ത് സംഭവിക്കും?','അത് നിയമപരമായ അവകാശികൾക്കുള്ള സ്വത്തിന്റെ ഭാഗമാണ്. തുക ബന്ധപ്പെട്ട കോടതിയിലേക്ക് മാറ്റും; കോടതി അവർക്കിടയിൽ വിതരണം ചെയ്യും.'],
        ['മരിച്ച തൊഴിലാളിക്കുവേണ്ടി ആര് അപേക്ഷിക്കും?','അവകാശികളിൽ ഒരാൾ, അല്ലെങ്കിൽ പ്രവേശനാനുമതിയുള്ള ആരെങ്കിലും, നിയമപരമായ അനന്തരാവകാശ സർട്ടിഫിക്കറ്റോടെ മറ്റൊരാൾക്കുവേണ്ടി അപേക്ഷിച്ച്.'],
        ['അപേക്ഷ സമർപ്പിക്കാൻ കഴിയുന്നില്ലെങ്കിൽ?','സിവിൽ സ്റ്റാറ്റസിൽ മരണം രേഖപ്പെടുത്താത്തപ്പോഴാണ് സാധാരണ ഇങ്ങനെ സംഭവിക്കുന്നത്; ആദ്യം അത് പുതുക്കണം.'],
        ['സ്ഥിരമായ വൈകല്യം വിതരണത്തിന് കാരണമാണോ?','അതെ. സ്ഥിരമായ വൈകല്യം സ്ഥാപിക്കപ്പെട്ടാൽ തൊഴിലാളിക്ക് മുഴുവൻ സമ്പാദ്യത്തിനും അർഹതയുണ്ട്.'],
        ['വൈകിയാൽ അവകാശം നഷ്ടമാകുമോ?','അർഹത തീയതി മുതൽ അഞ്ച് വർഷം കഴിഞ്ഞാൽ ക്ലെയിം ചെയ്യാനുള്ള അവകാശം ഇല്ലാതാകും.']])+
      T.nt('tip','കൂടുതൽ വിവരങ്ങൾ','വിശദമായ ഘട്ടങ്ങളും സ്ക്രീനുകളും <b>ഒമാനി അല്ലാത്ത തൊഴിലാളിക്കുള്ള ഗൈഡിൽ</b> ഉണ്ട്.')
    },
    {ch:'ഐച്ഛിക സേവിങ്സ്', k:'ഐച്ഛിക സേവിങ്സ്', title:'ഐച്ഛിക സേവിങ്സിൽ ചേരൽ', body:
      T.qa([
        ['ഐച്ഛിക സേവിങ്സിൽ ആർക്കെല്ലാം ചേരാം?','താഴെയുള്ള നാല് വിഭാഗങ്ങളിൽ 15 വയസ്സോ അതിൽ കൂടുതലോ ഉള്ള ആർക്കും; ബോർഡിന് മറ്റ് വിഭാഗങ്ങൾ ചേർക്കാം:']])+
      T.cd([['ഇൻഷുർ ചെയ്ത ഒമാനികൾ','സാമൂഹിക ഇൻഷുറൻസ് ശാഖകളിൽ.'],['ഇൻഷുർ ചെയ്യാത്ത ഒമാനികൾ','സാമൂഹിക ഇൻഷുറൻസ് ശാഖകളിൽ.'],['ഒമാനി അല്ലാത്ത തൊഴിലാളികൾ','നിർബന്ധിത സേവിങ്സിന് പുറമേ സമ്പാദിക്കുന്നതിന്.'],['തൊഴിലുടമകൾ','തങ്ങളുടെ തൊഴിലാളികൾക്കായി നിക്ഷേപിക്കാൻ ആഗ്രഹിക്കുന്നവർ.']])+
      T.qa([
        ['ചേരൽ നിർബന്ധമാണോ?','ഇല്ല. ഐച്ഛിക സേവിങ്സ് പൂർണ്ണമായും സ്വമേധയാ ആണ്.'],
        ['നിർബന്ധിത സേവിങ്സിലുള്ള ഒമാനി അല്ലാത്ത തൊഴിലാളിയാണ് ഞാൻ. ചേരാമോ?','അതെ. നിങ്ങളുടെ നിക്ഷേപം ഏകീകൃത അക്കൗണ്ടിൽ നിർബന്ധിത വിഹിതത്തിൽ നിന്ന് വേറിട്ട സ്രോതസ്സായി കാണിക്കും.'],
        ['എങ്ങനെ രജിസ്റ്റർ ചെയ്യും?','Thiqa വഴി പ്രവേശിക്കുക; സിസ്റ്റം പ്രായവും യോഗ്യതയും പരിശോധിച്ച് പ്രാരംഭ നിക്ഷേപ ഇൻവോയ്സ് നൽകും; അത് അടച്ചാൽ രജിസ്ട്രേഷൻ പൂർത്തിയാകും.']])
    },
    {ch:'ഐച്ഛിക സേവിങ്സ്', k:'ഐച്ഛിക സേവിങ്സ്', title:'നിക്ഷേപവും പണമടയ്ക്കലും', body:
      T.qa([
        ['നിക്ഷേപ പരിധികൾ എന്തെല്ലാം?','പ്രാരംഭ നിക്ഷേപം ഉൾപ്പെടെ ഓരോ നിക്ഷേപവും കുറഞ്ഞത് 100 റിയാൽ; ഓരോ സ്രോതസ്സിനും വെവ്വേറെ വർഷം 36,000 റിയാൽ വരെ. തൊഴിലുടമയുടെ നിക്ഷേപത്തിന് പ്രത്യേക പരിധിയുണ്ട്.'],
        ['നിക്ഷേപിക്കാൻ അപേക്ഷ വേണോ?','ഇല്ല. നിക്ഷേപം നിങ്ങൾ ആഗ്രഹിക്കുമ്പോൾ അക്കൗണ്ടിൽ നിന്ന് നടത്തുന്ന നേരിട്ടുള്ള ഇടപാടാണ്.'],
        ['എങ്ങനെ പണമടയ്ക്കും?','ഇലക്ട്രോണിക് പേയ്മെന്റ് ഗേറ്റ്\u200cവേ വഴിയോ ഫണ്ട് അംഗീകരിച്ച മറ്റ് മാർഗങ്ങൾ വഴിയോ.'],
        ['നിക്ഷേപം തവണകളായി അടയ്ക്കാമോ?','ഇല്ല. നിക്ഷേപം ഒറ്റത്തവണ മുഴുവനായി അടയ്ക്കണം.'],
        ['നിക്ഷേപം അക്കൗണ്ടിൽ എപ്പോൾ കാണും?','പേയ്മെന്റ് ദാതാവ് തുക ലഭിച്ചതായി സ്ഥിരീകരിച്ചശേഷം; അടുത്ത മാസം മുതൽ വരുമാനം.'],
        ['നിക്ഷേപ ഇൻവോയ്സ് റദ്ദാക്കാമോ?','അതെ, അടച്ചിട്ടില്ലെങ്കിലും പണമടയ്ക്കൽ ശ്രമം നടക്കുന്നില്ലെങ്കിലും.']])
    },
    {ch:'ഐച്ഛിക സേവിങ്സ്', k:'ഐച്ഛിക സേവിങ്സ്', title:'അധിക വിഹിതവും ബാധ്യതകളും', body:
      T.qa([
        ['അധിക വിഹിതം എന്താണ്?','<b>ഒമാനി തൊഴിലാളികൾക്ക്</b> ബാധകം: വാർധക്യ, വൈകല്യ, മരണ ശാഖയുടെ നിശ്ചിത പരിധിക്ക് മുകളിലുള്ള വിഹിതം (ഉദാ. ഒന്നിലധികം കരാറുകൾ), പ്രതിമാസം സേവിങ്സ് അക്കൗണ്ടിലേക്ക് മാറ്റും.'],
        ['അധിക തുക പിൻവലിക്കാമോ?','അതെ, <b>കഴിഞ്ഞ വർഷത്തേത്</b> മാത്രം, ജനുവരി–ഫെബ്രുവരിയിൽ ഒരു അപേക്ഷയിലൂടെ, വരുമാനമില്ലാതെ.'],
        ['ജനുവരി–ഫെബ്രുവരിയിൽ അപേക്ഷിച്ചില്ലെങ്കിൽ?','അത് അക്കൗണ്ടിൽ തുടരും; വിതരണ വ്യവസ്ഥ പാലിക്കുമ്പോൾ മുഴുവൻ ബാലൻസും വരുമാനവും സഹിതം നൽകും.'],
        ['ഫണ്ടിനോടുള്ള ബാധ്യതകൾ സമ്പാദ്യത്തിൽ നിന്ന് അടയ്ക്കാമോ?','അതെ, ബാലൻസ് മുഴുവൻ ബാധ്യതയ്ക്കും മതിയെങ്കിൽ ഉടൻ. ആദ്യം ഐച്ഛിക ബാലൻസിൽ നിന്ന്, പിന്നെ നിർബന്ധിതത്തിൽ നിന്ന്.'],
        ['എന്റെ അപേക്ഷയില്ലാതെ കുറയ്ക്കാമോ?','അതെ, ഫണ്ടിനുള്ള ബാധ്യതകൾ വൈകിയാൽ; ഓരോ കിഴിവും അറിയിക്കും.']])
    },
    {ch:'ഐച്ഛിക സേവിങ്സ്', k:'ഐച്ഛിക സേവിങ്സ്', title:'വിതരണവും പിന്മാറ്റവും', body:
      T.qa([
        ['വിതരണത്തിന് എപ്പോൾ അർഹത?','<b>ഒമാനികൾ:</b> പെൻഷനോടെ സേവനാവസാനം (ഭാഗിക സ്ഥിര തൊഴിൽ വൈകല്യ പെൻഷൻ ഒഴികെ) അല്ലെങ്കിൽ ഒറ്റത്തവണ നഷ്ടപരിഹാരം. <b>ഒമാനി അല്ലാത്തവർ:</b> ജോലി അവസാനിച്ച് പോകുമ്പോൾ, അല്ലെങ്കിൽ കരാറില്ലാതെ 3 മാസത്തിലധികം തുടരുമ്പോൾ. <b>എല്ലാവർക്കും:</b> 180 മാസത്തിനുശേഷം, സ്ഥിര വൈകല്യം, മരണം.'],
        ['ബാലൻസിന്റെ ഭാഗം പിൻവലിക്കാമോ?','ഇല്ല. മുഴുവൻ ബാലൻസും ഒറ്റത്തവണയോ തവണകളായോ; ബാക്കിക്ക് വരുമാനം തുടരും. കഴിഞ്ഞ വർഷത്തെ അധിക വിഹിതം ഒഴികെ.'],
        ['ഐച്ഛിക സേവിങ്സിൽ നിന്ന് പിന്മാറാമോ?','അതെ. പുതിയ നിക്ഷേപങ്ങൾ നിലയ്ക്കും; തുടർന്ന് ചട്ടപ്രകാരം വിതരണത്തിന് അപേക്ഷിക്കാം. ജോലി തുടരുമ്പോൾ ഒമാനി അല്ലാത്തവരുടെ നിർബന്ധിത സേവിങ്സ് അവസാനിക്കില്ല.'],
        ['പിന്മാറിയശേഷം വീണ്ടും ചേരാമോ?','അതെ, പിന്നീട് വീണ്ടും ചേരാം.'],
        ['മരണപ്പെട്ടാൽ സമ്പാദ്യത്തിന് എന്ത് സംഭവിക്കും?','ബന്ധപ്പെട്ട കോടതിയിലേക്ക് മാറ്റും; കോടതി നിയമപരമായ അവകാശികൾക്കിടയിൽ വിതരണം ചെയ്യും.']])
    },
    {ch:'ഐച്ഛിക സേവിങ്സ്', k:'ഐച്ഛിക സേവിങ്സ്', title:'പുറത്തുപോകൽ അറിയിപ്പും ഫണ്ടുകൾ വേർതിരിക്കലും', body:
      T.qa([
        ['ഒരു മാസത്തിനകം പുറത്തുപോയ കാര്യം ഫണ്ടിനെ അറിയിച്ചില്ലെങ്കിൽ?','പുറത്തുപോകലോ ഏതെങ്കിലും വ്യവസ്ഥ നഷ്ടപ്പെട്ടതോ അറിയിച്ച് ഒരു മാസത്തിനകം സമ്പാദ്യത്തിന് അപേക്ഷിക്കണം. വൈകിയാൽ, പങ്കാളിത്തം അവസാനിച്ച ശേഷമുള്ള കാലയളവിന് ഒരു വർഷം 2% കുറഞ്ഞ ആദായം മാത്രം; അതിനുശേഷം ആദായമില്ല.'],
        ['ഐച്ഛിക സമ്പാദ്യ ഫണ്ടുകൾ നിർബന്ധിത ഫണ്ടുകളിൽ നിന്ന് വേർതിരിക്കുമോ?','ആദായ നിരക്ക്, അതിന്റെ കുറഞ്ഞ പരിധി, കരുതൽ ധനം എന്നിവയുൾപ്പെടെ ഫണ്ടിന് അവ വേർതിരിക്കാം; തീരുമാനിച്ചാൽ പ്രഖ്യാപിക്കും.']])
    }
  ]
};

/* ============================== FAQ — हिन्दी ============================== */
I18N.hi.faq = {
  label:'अक्सर पूछे जाने वाले प्रश्न', title:'बचत प्रणाली — अक्सर पूछे जाने वाले प्रश्न',
  sub:'सबसे आम प्रश्नों के संक्षिप्त उत्तर: सामान्य प्रश्न, गैर-ओमानी कामगार, और वैकल्पिक बचत।',
  aud:'गैर-ओमानी कामगार',
  about:'यह मार्गदर्शिका बचत प्रणाली के बारे में अक्सर पूछे जाने वाले प्रश्नों और उनके संक्षिप्त उत्तरों को एक साथ लाती है, जिन्हें सामान्य प्रश्नों, गैर-ओमानी कामगारों के प्रश्नों, और ओमानियों, गैर-ओमानी कामगारों व नियोक्ताओं के लिए खुली वैकल्पिक बचत में बाँटा गया है। नियोक्ताओं के प्रश्न अरबी संस्करण में उपलब्ध हैं। पूरे चरणों और स्क्रीनों के लिए गैर-ओमानी कामगार मार्गदर्शिका देखें।',
  pages:()=>[
    {ch:'सामान्य प्रश्न', k:'सामान्य प्रश्न', title:'बचत प्रणाली का परिचय', body:
      T.qa([
        ['बचत प्रणाली क्या है?','सामाजिक सुरक्षा कानून के तहत स्थापित सामाजिक सुरक्षा कोष की एक प्रणाली। यह गैर-ओमानी कामगारों की अनिवार्य बचत और पात्र समूहों की वैकल्पिक बचत का प्रबंधन करती है, और बचत को उसके मालिकों के लिए निवेश करती है।'],
        ['बचतकर्ता कौन है?','हर वह व्यक्ति जो बचत प्रणाली में भाग लेता है, चाहे अनिवार्य रूप से या वैकल्पिक रूप से।'],
        ['अनिवार्य और वैकल्पिक बचत में क्या अंतर है?','अनिवार्य बचत सभी गैर-ओमानी कामगारों पर स्वतः लागू होती है, जिसका मासिक अंशदान नियोक्ता देता है। वैकल्पिक बचत स्वैच्छिक है: आप अनुरोध करके जुड़ते हैं और तय सीमाओं में जितना चाहें जमा करते हैं।'],
        ['क्या यह प्रणाली सेवांत ग्रेच्युटी की जगह लेती है?','हाँ, गैर-ओमानी कामगारों के लिए, प्रणाली शुरू होने के बाद की सेवा अवधि के लिए। पहले की अवधि के लिए नियोक्ता हर कामगार के बारे में निर्णय लेता है।'],
        ['प्रणाली कब शुरू होगी?','जागरूकता अभियान दिसंबर 2026 में शुरू होगा। नियोक्ता और कामगार 01/07/2027 तक वेतन डेटा की समीक्षा करेंगे, और नियोक्ता जुलाई 2027 में पिछली ग्रेच्युटी के निर्णय दर्ज करेंगे।']])
    },
    {ch:'सामान्य प्रश्न', k:'सामान्य प्रश्न', title:'आपका खाता और प्रतिफल', body:
      T.qa([
        ['एकीकृत व्यक्तिगत खाता क्या है?','प्रत्येक बचतकर्ता का एक खाता, जिसमें सभी अंशदान, जमा और प्रतिफल होते हैं, और हर स्रोत अलग दिखाया जाता है।'],
        ['बचत किस मुद्रा में रखी जाती है?','खाते की सभी राशियाँ ओमानी रियाल में हैं।'],
        ['क्या मेरी बचत का निवेश होता है?','हाँ। कोष प्रणाली के धन का निवेश करता है, और शुद्ध प्रतिफल बचतकर्ताओं के खातों में बाँटा जाता है।'],
        ['क्या कोई न्यूनतम प्रतिफल है?','हाँ। प्रतिफल हर वर्ष के लिए अलग-अलग 2% वार्षिक से कम नहीं होता।'],
        ['क्या जमा पर कोई शुल्क है?','जमा राशियों पर कोई शुल्क नहीं। भुगतान के समय अंतरराष्ट्रीय अंतरण होने पर अंतरण शुल्क और विनिमय दर का अंतर आप वहन करते हैं।']])
    },
    {ch:'सामान्य प्रश्न', k:'सामान्य प्रश्न', title:'प्रतिफल की गणना और घोषणा', body:
      T.qa([
        ['प्रतिफल कैसे और कब गिना जाता है?','हर महीने, महीने की शुरुआत के शेष पर, और फिर शेष में जोड़ दिया जाता है। कोई भी जमा अगले महीने से प्रतिफल कमाती है, इसलिए दिसंबर की जमा उसी वर्ष का प्रतिफल नहीं कमाती।'],
        ['प्रतिफल दर कब घोषित होती है?','अगले वर्ष 31 मार्च से पहले। तब तक प्रतिफल न्यूनतम 2% पर गिना जाता है; ऊँची दर स्वीकृत होने पर फिर से गणना होती है।'],
        ['वार्षिक प्रतिफल दर कैसे तय होती है?','प्रणाली की राशि के निवेश के वास्तविक या अनुमानित प्रतिफल और 2% न्यूनतम को ध्यान में रखकर, प्रशासनिक व परिचालन व्यय और भंडार घटाने के बाद।'],
        ['अगर दर की घोषणा से पहले मेरी बचत का भुगतान हो जाए तो?','जिस अवधि की दर घोषित नहीं हुई उसका प्रतिफल 2% न्यूनतम पर गिना जाता है, और घोषणा के बाद दोबारा गणना नहीं होती।']])
    },
    {ch:'सामान्य प्रश्न', k:'सामान्य प्रश्न', title:'भुगतान के तरीक़े और आधिकारिक जानकारी', body:
      T.qa([
        ['बचत का भुगतान कैसे होता है?','आपके अनुरोध पर: एकमुश्त या किस्तों में। शेष राशि पर उसके ख़त्म होने तक प्रतिफल मिलता रहता है।'],
        ['किस्तों का भुगतान कैसे होता है?','आप किस्तों की संख्या पहले से तय करते हैं। स्वीकृत राशि बराबर बाँटी जाती है, पहली किस्त स्वीकृति के अगले महीने मिलती है, और कोई किस्त स्वीकृत मासिक न्यूनतम से कम नहीं हो सकती।'],
        ['क्या भुगतान के अन्य मामले जोड़े जा सकते हैं?','हाँ। कोष का बोर्ड ऐसे निर्णय से मामले जोड़ या बदल सकता है जिसमें उनका आधार और नियम बताए गए हों।'],
        ['प्रणाली के बारे में आधिकारिक जानकारी कहाँ मिलेगी?','सामाजिक सुरक्षा कोष के आधिकारिक माध्यमों और उसके द्वारा स्वीकृत जागरूकता सामग्री में।']])
    },
    {ch:'सामान्य प्रश्न', k:'सामान्य प्रश्न', title:'पहुँच और सेवाएँ', body:
      T.qa([
        ['मैं प्रणाली में कैसे प्रवेश करूँ?','डिजिटल पहचान गेटवे <b>Thiqa</b> के माध्यम से। फिर प्रणाली आपकी श्रेणी का डैशबोर्ड और सेवाएँ दिखाती है।'],
        ['सेवाएँ किन भाषाओं में हैं?','अरबी और अंग्रेज़ी में, और स्क्रीनें अन्य भाषाओं में भी दिखाई जा सकती हैं। कामगार मार्गदर्शिका, वैकल्पिक बचतकर्ता मार्गदर्शिका और यह मार्गदर्शिका कई भाषाओं में उपलब्ध हैं।'],
        ['क्या मुझे सूचनाएँ मिलेंगी?','हाँ। आपके शेष पर हर लेन-देन और उसकी गणना को प्रभावित करने वाले हर बदलाव की सूचना दी जाती है।'],
        ['क्या मैं किसी को अपनी ओर से नियुक्त कर सकता हूँ?','हाँ। आप अधिकार और अवधि चुनते हैं और प्रमाणित आधिकारिक मुख्तारनामा संलग्न करते हैं। व्यक्ति के स्वीकार करने पर यह लागू होता है, और आप इसे कभी भी रद्द कर सकते हैं।'],
        ['शिकायत या पूछताछ कैसे करूँ?','प्रणाली के भीतर से: विषय चुनें, शिकायत लिखें और ज़रूरत हो तो दस्तावेज़ संलग्न करें। अनुवर्ती के लिए एक संदर्भ संख्या मिलती है।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'पंजीकरण और अंशदान', body:
      T.qa([
        ['क्या मुझे स्वयं पंजीकरण करना होगा?','नहीं। सभी गैर-ओमानी कामगार श्रम मंत्रालय में दर्ज अनुबंध के आधार पर स्वतः पंजीकृत होते हैं।'],
        ['क्या अंशदान मेरे वेतन से कटता है?','नहीं। अंशदान पूरे मूल वेतन का 9% है और केवल नियोक्ता देता है।'],
        ['क्या वेतन की कोई सीमा है?','नहीं। यह बिना सीमा के पूरे मूल वेतन पर गिना जाता है।'],
        ['मेरी आयु 60 वर्ष या अधिक है। क्या मैं शामिल हूँ?','हाँ। आप बचत में पंजीकृत होते हैं और आपका अंशदान गिना जाता है।'],
        ['क्या अवैतनिक अवकाश में अंशदान जारी रहता है?','हाँ, और नियोक्ता उसे देता है।'],
        ['अंशदान कब रुकता है?','जब श्रम मंत्रालय की प्रणाली में आपकी स्थिति निष्क्रिय हो जाए, जैसे अनुबंध समाप्त होने या काम छोड़ने पर। उस महीने का अंशदान काम के दिनों के अनुसार गिना जाता है।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'पंजीकरण और खाते में अंशदान का जमा होना', body:
      T.qa([
        ['अगर मैं किसी सामाजिक बीमा शाखा में पंजीकृत हूँ तो क्या बचत में भी पंजीकृत हूँ?','हाँ। ओमान में मौजूद गैर-ओमानी कर्मचारी किसी भी सामाजिक बीमा शाखा में पंजीकृत होते ही बचत प्रणाली में पंजीकृत माना जाता है।'],
        ['अगर नियोक्ता ने मुझे समय पर पंजीकृत नहीं किया तो?','पंजीकरण न होना सिद्ध होने पर कोष आपको पिछली तारीख़ से पंजीकृत कर सकता है, लेकिन प्रणाली शुरू होने की तारीख़ से पहले नहीं।'],
        ['अंशदान मेरे खाते में कब जुड़ता है?','नियोक्ता द्वारा मासिक बिल का भुगतान और निपटान होने के बाद। जुड़ने के अगले महीने से उस पर प्रतिफल मिलता है।'],
        ['क्या अंशदान कुल वेतन पर लगता है?','नहीं। यह केवल मूल वेतन पर लगता है, भत्तों के बिना।'],
        ['अगर मैं नए रोज़गार अनुबंध पर जाऊँ तो क्या बचत का भुगतान होगा?','नहीं। आपका खाता जारी रहता है, और आवेदन के समय किसी दूसरे अनुबंध से जुड़े होने पर पिछले अनुबंध की समाप्ति भुगतान का कारण नहीं बनती।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'आपका दर्ज वेतन', body:
      T.qa([
        ['मुझे अपना दर्ज वेतन कैसे पता चलेगा?','आपके खाते में मूल वेतन और उसे पाने की आरंभ तिथि, श्रम मंत्रालय से प्राप्त रूप में दिखती है, और हर बदलाव की सूचना मिलती है।'],
        ['अगर शुरुआत से पहले वेतन गलत हो?','01/07/2027 तक आप डेटा की पुष्टि कर सकते हैं, या सही वेतन और तिथि सहायक दस्तावेज़ के साथ दर्ज कर नियोक्ता से समीक्षा माँग सकते हैं।'],
        ['उसके बाद वेतन पर आपत्ति कैसे करूँ?','वेतन दर्ज होने या बदलने के <b>90 दिनों</b> में: सही वेतन और आरंभ तिथि दर्ज करें और अनुबंध या वेतन पर्ची जैसा प्रमाण संलग्न करें।'],
        ['अगर नियोक्ता जवाब न दे?','नियोक्ता के पास 30 दिन हैं। जवाब न देने पर आपकी आपत्ति वाला वेतन स्वीकृत हो जाता है।'],
        ['अगर नियोक्ता आपत्ति अस्वीकार करे?','प्रणाली आपको श्रम मंत्रालय में श्रम शिकायत दर्ज करने का तरीका बताती है। बाद में आप शिकायत के परिणाम या अदालत के निर्णय से अनुरोध अपडेट कर सकते हैं।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'पिछली सेवा की ग्रेच्युटी', body:
      T.qa([
        ['प्रणाली से पहले की अवधि की ग्रेच्युटी का क्या होगा?','जुलाई 2027 में आपका नियोक्ता इसके लिए एक कार्रवाई चुनता है, और आपको निर्णय व उसके दस्तावेज़ की सूचना दी जाती है।'],
        ['संभावित कार्रवाइयाँ क्या हैं?','राशि आपके बैंक खाते में भेजना, आपके बचत खाते में जमा करना, या अनुबंध समाप्त होने तक भुगतान स्थगित करना।'],
        ['अगर नियोक्ता कोई निर्णय न ले?','अनुबंध समाप्त होने तक स्थगन स्वतः लागू होता है, और आपको सूचित किया जाता है।'],
        ['अगर ग्रेच्युटी मेरे खाते में जमा हो, क्या उस पर प्रतिफल मिलेगा?','हाँ। यह प्रारंभिक शेष के रूप में दिखती है और जमा के अगले महीने से प्रतिफल कमाती है।'],
        ['अगर मुझे निर्णय गलत लगे?','आप केवल अभिलेख के लिए दर्ज कर सकते हैं कि यह सही नहीं है; इससे निर्णय नहीं बदलता। अपने श्रम अधिकारों के लिए सक्षम प्राधिकरणों से संपर्क करें।'],
        ['क्या मैं ग्रेच्युटी की अनुमानित राशि देख सकता हूँ?','हाँ। प्रणाली इसे गिनी गई सेवा अवधि और अंतिम दर्ज मूल वेतन के साथ दिखाती है।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'नियोक्ता और आपका खाता', body:
      T.qa([
        ['अगर नियोक्ता अंशदान देर से दे?','आपका शेष, प्रतिफल और भुगतान प्रभावित नहीं होते। कोष विलंबित राशि नियोक्ता से वसूलता है।'],
        ['क्या नियोक्ता मेरा शेष देख सकता है?','नहीं। नियोक्ता केवल वही देखता है जो उसने स्वयं जमा किया, आपका प्रतिफल या आपकी निजी जमा नहीं।'],
        ['दूसरे नियोक्ता के पास जाने पर मेरे खाते का क्या होगा?','आपका खाता और शेष वैसे ही रहते हैं, और नया नियोक्ता आपके जुड़ने की तिथि से अंशदान देता है।'],
        ['क्या नियोक्ता मेरे लिए अतिरिक्त राशि जमा कर सकता है?','हाँ, और खाते में जुड़ने के बाद राशि आपकी हो जाती है।'],
        ['क्या मैं स्वयं अतिरिक्त बचत कर सकता हूँ?','हाँ, वैकल्पिक बचत के माध्यम से, प्रति जमा न्यूनतम 100 रियाल।'],
        ['ईमेल और फ़ोन नंबर का सत्यापन क्यों ज़रूरी है?','सूचनाएँ और सत्यापन कोड पाने के लिए, और क्योंकि ओमान छोड़ने के बाद बाहर से प्रवेश के लिए ये आवश्यक हैं।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'बचत का भुगतान', body:
      T.qa([
        ['मुझे बचत कब मिलेगी?','जब रोज़गार समाप्त हो और आप ओमान छोड़ दें, या बिना नए अनुबंध के 3 महीने से अधिक रहें; 180 महीने के अंशदान के बाद; स्थायी विकलांगता पर; या मृत्यु पर।'],
        ['क्या जाने से पहले आवेदन करूँ?','हाँ, जाने से कुछ समय पहले आवेदन करना बेहतर है। अनुरोध ड्राफ़्ट के रूप में सहेजा जाता है और अनुबंध रद्द होते ही स्वतः शुरू होता है।'],
        ['क्या शेष का कुछ हिस्सा निकाल सकता हूँ?','नहीं। पूरा देय शेष दिया जाता है, एकमुश्त या किस्तों में, और बाकी पर प्रतिफल जारी रहता है।'],
        ['क्या नियोक्ता के दावे मेरी बचत से कट सकते हैं?','नियोक्ता से 10 कार्य दिवसों में प्रमाण सहित आप पर बकाया किसी राशि की जानकारी माँगी जाती है। कोष तर्कसंगत निर्णय से निपटान तय करता है।'],
        ['क्या भुगतान राशि मैं स्वयं दर्ज करूँ?','नहीं। प्रणाली निपटान के बाद राशि गिनती है, और आप भुगतान तक अनुरोध पर नज़र रख सकते हैं।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'अंतरण और विदेश से पहुँच', body:
      T.qa([
        ['मेरी बचत किस खाते में भेजी जाएगी?','आपके सक्रिय स्थानीय बैंक खाते में, जो इलेक्ट्रॉनिक रूप से प्राप्त होता है और हाथ से दर्ज नहीं किया जाता।'],
        ['क्या राशि ओमान से बाहर के खाते में जा सकती है?','हाँ, असाधारण मामलों में, और केवल आपके अपने नाम के खाते में। अंतरण शुल्क और विनिमय दर का अंतर आप वहन करते हैं।'],
        ['अगर बैंक अंतरण लौटा दे?','आपको अंतरण विवरण सुधारने की सूचना दी जाती है, और सुधार व सत्यापन के बाद अंतरण फिर से किया जाता है।'],
        ['जाने के बाद खाते तक कैसे पहुँचूँ?','सीमित प्रवेश के माध्यम से: सिविल नंबर, फ़ोन और ईमेल, और ईमेल पर भेजा गया 5 मिनट के लिए मान्य एकबारगी कोड।'],
        ['विदेश से मैं क्या कर सकता हूँ?','शेष देखना, अंतरण विवरण अपडेट करना, भुगतान अनुरोध देना और उस पर नज़र रखना, और दस्तावेज़ अपलोड करना।'],
        ['क्या मैं ओमान में किसी को अपनी ओर से नियुक्त कर सकता हूँ?','हाँ, प्रणाली के भीतर से, या डिजिटल पहुँच संभव न हो तो ओमानी दूतावास या वाणिज्य दूतावास द्वारा प्रमाणित मुख्तारनामे से।']])
    },
    {ch:'गैर-ओमानी कामगार', k:'गैर-ओमानी कामगार', title:'मृत्यु, विकलांगता और समय-सीमा', body:
      T.qa([
        ['मृत्यु होने पर मेरी बचत का क्या होगा?','यह कानूनी उत्तराधिकारियों के लिए संपत्ति का हिस्सा है। राशि सक्षम न्यायालय को भेजी जाती है, जो इसे उनमें बाँटता है।'],
        ['मृत कामगार की ओर से आवेदन कौन करता है?','उत्तराधिकारियों में से कोई, या पहुँच रखने वाला कोई भी व्यक्ति, कानूनी उत्तराधिकार प्रमाणपत्र के साथ किसी अन्य की ओर से आवेदन करके।'],
        ['अगर अनुरोध जमा न हो सके?','आमतौर पर ऐसा तब होता है जब सिविल स्टेटस में मृत्यु दर्ज न हुई हो; पहले उसे अपडेट करना होगा।'],
        ['क्या स्थायी विकलांगता भुगतान का कारण है?','हाँ। स्थायी विकलांगता सिद्ध होने पर कामगार पूरी बचत का हकदार है।'],
        ['देर करने पर क्या मेरा अधिकार समाप्त हो जाएगा?','पात्रता तिथि से पाँच वर्ष बीतने पर दावा करने का अधिकार समाप्त हो जाता है।']])+
      T.nt('tip','अधिक जानकारी','विस्तृत चरण और स्क्रीनें <b>गैर-ओमानी कामगार मार्गदर्शिका</b> में हैं।')
    },
    {ch:'वैकल्पिक बचत', k:'वैकल्पिक बचत', title:'वैकल्पिक बचत में शामिल होना', body:
      T.qa([
        ['वैकल्पिक बचत में कौन शामिल हो सकता है?','निम्नलिखित चार समूहों में से 15 वर्ष या अधिक आयु का कोई भी व्यक्ति; बोर्ड अन्य समूह जोड़ सकता है:']])+
      T.cd([['बीमित ओमानी','सामाजिक बीमा शाखाओं में।'],['गैर-बीमित ओमानी','सामाजिक बीमा शाखाओं में।'],['गैर-ओमानी कामगार','अनिवार्य बचत के अतिरिक्त जो वे बचाएँ।'],['नियोक्ता','जो अपने कामगारों के लिए जमा करना चाहें।']])+
      T.qa([
        ['क्या शामिल होना अनिवार्य है?','नहीं। वैकल्पिक बचत पूरी तरह स्वैच्छिक है।'],
        ['मैं अनिवार्य बचत में पंजीकृत गैर-ओमानी कामगार हूँ। क्या शामिल हो सकता हूँ?','हाँ। आपकी जमा एकीकृत व्यक्तिगत खाते में अनिवार्य अंशदान से अलग स्रोत के रूप में दिखती है।'],
        ['पंजीकरण कैसे करूँ?','Thiqa से प्रवेश करें; प्रणाली आयु और पात्रता जाँचती है, प्रारंभिक जमा का बिल जारी करती है, और उसके भुगतान पर पंजीकरण पूरा होता है।']])
    },
    {ch:'वैकल्पिक बचत', k:'वैकल्पिक बचत', title:'जमा और भुगतान', body:
      T.qa([
        ['जमा की सीमाएँ क्या हैं?','प्रारंभिक जमा सहित हर जमा न्यूनतम 100 रियाल, और हर स्रोत के लिए अलग-अलग वार्षिक 36,000 रियाल तक; नियोक्ता की जमा की सीमा आपकी जमा से अलग है।'],
        ['क्या जमा के लिए अनुरोध देना होगा?','नहीं। जमा एक सीधा लेन-देन है जो आप जब चाहें अपने खाते से करते हैं।'],
        ['भुगतान कैसे करूँ?','इलेक्ट्रॉनिक भुगतान गेटवे या कोष के स्वीकृत भुगतान तरीकों में से किसी एक से।'],
        ['क्या जमा किस्तों में दी जा सकती है?','नहीं। जमा राशि एक बार में पूरी दी जाती है।'],
        ['जमा खाते में कब दिखती है?','भुगतान प्रदाता द्वारा राशि प्राप्ति की पुष्टि के बाद; अगले महीने से प्रतिफल मिलता है।'],
        ['क्या जमा का बिल रद्द हो सकता है?','हाँ, यदि भुगतान न हुआ हो और कोई भुगतान प्रयास जारी न हो।']])
    },
    {ch:'वैकल्पिक बचत', k:'वैकल्पिक बचत', title:'अधिशेष अंशदान और देनदारियाँ', body:
      T.qa([
        ['अधिशेष अंशदान क्या है?','यह <b>ओमानी कामगार</b> से संबंधित है: वृद्धावस्था, विकलांगता और मृत्यु शाखा की तय सीमा से अधिक अंशदान, जैसे कई अनुबंध होने पर, जो हर महीने बचत खाते में जाता है।'],
        ['क्या अधिशेष निकाल सकता हूँ?','हाँ, केवल <b>पिछले वर्ष</b> का, जनवरी–फ़रवरी में एक अनुरोध से, बिना प्रतिफल के।'],
        ['अगर जनवरी–फ़रवरी में अनुरोध न करूँ?','यह खाते में रहता है और भुगतान की शर्त पूरी होने पर पूरे शेष और प्रतिफल के साथ दिया जाता है।'],
        ['क्या कोष की देनदारियाँ अपनी बचत से चुका सकता हूँ?','हाँ, तुरंत अपने खाते से, यदि शेष पूरी देनदारी के लिए पर्याप्त हो। पहले वैकल्पिक शेष से, फिर अनिवार्य से।'],
        ['क्या मेरे अनुरोध के बिना कटौती हो सकती है?','हाँ, यदि कोष की देय देनदारियों में देरी हो; हर कटौती की सूचना दी जाती है।']])
    },
    {ch:'वैकल्पिक बचत', k:'वैकल्पिक बचत', title:'भुगतान और निकास', body:
      T.qa([
        ['भुगतान का हक़ कब है?','<b>ओमानी:</b> पेंशन सहित सेवा समाप्ति पर (आंशिक स्थायी व्यावसायिक विकलांगता पेंशन को छोड़कर) या एकमुश्त मुआवज़े पर। <b>गैर-ओमानी:</b> रोज़गार समाप्त होकर जाने पर, या बिना अनुबंध 3 महीने से अधिक रहने पर। <b>सभी:</b> 180 महीने के बाद, स्थायी विकलांगता या मृत्यु पर।'],
        ['क्या शेष का कुछ हिस्सा निकाल सकता हूँ?','नहीं। पूरा शेष एकमुश्त या किस्तों में दिया जाता है और बाकी पर प्रतिफल जारी रहता है। अपवाद पिछले वर्ष का अधिशेष अंशदान है।'],
        ['क्या वैकल्पिक बचत छोड़ सकता हूँ?','हाँ। निकास से नई जमा रुकती है, फिर नियमों के अनुसार भुगतान का आवेदन करते हैं। रोज़गार जारी रहने पर गैर-ओमानी की अनिवार्य बचत समाप्त नहीं होती।'],
        ['क्या छोड़ने के बाद फिर जुड़ सकता हूँ?','हाँ, बाद में फिर जुड़ सकते हैं।'],
        ['मृत्यु होने पर बचत का क्या होगा?','यह सक्षम न्यायालय को भेजी जाती है, जो इसे कानूनी उत्तराधिकारियों में बाँटता है।']])
    },
    {ch:'वैकल्पिक बचत', k:'वैकल्पिक बचत', title:'बाहर निकलने की सूचना और राशियों का पृथक्करण', body:
      T.qa([
        ['अगर मैं एक महीने में कोष को बाहर निकलने की सूचना न दूँ तो?','आपको बाहर निकलने या किसी शर्त के न रहने की सूचना देकर एक महीने में बचत का अनुरोध करना होता है। देरी होने पर, भागीदारी ख़त्म होने के बाद की अवधि पर एक साल तक केवल 2% न्यूनतम प्रतिफल मिलेगा, और उसके बाद कोई प्रतिफल नहीं।'],
        ['क्या वैकल्पिक बचत की राशि अनिवार्य बचत से अलग रखी जाती है?','कोष उन्हें अलग कर सकता है, जिसमें प्रतिफल दर, उसका न्यूनतम और भंडार शामिल हैं, और निर्णय होने पर इसकी घोषणा करेगा।']])
    }
  ]
};

/* ============================== FAQ — FILIPINO ============================== */
I18N.tl.faq = {
  label:'Mga Madalas Itanong', title:'Savings System — Mga Madalas Itanong',
  sub:'Maiikling sagot sa mga pinakakaraniwang tanong: mga pangkalahatang tanong, mga manggagawang hindi Omani, at optional savings.',
  aud:'mga manggagawang hindi Omani',
  about:'Tinitipon ng gabay na ito ang mga madalas itanong tungkol sa Savings System at ang maiikling sagot, na hinati sa mga pangkalahatang tanong, mga tanong ng mga manggagawang hindi Omani, at optional savings na bukas sa mga Omani, manggagawang hindi Omani at employer. Ang mga tanong ng employer ay nasa edisyong Arabe. Para sa buong hakbang at mga screen, tingnan ang Gabay para sa Manggagawang Hindi Omani.',
  pages:()=>[
    {ch:'Pangkalahatang tanong', k:'Pangkalahatang tanong', title:'Tungkol sa Savings System', body:
      T.qa([
        ['Ano ang Savings System?','Isang sistema ng Social Protection Fund na namamahala at nag-i-invest ng mandatory savings ng mga manggagawang hindi Omani at ng optional savings ng mga kwalipikado.'],
        ['Sino ang saver?','Sinumang kalahok sa Savings System, sapilitan man o boluntaryo.'],
        ['Ano ang pagkakaiba ng mandatory at optional savings?','Awtomatiko ang mandatory savings para sa lahat ng manggagawang hindi Omani, at ang employer ang nagbabayad. Boluntaryo ang optional savings, na may itinakdang limitasyon sa deposito.'],
        ['Pinapalitan ba ng sistema ang end-of-service gratuity?','Oo, para sa mga manggagawang hindi Omani, sa serbisyo pagkatapos magsimula ang sistema. Para sa naunang panahon, ang employer ang magpapasya para sa bawat manggagawa.'],
        ['Kailan magsisimula ang sistema?','Magsisimula ang awareness campaign sa Disyembre 2026. Rerepasuhin ng mga employer at manggagawa ang datos ng sahod hanggang 01/07/2027, at itatala ng mga employer ang desisyon sa naunang gratuity sa Hulyo 2027.']])
    },
    {ch:'Pangkalahatang tanong', k:'Pangkalahatang tanong', title:'Ang iyong account at kita', body:
      T.qa([
        ['Ano ang unified personal account?','Isang account para sa bawat nag-iipon, na hiwalay na ipinapakita ang bawat pinagmulan.'],
        ['Sa anong pera iniingatan ang ipon?','Lahat ng halaga sa account ay nasa Omani rial.'],
        ['Ini-invest ba ang aking ipon?','Oo. Ini-invest ng Fund ang pera ng sistema, at hinahati ang netong kita sa mga account ng mga nag-iipon.'],
        ['May pinakamababang kita ba?','Oo. Hindi bababa sa 2% bawat taon ang kita, para sa bawat taon nang hiwalay.'],
        ['May bayad ba ang pagdeposito?','Wala. Sa international transfer lamang ikaw ang magbabayad ng transfer fee at pagkakaiba sa exchange rate.']])
    },
    {ch:'Pangkalahatang tanong', k:'Pangkalahatang tanong', title:'Pagkuwenta at pag-anunsyo ng kita', body:
      T.qa([
        ['Paano at kailan kinukuwenta ang kita?','Buwan-buwan, batay sa balanse sa simula ng buwan, at idinaragdag sa balanse. Kumikita ang deposito simula sa susunod na buwan.'],
        ['Kailan inaanunsyo ang rate ng kita?','Bago ang 31 Marso ng susunod na taon. Hanggang doon, kinukuwenta sa minimum na 2%; kung mas mataas na rate ang maaprubahan, muling kukuwentahin.'],
        ['Paano itinatakda ang taunang rate ng kita?','Batay sa aktuwal o tinantiyang kita ng pamumuhunan ng pera ng sistema at sa 2% na minimum, matapos ibawas ang mga gastusing administratibo at operasyonal at mga reserba.'],
        ['Paano kung mabayaran ang ipon ko bago ianunsyo ang rate?','Ang kita para sa panahong hindi pa naiaanunsyo ay kinukuwenta sa 2% na minimum, at hindi na ito kinukuwentang muli pagkatapos ng anunsyo.']])
    },
    {ch:'Pangkalahatang tanong', k:'Pangkalahatang tanong', title:'Mga paraan ng payout at opisyal na impormasyon', body:
      T.qa([
        ['Paano binabayaran ang ipon?','Ayon sa kahilingan mo: isang bayad o hulugan. Patuloy na kumikita ang natitirang balanse hanggang maubos.'],
        ['Paano binabayaran ang hulugan?','Itinatakda mo nang maaga ang bilang ng hulog. Pantay na hinahati ang aprubadong halaga, ibinibigay ang unang hulog sa buwan pagkatapos ng pag-apruba, at walang hulog na mas mababa sa aprubadong buwanang minimum.'],
        ['Maaari bang magdagdag ng ibang kaso ng payout?','Oo. Maaaring magdagdag o magbago ng mga kaso ang Board ng Fund sa pamamagitan ng desisyong naglalahad ng batayan at mga patakaran nito.'],
        ['Saan makikita ang opisyal na impormasyon tungkol sa sistema?','Sa mga opisyal na channel ng Social Protection Fund at sa mga materyal na pang-impormasyon na inaaprubahan nito.']])
    },
    {ch:'Pangkalahatang tanong', k:'Pangkalahatang tanong', title:'Pag-access at mga serbisyo', body:
      T.qa([
        ['Paano ako magla-log in?','Sa digital identity gateway na <b>Thiqa</b>. Ipapakita ng sistema ang dashboard at mga serbisyo para sa iyong kategorya.'],
        ['Sa anong mga wika available ang serbisyo?','Arabe at Ingles, at maaaring ipakita ang mga screen sa ibang wika. Nasa ilang wika rin ang ilang gabay, kasama ang gabay na ito.'],
        ['Makakatanggap ba ako ng abiso?','Oo. Inaabisuhan ka sa bawat galaw sa iyong balanse at sa anumang pagbabagong nakaaapekto sa pagkuwenta nito.'],
        ['Maaari ba akong magtalaga ng kinatawan?','Oo. Pipiliin mo ang mga pahintulot at panahon at ilalakip ang sertipikadong power of attorney. Maaari mo itong kanselahin anumang oras.'],
        ['Paano magreklamo o magtanong?','Sa loob ng sistema: piliin ang paksa, isulat ang reklamo at maglakip ng dokumento kung kailangan. Bibigyan ka ng reference number para masubaybayan ito.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Pagpaparehistro at kontribusyon', body:
      T.qa([
        ['Kailangan ko bang magparehistro?','Hindi. Awtomatikong nirerehistro ang lahat ng manggagawang hindi Omani mula sa datos ng kontrata sa Ministry of Labour.'],
        ['Ibabawas ba sa sahod ko ang kontribusyon?','Hindi. Ang kontribusyon ay 9% ng buong basic wage at ang employer lamang ang nagbabayad.'],
        ['May limitasyon ba ang sahod na ginagamit?','Wala. Kinukuwenta ito sa buong basic wage, walang limitasyon.'],
        ['Ako ay 60 taong gulang o higit pa. Saklaw ba ako?','Oo. Nirerehistro ka sa savings at kinukuwenta ang iyong kontribusyon.'],
        ['Tuloy ba ang kontribusyon sa unpaid leave?','Oo, at ang employer ang nagbabayad.'],
        ['Kailan humihinto ang kontribusyon?','Kapag naging inactive ang status mo sa sistema ng Ministry of Labour, gaya ng pagtatapos ng kontrata o pag-alis sa trabaho. Ang buwang iyon ay kinukuwenta ayon sa mga araw na nagtrabaho ka.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Pagpaparehistro at pagpasok ng kontribusyon', body:
      T.qa([
        ['Rehistrado ba ako kung rehistrado ako sa isang sangay ng social insurance?','Oo. Ang hindi Omani na manggagawa sa Oman ay itinuturing na rehistrado sa Savings System kapag rehistrado sa alinmang sangay ng social insurance.'],
        ['Paano kung hindi ako nairehistro ng employer sa oras?','Maaari kang irehistro ng Fund nang retroaktibo kapag napatunayang hindi ka nairehistro, pero hindi bago ang petsa ng pagsisimula ng sistema.'],
        ['Kailan pumapasok ang kontribusyon sa account ko?','Pagkatapos bayaran at ma-settle ng employer ang buwanang invoice. Kumikita ito mula sa buwan pagkatapos itong maipasok.'],
        ['Kinukuwenta ba ang kontribusyon sa kabuuang sahod?','Hindi. Sa basic wage lamang, walang allowance.'],
        ['Mababayaran ba ang ipon ko kung lumipat ako sa bagong kontrata?','Hindi. Nagpapatuloy ang account mo, at hindi nagdudulot ng payout ang pagtatapos ng dating kontrata habang may iba kang kontrata sa oras ng pag-apply.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Ang nakarehistrong sahod mo', body:
      T.qa([
        ['Paano ko malalaman ang nakarehistrong sahod ko?','Ipinapakita sa iyong account ang basic wage at petsa ng simula nito, ayon sa natanggap mula sa Ministry of Labour, at inaabisuhan ka sa anumang pagbabago.'],
        ['Paano kung mali ang sahod bago ang launch?','Hanggang 01/07/2027, maaari mong kumpirmahin ang datos, o hilingin sa employer na repasuhin ito sa pamamagitan ng paglalagay ng tamang sahod at petsa na may sumusuportang dokumento.'],
        ['Paano tumutol sa sahod pagkatapos noon?','Sa loob ng <b>90 araw</b> mula nang irehistro o baguhin ang sahod: ilagay ang tamang sahod at petsa ng simula at maglakip ng patunay, gaya ng kontrata o payslip.'],
        ['Paano kung hindi sumagot ang employer?','May 30 araw ang employer para sumagot. Kung hindi, aaprubahan ang sahod sa iyong pagtutol.'],
        ['Paano kung tanggihan ng employer ang pagtutol?','Ipapaalam ng sistema kung paano magsampa ng labour complaint sa Ministry of Labour. Maaari mong i-update ang kahilingan sa resulta ng reklamo o desisyon ng korte.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Gratuity ng naunang serbisyo', body:
      T.qa([
        ['Ano ang mangyayari sa gratuity ko bago ang sistema?','Sa Hulyo 2027 pipili ang employer ng isang aksyon para rito, at aabisuhan ka sa desisyon at dokumento nito.'],
        ['Ano ang mga posibleng aksyon?','Ilipat ang halaga sa iyong bank account, ideposito sa iyong savings account, o ipagpaliban ang bayad hanggang matapos ang kontrata.'],
        ['Paano kung walang desisyon ang employer?','Awtomatikong ipapatupad ang pagpapaliban hanggang matapos ang kontrata, at aabisuhan ka.'],
        ['Kung ideposito ang gratuity sa account ko, may kita ba ito?','Oo. Lalabas ito bilang opening balance at kikita simula sa buwan pagkatapos ng deposito.'],
        ['Paano kung sa tingin ko ay mali ang desisyon?','Maaari mong itala na hindi ito tama, para sa dokumentasyon lamang; hindi nito binabago ang desisyon. Para sa iyong karapatan bilang manggagawa, lumapit sa kinauukulang awtoridad.'],
        ['Makikita ko ba ang tinatayang halaga ng gratuity?','Oo. Ipinapakita ito ng sistema kasama ang binilang na panahon ng serbisyo at huling nakarehistrong basic wage.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Ang employer at ang account mo', body:
      T.qa([
        ['Paano kung huli magbayad ng kontribusyon ang employer?','Hindi apektado ang iyong balanse, kita at payout. Sisingilin ng Fund ang huling bayad mula sa employer.'],
        ['Nakikita ba ng employer ang balanse ko?','Hindi. Ang idineposito lamang nito ang nakikita ng employer, hindi ang iyong kita o sariling deposito.'],
        ['Ano ang mangyayari sa account ko kung lumipat ako sa ibang employer?','Mananatili ang account at balanse mo, at ang bagong employer ang magbabayad ng kontribusyon mula sa petsa ng pagpasok mo.'],
        ['Maaari bang magdeposito ng dagdag ang employer para sa akin?','Oo, at magiging iyo ang halaga kapag naidagdag na sa account mo.'],
        ['Maaari ba akong mag-ipon ng dagdag nang sarili?','Oo, sa optional savings, na may minimum na 100 OMR bawat deposito.'],
        ['Bakit kailangang i-verify ang email at numero ng telepono?','Para matanggap ang mga abiso at verification code, at dahil kailangan ang mga ito para mag-log in mula sa labas ng Oman pagkaalis mo.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Payout ng ipon', body:
      T.qa([
        ['Kailan ko matatanggap ang ipon ko?','Kapag natapos ang trabaho at umalis ka ng Oman, o nanatili nang higit 3 buwan nang walang bagong kontrata; pagkatapos ng 180 buwan ng kontribusyon; sa permanenteng kapansanan; o sa pagkamatay.'],
        ['Mag-a-apply ba ako bago umalis?','Oo, mas mabuting mag-apply ilang panahon bago umalis. Ise-save ito bilang draft at awtomatikong magsisimula kapag kinansela ang kontrata.'],
        ['Maaari ba akong mag-withdraw ng bahagi ng balanse?','Hindi. Ibinabayad ang buong balanseng dapat bayaran, isahan o hulugan, at patuloy na kumikita ang natitira.'],
        ['Maaari bang ibawas sa ipon ko ang singil ng employer?','Hihilingin sa employer, sa loob ng 10 araw ng trabaho, na ipahayag nang may patunay ang anumang utang mo rito. Ang Fund ang magpapasya sa settlement sa makatwirang desisyon.'],
        ['Ako ba ang maglalagay ng halaga ng payout?','Hindi. Kinukuwenta ito ng sistema pagkatapos ng settlement, at masusubaybayan mo ang kahilingan hanggang sa bayad.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Transfer at pag-access mula sa ibang bansa', body:
      T.qa([
        ['Saang account ililipat ang ipon ko?','Sa aktibo mong lokal na bank account, na kinukuha nang elektroniko at hindi manu-manong inilalagay.'],
        ['Maaari bang ipadala sa account sa labas ng Oman?','Oo, sa mga pambihirang kaso, at sa account lamang na nasa iyong pangalan. Ikaw ang magbabayad ng transfer fee at pagkakaiba sa exchange rate.'],
        ['Paano kung ibalik ng bangko ang transfer?','Aabisuhan kang itama ang detalye ng transfer, at muling ipapadala kapag naitama at na-verify.'],
        ['Paano ko maa-access ang account pagkaalis?','Sa limitadong login: civil number, telepono at email, at one-time code na ipinapadala sa email, valid nang 5 minuto.'],
        ['Ano ang magagawa ko mula sa ibang bansa?','Tingnan ang balanse, i-update ang detalye ng transfer, magsumite at sumubaybay ng payout request, at mag-upload ng dokumento.'],
        ['Maaari ba akong magtalaga ng kinatawan sa Oman?','Oo, sa loob ng sistema, o sa power of attorney na sertipikado ng embahada o konsulado ng Oman kung hindi posible ang digital access.']])
    },
    {ch:'Manggagawang hindi Omani', k:'Manggagawang hindi Omani', title:'Pagkamatay, kapansanan at taning', body:
      T.qa([
        ['Ano ang mangyayari sa ipon ko kung ako ay mamatay?','Bahagi ito ng ari-arian para sa mga legal na tagapagmana. Ililipat ang halaga sa kinauukulang korte, na siyang maghahati nito sa kanila.'],
        ['Sino ang mag-a-apply para sa namatay na manggagawa?','Isa sa mga tagapagmana, o sinumang may access, sa pag-apply para sa iba kasama ang legal na sertipiko ng pagmamana.'],
        ['Paano kung hindi maisumite ang kahilingan?','Karaniwan itong nangyayari kapag hindi pa naitala ang pagkamatay sa Civil Status; kailangan muna itong i-update.'],
        ['Dahilan ba ng payout ang permanenteng kapansanan?','Oo. May karapatan ang manggagawa sa buong ipon kapag napatunayan ang permanenteng kapansanan.'],
        ['Mawawala ba ang karapatan ko kung maantala ako?','Nawawala ang karapatang mag-claim limang taon mula sa petsa ng karapatan.']])+
      T.nt('tip','Karagdagang impormasyon','Nasa <b>Gabay para sa Manggagawang Hindi Omani</b> ang detalyadong hakbang at mga screen.')
    },
    {ch:'Optional savings', k:'Optional savings', title:'Pagsali sa optional savings', body:
      T.qa([
        ['Sino ang maaaring sumali sa optional savings?','Sinumang 15 taong gulang pataas mula sa sumusunod na apat na grupo; maaaring magdagdag ang Board ng ibang grupo:']])+
      T.cd([['Mga insured na Omani','sa mga sangay ng social insurance.'],['Mga hindi insured na Omani','sa mga sangay ng social insurance.'],['Mga manggagawang hindi Omani','para sa iniipon nila nang higit sa mandatory savings.'],['Mga employer','na nais magdeposito para sa kanilang mga manggagawa.']])+
      T.qa([
        ['Sapilitan ba ang pagsali?','Hindi. Ganap na boluntaryo ang optional savings.'],
        ['Ako ay manggagawang hindi Omani sa mandatory savings. Maaari ba akong sumali?','Oo. Lalabas ang deposito mo sa unified personal account bilang hiwalay na pinagmulan mula sa mandatory contributions.'],
        ['Paano magparehistro?','Mag-log in sa Thiqa; susuriin ang edad at pagiging kwalipikado, maglalabas ng initial deposit invoice, at kumpleto ang rehistro kapag nabayaran ito.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Deposito at pagbabayad', body:
      T.qa([
        ['Ano ang mga limitasyon sa deposito?','Hindi bababa sa 100 OMR bawat deposito, kasama ang una, at hanggang 36,000 OMR bawat taon para sa bawat pinagmulan; may sariling limitasyon ang deposito ng employer.'],
        ['Kailangan ba ng kahilingan para magdeposito?','Hindi. Direktang transaksyon ang deposito na ginagawa mo mula sa account anumang oras.'],
        ['Paano magbayad?','Sa e-payment gateway o sa isa sa mga aprubadong paraan ng pagbabayad ng Fund.'],
        ['Maaari bang hulugan ang deposito?','Hindi. Isang beses at buo ang bayad sa deposito.'],
        ['Kailan lalabas ang deposito sa account?','Kapag nakumpirma ng payment provider na natanggap ang halaga; kikita simula sa susunod na buwan.'],
        ['Maaari bang kanselahin ang deposit invoice?','Oo, kung hindi pa bayad at walang kasalukuyang pagtatangkang magbayad.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Contribution surplus at obligasyon', body:
      T.qa([
        ['Ano ang contribution surplus?','Para sa <b>mga manggagawang Omani</b>: kontribusyong lampas sa itinakdang limitasyon ng sangay ng katandaan, kapansanan at kamatayan, gaya ng may ilang kontrata, na buwanang inililipat sa savings account.'],
        ['Maaari ko bang i-withdraw ang surplus?','Oo, ang surplus lamang ng <b>nakaraang taon</b>, sa isang kahilingan sa Enero at Pebrero, walang kita.'],
        ['Paano kung hindi ako humiling sa Enero o Pebrero?','Mananatili ito sa account at ibabayad kasama ng buong balanse at kita kapag natugunan ang kondisyon ng payout.'],
        ['Maaari ko bang bayaran ang obligasyon sa Fund mula sa ipon?','Oo, agad mula sa account, kung sapat ang balanse sa buong obligasyon. Kukunin muna sa optional balance, saka sa mandatory.'],
        ['Maaari bang may ibawas nang walang kahilingan ko?','Oo, kung huli ka sa pagbabayad ng obligasyon sa Fund; inaabisuhan ka sa bawat bawas.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Payout at paglabas', body:
      T.qa([
        ['Kailan ako may karapatan sa payout?','<b>Omani:</b> sa pagtatapos ng serbisyo na may pensiyon (maliban sa partial permanent occupational disability pension) o lump-sum compensation. <b>Hindi Omani:</b> kapag natapos ang trabaho at umalis, o nanatili nang higit 3 buwan nang walang kontrata. <b>Lahat:</b> pagkatapos ng 180 buwan, permanenteng kapansanan, o kamatayan.'],
        ['Maaari bang i-withdraw ang bahagi ng balanse?','Hindi. Ibinabayad ang buong balanse, isahan o hulugan, at patuloy na kumikita ang natitira. Maliban sa surplus ng nakaraang taon.'],
        ['Maaari ba akong umalis sa optional savings?','Oo. Ititigil nito ang bagong deposito, at saka ka mag-a-apply ng payout ayon sa patakaran. Hindi nito tinatapos ang mandatory savings ng hindi Omani habang may trabaho.'],
        ['Maaari ba akong sumali muli?','Oo, maaari kang sumali muli sa ibang pagkakataon.'],
        ['Ano ang mangyayari sa ipon ko kung ako ay mamatay?','Ililipat ito sa kinauukulang korte, na maghahati nito sa mga legal na tagapagmana.']])
    },
    {ch:'Optional savings', k:'Optional savings', title:'Abiso ng pag-alis at paghihiwalay ng pondo', body:
      T.qa([
        ['Paano kung hindi ko maabisuhan ang Fund ng pag-alis ko sa loob ng isang buwan?','Dapat mong abisuhan ang Fund ng pag-alis mo o pagkawala ng anumang kondisyon at hilingin ang ipon mo sa loob ng isang buwan. Kung maantala, ang panahon pagkatapos mong huminto ay kikita lamang ng 2% na minimum sa loob ng isang taon, at wala nang kita pagkatapos nito.'],
        ['Hiwalay ba ang pondo ng optional savings sa mandatory?','Maaaring paghiwalayin ito ng Fund, kasama ang rate ng kita, ang minimum nito at ang mga reserba, at iaanunsyo ito kung mapagpasyahan.']])
    }
  ]
};
