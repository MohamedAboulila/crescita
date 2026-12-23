/* Crescita — Arabic layer.
   One language per view: this file swaps the page's text, sets lang/dir, and
   keeps dynamic content (the assessment) in step as it renders.
   Strings live in T, keyed by the English source text. */
(() => {
  "use strict";
  const T = {
"Crescita is a growth consultancy for established companies that have stopped compounding. We diagnose the single constraint capping your results, across strategy, acquisition, conversion, retention, analytics and experimentation, and then we work on that instead of on more activity.": "Crescita شركة استشارات نمو للشركات القائمة التي توقف نموّها المركّب. نحدّد القيد الواحد الذي يقيّد نتائجك، عبر الاستراتيجية والاكتساب والتحويل والاحتفاظ والتحليلات والتجريب، ثم نعمل على هذا القيد بدلًا من مزيد من النشاط.",
"He started Crescita because the same pattern kept repeating: companies spending more to fix a problem that was never in the channel. The work that changed the trajectory was usually smaller, less visible, and somewhere else entirely.": "بدأ Crescita لأن النمط نفسه كان يتكرر: شركات تدفع أكثر لإصلاح مشكلة لم تكن في القناة أبدًا. والعمل الذي غيّر المسار كان عادة أصغر، وأقل ظهورًا، وفي مكان آخر تمامًا.",
"We go into the business: the funnel, the channel economics, the data you make decisions with, and the evidence from your customers. You get the constraint named, the evidence behind it, and what it would take to move it.": "ندخل إلى العمل نفسه: المسار، واقتصاديات القنوات، والبيانات التي تتخذ بها القرارات، والأدلة من عملائك. تحصل على القيد مسمّى، والأدلة التي تسنده، وما يتطلبه تحريكه.",
"Fifteen questions across the six areas, on a five-point scale, with no name or email needed to start. You get a directional read of where the system is weakest and an assessment ID you can bring to a conversation.": "خمسة عشر سؤالًا على المجالات الستة، بمقياس من خمس درجات، دون اسم أو بريد إلكتروني للبدء. تحصل على قراءة أولية لأضعف نقطة في النظام، وعلى معرّف تقييم يمكنك أن تأتي به إلى محادثة.",
"Crescita can interpret these signals, name the first constraint worth attacking, and turn the findings into a focused growth plan. Leave your details and you will get a reply with a read of your results.": "تستطيع Crescita قراءة هذه الإشارات، وتسمية أول قيد يستحق العمل عليه، وتحويل النتائج إلى خطة نمو مركزة. اترك بياناتك وسيصلك رد بقراءة لنتائجك.",
"Your scores are close together, so there isn’t a strong relative low point. Choose the area most connected to the decision in front of you, then check it against customer and commercial evidence.": "درجاتك متقاربة، فلا توجد نقطة ضعف نسبية واضحة. اختر المجال الأكثر ارتباطًا بالقرار الذي أمامك، ثم تحقّق منه مقابل أدلة العملاء والأدلة التجارية.",
"Fees are agreed once the diagnostic scope is clear. Nothing on this page is a price, and the assessment is free because it is how we both find out whether there is a reason to talk.": "تُتفق الأتعاب بعد وضوح نطاق التشخيص. لا يوجد سعر على هذه الصفحة، والتقييم مجاني لأنه الطريقة التي نعرف بها نحن الاثنان إن كان هناك سبب للحديث.",
"Your average self-rating is {x} out of 5, with scores clustered across the six areas. Use this as a broad reflection, then choose the area most relevant to your next decision.": "متوسط تقييمك الذاتي {x} من 5، والدرجات متقاربة عبر المجالات الستة. اعتبره انعكاسًا عامًا، ثم اختر المجال الأقرب لقرارك القادم.",
"Crescita is run by Mohamed Abolila, a growth marketer in Cairo. Before Crescita, he worked on P&G e-commerce campaigns at Publicis Media and on growth at Camlist.": "Crescita يديرها محمد أبوليلة، مسوّق نمو في القاهرة. قبل Crescita، عمل على حملات التجارة الإلكترونية لعلامات P&G عبر Publicis Media، وعلى النمو في Camlist.",
"{t} is your lowest relative score. Treat it as a question to investigate alongside customer behaviour and business context—not as proof of the constraint.": "{t} هي أدنى درجة نسبية لديك. تعامل معها كسؤال يستحق التحقيق مع سلوك العملاء وسياق العمل، لا كدليل على القيد.",
" is your lowest relative score. Treat it as a question to investigate alongside customer behaviour and business context—not as proof of the constraint.": " هي أدنى درجة نسبية لديك. تعامل معها كسؤال يستحق البحث إلى جانب سلوك العملاء وسياق العمل، لا كدليل قاطع على العائق.",
"This is your lowest relative rating at {x} out of 5. Check it against customer conversations and operating evidence before treating it as a constraint.": "هذا أدنى تقييم نسبي لديك عند {x} من 5. تحقّق منه مقابل أحاديث العملاء والأدلة التشغيلية قبل أن تعتبره قيدًا.",
"When growth flattens, the instinct is to do more of what worked. That usually makes the real constraint harder to see, because more activity hides it.": "عندما يستوي النمو، تكون الغريزة هي فعل المزيد من ما نجح سابقًا. وهذا غالبًا يجعل القيد الحقيقي أقل وضوحًا، لأن النشاط الزائد يخفيه.",
"A prioritised plan for the next two to four quarters: what to do first, what to stop, and how each move gets measured so you know whether it worked.": "خطة مرتبة بالأولوية للربعين أو الأرباع الأربعة القادمة: ما يُنفَّذ أولًا، وما يتوقف، وكيف يُقاس كل تحرّك لتعرف إن كان قد نجح.",
"Each category is an average of your self-ratings on a five-point scale. The result is directional: it is not an external benchmark or a diagnosis.": "كل فئة تمثل متوسط تقييمك الذاتي من خمس درجات. النتيجة استرشادية وليست معيارًا خارجيًا أو تشخيصًا.",
" out of 5, with scores clustered across the six areas. Use this as a broad reflection, then choose the area most relevant to your next decision.": " من ٥، والدرجات متقاربة بين المجالات الستة. استخدمها كقراءة عامة ثم اختر المجال الأقرب إلى قرارك التالي.",
"No name or email is required. Your answers are saved under a unique assessment ID so you can bring your results to a conversation with Crescita.": "لا حاجة إلى اسم أو بريد إلكتروني. تُحفظ إجاباتك تحت معرّف تقييم خاص، لتحضر نتائجك إلى محادثة مع Crescita.",
"Fifteen questions, five-point scale, no name or email to begin. You will see which of the six areas is weakest, and what to investigate first.": "خمسة عشر سؤالًا، مقياس من خمس درجات، دون اسم أو بريد للبدء. سترى أي المجالات الستة أضعف، وما يستحق التحقيق أولًا.",
"The tactic that worked last year keeps running after the conditions that made it work have gone. It is not a bad tactic, it is a spent one.": "يستمر التكتيك الذي نجح العام الماضي بعد أن زالت الظروف التي جعلته ينجح. المشكلة ليست في التكتيك، بل إنه استُنفد.",
"The constraint is rarely where the dashboard is loudest. These are the six places we look, and we look at all of them before naming one.": "القيد نادرًا ما يكون حيث تكون لوحة المؤشرات أعلى صوتًا. هذه هي الأماكن الستة التي ننظر إليها، وننظر إليها كلها قبل أن نسمّي واحدًا.",
"Several categories share the lowest score. Look at how they connect in the customer journey before deciding which one to address first.": "عدة مجالات تتشارك أدنى درجة. انظر كيف ترتبط في رحلة العميل قبل أن تقرر أيها تعالجه أولًا.",
"Most of the value of a diagnostic comes from being able to see the whole business. That is not right for every company at every stage.": "معظم قيمة التشخيص تأتي من القدرة على رؤية العمل كله. وهذا لا يناسب كل شركة في كل مرحلة.",
"A visible symptom gets treated as the cause. Spend goes up, the number does not move, and the same problem survives another quarter.": "تُعامَل الأعراض الظاهرة كأنها السبب. يرتفع الإنفاق ولا يتحرك الرقم، وتبقى المشكلة نفسها ربعًا آخر.",
"Answer 15 questions to get a clearer view of your growth system, where momentum may be getting lost, and what to investigate next.": "أجب عن ١٥ سؤالًا لفهم منظومة النمو لديك، ومعرفة أين يتعثر التقدم، وما الذي يستحق البحث بعد ذلك.",
"Your average self-rating is {x} out of 5. {t} sits lowest relative to your other areas; explore what may be behind that signal.": "متوسط تقييمك الذاتي {x} من 5. {t} في أدنى مستوى نسبيًا بين مجالاتك؛ استكشف ما قد يكون خلف هذه الإشارة.",
"These categories share your lowest relative score. Look for a connection between them before choosing a specific intervention.": "هذه المجالات تتشارك أدنى درجة نسبية. ابحث عن رابط بينها قبل اختيار تدخل محدد.",
"Your highest relative rating is {x} out of 5. Consider how this area supports the rest of the customer and commercial system.": "أعلى تقييم نسبي لديك {x} من 5. فكّر كيف يدعم هذا المجال بقية النظام التجاري ورحلة العميل.",
"We stay alongside your team, run the experiments, read the results with you, and adjust the plan as the constraint moves.": "نبقى إلى جانب فريقك، ونجري التجارب، ونقرأ النتائج معك، ونعدّل الخطة مع تحرّك القيد.",
"Last round: analytics and experimentation. These show how far you can trust your numbers and how fast your team learns.": "الجولة الأخيرة: التحليلات والتجريب. توضحان إلى أي مدى تثق بأرقامك، ومدى سرعة تعلّم فريقك.",
"Your average self-rating is {x} out of 5. {t} share the lowest relative score. Explore how those areas may connect.": "متوسط تقييمك الذاتي {x} من 5. {t} تتشاركان أدنى درجة نسبية. استكشف كيف قد ترتبط هذه المجالات.",
"Your highest scores are close together. Look at how these strengths reinforce one another in the customer journey.": "أعلى درجاتك متقاربة. انظر كيف تعزز هذه النقاط بعضها في رحلة العميل.",
"Your scores are clustered. Use business context and the decision in front of you to choose where to look first.": "درجاتك متجمعة. استخدم سياق العمل والقرار الذي أمامك لتختار من أين تبدأ.",
" out of 5. Check it against customer conversations and operating evidence before treating it as a constraint.": " من ٥. قارنه بمحادثات العملاء وأدلة التشغيل قبل اعتباره عائقًا.",
"Too many plausible ideas compete for the same budget, so none of them gets enough of it to prove anything.": "أفكار كثيرة تبدو منطقية تتنافس على الميزانية نفسها، فلا تحصل أي منها على ما يكفي لإثبات نفسها.",
"Each step exists to earn the next one. Nothing is sold before you have seen what the previous step found.": "كل خطوة موجودة لتستحق ما بعدها. لا نبيع شيئًا قبل أن ترى ما وجدته الخطوة السابقة.",
"Next: conversion and retention. These show whether the demand you create turns into customers who stay.": "التالي: التحويل والاحتفاظ. يوضحان إن كان الطلب الذي تصنعه يتحول إلى عملاء يبقون.",
"There is no account team here. The person who diagnoses the constraint is the person who does the work.": "لا يوجد فريق حسابات هنا. من يشخّص القيد هو من ينفّذ العمل.",
"How confident are you that your target customers immediately understand why they should choose you?": "ما مدى ثقتك في أن العملاء المستهدفين يفهمون فورًا سبب اختيارهم لك؟",
"Existing customers are usually the cheapest growth, and not working them leaves that on the table.": "العملاء الحاليون عادة أرخص نمو متاح، وعدم العمل عليهم يترك ذلك على الطاولة.",
"When several growth opportunities compete for attention, how does your team decide what to pursue?": "عندما تتنافس فرص نمو متعددة، كيف يقرر فريقك ما الذي سيتابعه؟",
" out of 5. Consider how this area supports the rest of the customer and commercial system.": " من ٥. فكّر في كيفية دعم هذا المجال لبقية منظومة العملاء والأعمال.",
"Why customers stay, why they leave, and what a second purchase is worth against the first.": "لماذا يبقى العملاء، ولماذا يرحلون، وقيمة الشراء الثاني مقابل الأول.",
"Which channels pay back, what they really cost, and how dependent you are on one of them.": "أي القنوات تعيد ما يُنفق عليها، وكم تكلّف فعلًا، ومدى اعتمادك على قناة واحدة.",
"When an important growth metric suddenly changes, what does your team usually do first?": "ما أول ما يفعله فريقك عند تغير مؤشر نمو مهم فجأة؟",
"More clarity or consistency. A lower score is a prompt to investigate, not a verdict.": "وضوح أو انتظام أكبر. الدرجة الأقل إشارة تستحق البحث، وليست حكمًا نهائيًا.",
"Validate the measures behind growth decisions and find where confidence breaks down.": "تحقق من المقاييس وراء قرارات النمو وحدد مواضع ضعف الثقة.",
"When priorities are decided ad hoc, the loudest idea tends to win over the best one.": "عندما تُحدد الأولويات بشكل عابر، تفوز الفكرة الأعلى صوتًا على أفضل الأفكار.",
"Which numbers you can trust, and which decisions they are actually good enough for.": "أي الأرقام يمكنك الوثوق بها، وأي القرارات تكفي لها فعلًا.",
" sits lowest relative to your other areas; explore what may be behind that signal.": " يأتي في أدنى ترتيب نسبي بين المجالات؛ ابحث عمّا قد يفسر هذا المؤشر.",
"Without a clear constraint, every channel and tactic competes for the same budget.": "بلا قيد واضح، تتنافس كل القنوات والتكتيكات على الميزانية نفسها.",
"A plan for the next 6 to 12 months is what lets a team say no to the wrong ideas.": "خطة للأشهر الستة إلى الاثني عشر القادمة هي ما يسمح للفريق بأن يقول لا للأفكار الخاطئة.",
"How often does what your team learns directly influence its next growth decision?": "كم مرة تؤثر الدروس التي يتعلمها الفريق مباشرةً في قرار النمو التالي؟",
"Leaning on one channel means a single algorithm or price change can stall growth.": "الاعتماد على قناة واحدة يعني أن تغيّر خوارزمية أو سعر واحد قد يوقف النمو.",
"Map customer behaviour and identify which part of the journey is limiting action.": "ارسم سلوك العميل وحدد الجزء الذي يعيق تقدمه في الرحلة.",
"Not knowing which channels pay back makes it easy to keep funding the wrong ones.": "عدم معرفة القنوات التي تعيد الاستثمار يجعل تمويل القنوات الخاطئة أمرًا سهلًا.",
"We couldn’t send that. Check your connection and try again, or email me directly.": "لم نتمكن من الإرسال. تحقّق من اتصالك وحاول مرة أخرى، أو راسلنا مباشرة.",
"If your biggest acquisition channel stopped working tomorrow, what would happen?": "ماذا سيحدث إذا توقفت أكبر قناة اكتساب لديك غدًا؟",
"When low conversion has no routine response, the same problems keep coming back.": "عندما لا يكون لانخفاض التحويل استجابة روتينية، تعود المشكلات نفسها.",
"You can give one senior person to work with us for the length of the diagnostic.": "يمكنك تخصيص شخص واحد من الإدارة العليا للعمل معنا خلال التشخيص.",
"Build a clearer loop from hypothesis to experiment, measurement, and learning.": "أنشئ دورة أوضح تبدأ بالفرضية ثم التجربة والقياس والتعلم.",
"Every answer in this round sat at the same level. Asked “{q}”, you said “{a}”.": "كل إجابات هذه الجولة على المستوى نفسه. عند السؤال «{q}»، أجبت «{a}».",
"How well do you understand where potential customers drop out of your journey?": "ما مدى فهمك للنقاط التي يغادر عندها العملاء المحتملون رحلتهم؟",
"If new customers arrive unpredictably, forecasting spend and hiring gets hard.": "إذا وصل العملاء الجدد بشكل غير متوقع، يصعب توقع الإنفاق والتوظيف.",
"You have a product people already pay for, and growth has flattened or slowed.": "لديك منتج يدفع الناس مقابله بالفعل، والنمو استوى أو تباطأ.",
"Clarify the growth constraint, priorities, and assumptions driving decisions.": "وضّح عائق النمو والأولويات والافتراضات التي توجه القرارات.",
"How deliberately does your business increase the value of existing customers?": "إلى أي مدى تعمل شركتك على زيادة قيمة العملاء الحاليين؟",
"If visitors don't get the offer quickly, more traffic only buys more bounces.": "إن لم يفهم الزائر العرض سريعًا، فالمزيد من الزيارات يشتري المزيد من المغادرات فقط.",
"Extremely well — we can identify the important drop-offs and why they happen": "نفهم ذلك جيدًا جدًا ونحدد نقاط الانقطاع المهمة وأسبابها",
"How fast you can test a belief and learn something you can act on next week.": "كم يمكنك اختبار فكرة بسرعة وأن تتعلم شيئًا تفعله الأسبوع القادم.",
"How confidently can you explain the economics of your acquisition channels?": "ما مدى ثقتك في شرح اقتصاديات قنوات الاكتساب؟",
"Without knowing why customers stay or leave, retention work is aimed blind.": "بلا معرفة سبب بقاء العملاء أو رحيلهم، يُنفَّذ عمل الاحتفاظ بلا هدف.",
"Spend and headcount have gone up while the numbers stayed where they were.": "ارتفع الإنفاق وعدد الفريق بينما بقيت الأرقام مكانها.",
"Where you compete, who you serve, and what you are deliberately not doing.": "أين تنافس، ولمن تخدم، وما تختار ألا تفعله.",
"The assessment service did not load. Check your connection and try again.": "لم تُحمَّل خدمة التقييم. تحقّق من اتصالك وحاول مرة أخرى.",
"A growth consultancy for established companies whose growth has stalled.": "شركة استشارات نمو للشركات القائمة التي توقف نموّها.",
"We have a deliberate system for retention, repeat purchase, or expansion": "لدينا نظام مقصود للاحتفاظ أو الشراء المتكرر أو التوسع",
"Extremely confident — our important metrics are reliable and understood": "واثقون جدًا؛ مؤشراتنا المهمة موثوقة ومفهومة",
"Your score is sent with your message. Your email is only used to reply.": "تُرسل درجتك مع رسالتك. يُستخدم بريدك للرد فقط.",
" share the lowest relative score. Explore how those areas may connect.": " تتشارك أدنى درجة نسبية. استكشف ما قد يربط بينها.",
"Nothing in this round looks urgent. The weakest spot is still {t}: {n}": "لا شيء في هذه الجولة يبدو عاجلًا. أضعف نقطة تبقى {t}: {n}",
"We couldn’t save your assessment. Check your connection and try again.": "لم نتمكن من حفظ تقييمك. تحقّق من اتصالك وحاول مرة أخرى.",
"Extremely well — we actively measure and investigate these behaviours": "نفهم ذلك جيدًا جدًا ونعمل على قياس هذه السلوكيات ودراستها",
"How clear is your company's growth strategy for the next 6–12 months?": "ما مدى وضوح استراتيجية نمو شركتك خلال الأشهر الستة إلى الاثني عشر المقبلة؟",
"Some answers are missing. Please review the assessment and try again.": "بعض الإجابات ناقصة. راجع التقييم وحاول مرة أخرى.",
"Where intent is lost between the first click and the paying customer.": "أين تُفقد النية بين أول نقرة والعميل الذي يدفع.",
"How predictable is your ability to generate qualified new customers?": "ما مدى قدرتك على توقع جذب عملاء جدد مؤهلين؟",
"How confident are you in the data you use to make growth decisions?": "ما مدى ثقتك في البيانات التي تستخدمها لاتخاذ قرارات النمو؟",
"You need day-to-day execution only, with no access to the business.": "تحتاج تنفيذًا يوميًا فقط، دون اطلاع على العمل.",
"We couldn’t save that answer. Check your connection and try again.": "لم نتمكن من حفظ هذه الإجابة. تحقّق من اتصالك وحاول مرة أخرى.",
"We investigate, form a hypothesis, test it, and measure the result": "نبحث السبب ونضع فرضية ونختبرها ونقيس النتيجة",
"You want a guaranteed number before anyone has looked at anything.": "تريد رقمًا مضمونًا قبل أن ينظر أحد إلى أي شيء.",
"How well do you understand why customers stay, return, or leave?": "ما مدى فهمك لأسباب بقاء العملاء أو عودتهم أو مغادرتهم؟",
"How clearly do you know what is currently limiting your growth?": "ما مدى وضوح العامل الذي يحدّ من نموك حاليًا؟",
"Start with the signal that matters most to your next decision.": "ابدأ بالإشارة الأهم لقرارك القادم.",
"{a} averages {x} out of 5 ({qa}), and {b} averages {y} ({qb}).": "متوسط {a} {x} من 5 ({qa})، ومتوسط {b} {y} ({qb}).",
"If you can't see where people drop out, fixes become guesses.": "إن لم ترَ أين يتسرب الناس، تصبح الإصلاحات تخمينًا.",
"When conversion is lower than expected, what usually happens?": "ماذا يحدث عادةً عندما يكون التحويل أقل من المتوقع؟",
"You are looking for a media buying retainer and nothing else.": "تبحث عن عقد إدارة إعلانات فقط، لا شيء غيره.",
"You are pre-launch, or still looking for product-market fit.": "أنت قبل الإطلاق، أو ما زلت تبحث عن ملاءمة المنتج للسوق.",
"Choose the answer that best reflects how things work today.": "اختر الإجابة الأقرب إلى واقع العمل اليوم.",
"Investigate the underlying cause before deciding what to do": "يبحث السبب الأساسي قبل اتخاذ قرار",
"Very clear — priorities, targets, and direction are aligned": "واضحة جدًا؛ الأولويات والأهداف والاتجاه متوافقون",
"We understand CAC, conversion, and contribution by channel": "نفهم تكلفة اكتساب العميل والتحويل والمساهمة حسب القناة",
"You want the constraint named, not another channel tested.": "تريد أن يُسمّى القيد، لا أن تُختبر قناة أخرى.",
"Your responses don’t point to a single obvious constraint.": "لا تشير إجاباتك إلى عائق واحد واضح.",
"You’re revisiting this answer. Continue when you’re ready.": "أنت تعيد النظر في هذه الإجابة. تابع عندما تكون جاهزًا.",
"Copy is unavailable. Select the assessment ID to copy it.": "النسخ غير متاح. حدّد معرّف التقييم لنسخه.",
"Fifteen questions across six parts of your growth system.": "خمسة عشر سؤالًا تغطي ستة جوانب من منظومة النمو.",
"Urgency or internal opinion often determines the priority": "غالبًا ما تحدد الأولويةَ حالةُ الاستعجال أو الرأي الداخلي",
"We evaluate opportunities systematically most of the time": "نقيّم الفرص بطريقة منهجية في معظم الأوقات",
"No single pattern is strong enough to define the system.": "لا يوجد نمط واحد واضح بما يكفي لوصف المنظومة كاملة.",
"We use a consistent framework based on impact and effort": "نستخدم إطارًا ثابتًا يعتمد على الأثر والجهد",
"Start with what the relative signal may be telling you.": "ابدأ بما قد تقوله لك الإشارة النسبية.",
"Understand what makes customers stay, return, or leave.": "افهم ما الذي يجعل العملاء يستمرون أو يعودون أو يغادرون.",
"Very predictable — we can reliably forecast acquisition": "يمكننا توقع الاكتساب بدرجة عالية من الثقة",
"We know where some drop-offs happen, but not always why": "نعرف بعض نقاط الانقطاع، لكن لا نعرف أسبابها دائمًا",
"We usually launch ideas and judge the results afterward": "نطلق الأفكار عادةً ثم نحكم على النتائج لاحقًا",
"Most of our effort goes toward acquiring new customers": "يذهب معظم جهدنا إلى اكتساب عملاء جدد",
"Your results are in and you will get a reply by email.": "وصلت نتائجك، وسيصلك رد بالبريد الإلكتروني.",
"Growth depends heavily on a few campaigns or channels": "يعتمد النمو بدرجة كبيرة على حملات أو قنوات قليلة",
"Understand channel economics, dependency, and demand.": "افهم اقتصاديات القنوات والاعتماد عليها والطلب.",
"We have a strong understanding of the major drop-offs": "لدينا فهم جيد لأهم نقاط الانقطاع",
"We make improvements occasionally, but inconsistently": "نجري تحسينات أحيانًا، لكن دون انتظام",
"We're mostly reacting to opportunities as they appear": "نتعامل غالبًا مع الفرص عند ظهورها",
"We're not sure which channels are actually profitable": "لسنا متأكدين من القنوات المربحة فعلًا",
"A first read of your answers. Continue to round {n}.": "قراءة أولى لإجاباتك. تابع إلى الجولة {n}.",
"Extremely confident — this is consistently validated": "واثقون جدًا؛ وقد تحققنا من ذلك باستمرار",
"How does your team typically test a new growth idea?": "كيف يختبر فريقك عادةً فكرة جديدة للنمو؟",
"We don't actively focus on increasing customer value": "لا نركز بفاعلية على زيادة قيمة العميل",
"Crescita — growth consultancy for stalled companies": "Crescita — استشارات نمو للشركات المتعثرة في النمو",
"We couldn’t start the assessment. Please try again.": "لم نتمكن من بدء التقييم. حاول مرة أخرى.",
"Answer selected. Press Continue when you’re ready.": "تم اختيار الإجابة. اضغط متابعة عندما تكون جاهزًا.",
"We do some retention work, but it isn't systematic": "نعمل على الاحتفاظ ببعض الطرق، لكن دون نظام واضح",
"Changes are usually based on opinion or intuition": "تعتمد التغييرات عادةً على الرأي أو الحدس",
"We investigate and regularly run structured tests": "نبحث الأسباب ونجري اختبارات منظمة بانتظام",
"Hypothesis → experiment → measurement → learning": "فرضية ← تجربة ← قياس ← تعلّم",
"React by changing campaigns, tactics, or budgets": "يغير الحملات أو التكتيكات أو الميزانيات كرد فعل",
"Your lowest answer: asked “{q}”, you said “{a}”.": "أدنى إجابة لديك: عند السؤال «{q}»، أجبت «{a}».",
"We don't have a reliable acquisition engine yet": "لم نبنِ بعد محرك اكتساب موثوقًا",
"We have several initiatives working toward this": "لدينا عدة مبادرات لتحقيق ذلك",
"We regularly encounter confusion or objections": "نواجه باستمرار التباسًا أو اعتراضات",
"Your {a} and {b} are moving at a similar pace.": "{a} و{b} يسيران بالوتيرة نفسها.",
"Clear — but we have some competing priorities": "واضحة، لكن لدينا أولويات متنافسة",
"We have data, but it's difficult to interpret": "لدينا بيانات يصعب تفسيرها",
"We understand most of the important economics": "نفهم معظم الجوانب الاقتصادية المهمة",
"Answer selected. Continue when you’re ready.": "تم اختيار الإجابة. تابع عندما تكون جاهزًا.",
"Find the one thing holding your growth back.": "اعرف الشيء الواحد الذي يوقف نموّك.",
"That ending looks like a typo. Did you mean ": "يبدو أن نهاية العنوان خطأ مطبعي. هل تقصد ",
"Answer changed. Continue when you’re ready.": "تغيّرت الإجابة. تابع عندما تكون جاهزًا.",
"We track some channel metrics but have gaps": "نتابع بعض مؤشرات القنوات لكن لدينا فجوات",
"Generally predictable, with some variation": "يمكن توقعه عمومًا مع بعض التفاوت",
"We'd have a significant short-term problem": "سنواجه مشكلة كبيرة على المدى القريب",
"We're often unsure what caused the change": "غالبًا لا نعرف سبب التغير",
"Some metrics are reliable, others aren't": "بعض المؤشرات موثوق وبعضها ليس كذلك",
"The constraint determines the next move.": "العائق هو ما يحدد الخطوة التالية.",
"We run structured tests fairly regularly": "نجري اختبارات منظمة بانتظام معقول",
"Built by a practitioner, not an agency.": "بناها ممارس، لا وكالة.",
"Investigate the cause, then act quickly": "يبحث السبب ثم يتحرك بسرعة",
"This is your lowest relative rating at ": "هذا أدنى تقييم نسبي لديك وهو ",
"We have goals, but not a clear strategy": "لدينا أهداف، لكن لا توجد استراتيجية واضحة",
"We mostly rely on surface-level metrics": "نعتمد غالبًا على مؤشرات سطحية",
"We tend to try whatever seems promising": "نجرب عادةً ما يبدو واعدًا",
"A new assessment could not be started.": "لم نتمكن من بدء تقييم جديد.",
"It varies significantly month to month": "يتفاوت كثيرًا من شهر إلى آخر",
"It would seriously threaten our growth": "سيهدد ذلك نمونا بشكل كبير",
"A plateau is a signal, not a verdict.": "ثبات النمو إشارة، وليس حكمًا نهائيًا.",
"Look for the most obvious explanation": "يبحث عن التفسير الأوضح",
"We'd have several viable alternatives": "لدينا عدة بدائل قابلة للتطبيق",
"{label}: asked “{q}”, you said “{a}”.": "{label}: عند السؤال «{q}»، أجبت «{a}».",
"Assessment event could not be saved.": "لم نتمكن من حفظ حدث التقييم.",
"See my growth profile <span>→</span>": "اعرض ملف نموّي <span>←</span>",
"We mostly react when customers leave": "نتحرك غالبًا بعد مغادرة العملاء",
"Please enter a valid email address.": "أدخل بريدًا إلكترونيًا صحيحًا.",
"We know exactly what is limiting us": "نعرف تحديدًا ما الذي يحدّ من نموّنا",
"A clearer read on what comes next.": "رؤية أوضح للخطوة التالية.",
"We don't have enough reliable data": "لا تتوفر لدينا بيانات موثوقة كافية",
"We frequently question the numbers": "كثيرًا ما نشكك في الأرقام",
"We have several competing theories": "لدينا عدة تفسيرات محتملة",
"? Fix it, or press send again if ": "؟ صحّحها، أو اضغط إرسال مرة أخرى إذا كان ",
"Growth consultancy · Cairo, Egypt": "استشارات نمو · القاهرة، مصر",
"Let’s look at your growth system.": "لنراجع منظومة النمو لديك.",
"Several areas are similarly rated": "عدة مجالات بتقييم متقارب",
"We test ideas, but inconsistently": "نختبر الأفكار لكن دون انتظام",
"We'd be affected, but could adapt": "سنتأثر، لكن يمكننا التكيف",
"We rarely investigate conversion": "نادرًا ما نبحث أسباب التحويل",
"Your highest relative rating is ": "أعلى تقييم نسبي لديك هو ",
"We don't know what would happen": "لا نعرف ما الذي سيحدث",
"We're mostly making assumptions": "نعتمد غالبًا على افتراضات",
"Select one answer to continue.": "اختر إجابة واحدة للمتابعة.",
"We have a strong understanding": "لدينا فهم جيد",
"We have some useful indicators": "لدينا بعض المؤشرات المفيدة",
"We're figuring it out as we go": "نحاول تحديد الطريق أثناء العمل",
"Your strongest relative signal": "أقوى مؤشر نسبي لديك",
"© 2026 Crescita. Cairo, Egypt.": "© 2026 Crescita. القاهرة، مصر.",
"A useful place to investigate": "نقطة مفيدة للبحث",
"Anything you want us to know?": "هل هناك ما تريد أن نعرفه؟",
"Compounding across the system": "نمو مركّب عبر النظام",
"QUESTIONS TO INVESTIGATE NEXT": "أسئلة للبحث في الخطوة التالية",
"Growth Assessment — Crescita": "تقييم النمو — Crescita",
"The signals in your answers.": "المؤشرات التي تظهر في إجاباتك.",
"We discuss them case by case": "نناقش كل فرصة على حدة",
"Your average self-rating is ": "متوسط تقييمك الذاتي هو ",
"How healthy is your growth?": "ما مدى قوة منظومة نموك؟",
"Less clarity or consistency": "وضوح أو انتظام أقل",
"We have a strong hypothesis": "لدينا فرضية قوية",
"Building across the system": "بناء عبر النظام",
"Four steps, in this order.": "أربع خطوات، بهذا الترتيب.",
"Start with the assessment.": "ابدأ بالتقييم.",
"Strengthen the foundations": "قوِّ الأساسات",
"Where the constraint hides": "أين يختفي القيد",
"Across your growth system": "عبر منظومة النمو",
"Founder, Crescita · Cairo": "المؤسس، Crescita · القاهرة",
"A free growth assessment": "تقييم نمو مجاني",
"Connected growth signals": "إشارات نمو مترابطة",
"Continue your assessment": "تابع تقييمك",
"Several areas to explore": "عدة مجالات للاستكشاف",
"Take the free assessment": "ابدأ التقييم المجاني",
"A useful place to begin": "نقطة مناسبة للبدء",
"ROUND {n} OF 3 COMPLETE": "اكتملت الجولة {n} من 3",
"{t} score: {x} out of 5": "درجة {t}: {x} من 5",
"A STRENGTH TO BUILD ON": "نقطة قوة يمكن البناء عليها",
"Building your profile…": "جارٍ بناء ملفك…",
"Six areas, one system.": "ستة مجالات، نظام واحد.",
"Start a new assessment": "ابدأ تقييمًا جديدًا",
"WHEN SOMETHING CHANGES": "عند حدوث تغيير",
"Why it matters: {line}": "لماذا يهم: {line}",
" is a relative signal": " مؤشر نسبي",
"Assessment ID copied.": "تم نسخ معرّف التقييم.",
"Honest about the fit.": "صريحون بشأن الملاءمة.",
"Please add your name.": "أضف اسمك من فضلك.",
"See my growth profile": "اعرض ملف نموي",
"Your strongest answer": "أقوى إجابة لديك",
"Switch to light mode": "التبديل إلى الوضع الفاتح",
"TRUST IN THE NUMBERS": "الثقة في الأرقام",
"We don't really know": "لا نعرف ذلك بوضوح",
"We rarely experiment": "نادرًا ما نجري تجارب",
"{a} is ahead of {b}.": "{a} متقدّم على {b}.",
"A SIGNAL TO EXPLORE": "مؤشر يستحق الاستكشاف",
"Assessment overview": "نظرة عامة على التقييم",
"Free · 15 questions": "مجاني · 15 سؤالًا",
"Repeat the playbook": "تكرار الوصفة القديمة",
"Strategy engagement": "ارتباط استراتيجي",
"Switch to dark mode": "التبديل إلى الوضع الداكن",
"YOUR GROWTH PATTERN": "نمط النمو لديك",
"Your Growth Profile": "ملف نموك",
"A directional read": "قراءة أولية",
"EXISTING CUSTOMERS": "العملاء الحاليون",
"Growth, diagnosed.": "النمو، مُشخَّصًا.",
"Misread the signal": "قراءة خاطئة للإشارة",
"QUESTION {n} OF 15": "السؤال {n} من 15",
"Somewhat confident": "واثقون إلى حد ما",
"WHY CUSTOMERS STAY": "أسباب بقاء العملاء",
"← Back to Crescita": "← العودة إلى Crescita",
"CHANNEL ECONOMICS": "اقتصاديات القنوات",
"FUNNEL VISIBILITY": "وضوح مسار التحويل",
"Growth Assessment": "تقييم النمو",
"Lose the priority": "فقدان الأولوية",
"QUESTION 01 OF 15": "السؤال ٠١ من ١٥",
"Switch to English": "التبديل إلى الإنجليزية",
"VALUE PROPOSITION": "عرض القيمة",
"Why growth stalls": "لماذا يتوقف النمو",
"Mostly confident": "واثقون في معظم الأحيان",
"Send my results ": "أرسل نتائجي ",
"Switch to Arabic": "التبديل إلى العربية",
"EXPERIMENTATION": "التجريب",
"Experimentation": "التجريب",
"Free assessment": "التقييم المجاني",
"Main navigation": "التنقل الرئيسي",
"Mohamed Abolila": "محمد أبوليلة",
"Send my results": "أرسل نتائجي",
"Skip to content": "تجاوز إلى المحتوى",
"Email Crescita": "راسل Crescita",
"Let’s find out": "لنكتشف",
"PREDICTABILITY": "قابلية التوقع",
"Start it here.": "ابدأ من هنا.",
"The constraint": "العائق",
"Very confident": "واثقون جدًا",
"We're not sure": "لسنا متأكدين",
"What's working": "ما ينجح",
"ASSESSMENT ID": "رقم التقييم",
"Almost always": "تقريبًا دائمًا",
"Cairo, Egypt.": "القاهرة، مصر.",
"Crescita home": "الصفحة الرئيسية لـ Crescita",
"Did you mean ": "هل تقصد ",
"LEARNING LOOP": "دورة التعلم",
"Paid · Scoped": "مدفوع · بنطاق محدد",
"The next move": "الخطوة التالية",
"Who it is for": "لمن هذا",
"Almost never": "تقريبًا أبدًا",
"Cairo, Egypt": "القاهرة، مصر",
"ACQUISITION": "الاستحواذ",
"Acquisition": "الاكتساب",
"Compounding": "مركّب",
"How we work": "كيف نعمل",
"IMPROVEMENT": "التحسين",
"Partnership": "شراكة",
"The plateau": "الهضبة",
" is right.": " هو الصحيح.",
"(optional)": "(اختياري)",
"A good fit": "ملاءمة جيدة",
"CONVERSION": "التحويل",
"Conversion": "التحويل",
"DEPENDENCY": "الاعتماد على قناة",
"Diagnostic": "التشخيص",
"PRIORITIES": "الأولويات",
"Start here": "ابدأ من هنا",
"Understand": "الفهم",
"← Previous": "السابق",
"ANALYTICS": "التحليلات",
"Analytics": "التحليلات",
"DIRECTION": "الاتجاه",
"RETENTION": "الاحتفاظ",
"Retention": "الاحتفاظ",
"Sending… ": "جارٍ الإرسال… ",
"Six areas": "المجالات الستة",
"Sometimes": "أحيانًا",
"Building": "بنّاء",
"Compound": "نمو تراكمي",
"Continue": "متابعة",
"Previous": "السابق",
"Reactive": "تفاعلي",
"STRATEGY": "الاستراتيجية",
"Strategy": "الاستراتيجية",
"Content": "المحتوى",
"ID {id}": "المعرّف {id}",
"Not yet": "ليس بعد",
"Ongoing": "مستمر",
"Project": "مشروع",
"TESTING": "الاختبار",
"Thanks,": "شكرًا،",
"Arabic": "العربية",
"Before": "قبل",
"Copied": "تم النسخ",
"Footer": "التنقل السفلي",
"Growth": "النمو",
"Rarely": "نادرًا",
"funnel": "مسار التحويل",
"About": "عن Crescita",
"Adapt": "التكييف",
"Built": "تم",
"Email": "البريد الإلكتروني",
"Light": "فاتح",
"Often": "غالبًا",
"Scope": "نطاق العمل",
"2026": "٢٠٢٦",
"Copy": "نسخ",
"Dark": "داكن",
"Main": "التنقل الرئيسي",
"Name": "الاسم",
"Paid": "مدفوع",
"made": "بنتائج",
"01": "٠١",
"02": "٠٢",
"03": "٠٣",
"04": "٠٤",
"EN": "AR",
"ar": "en",
"en": "ar"
  };
  const STORE = "crescita-lang";
  const root = document.documentElement;
  const isAr = () => root.lang === "ar";
  const entries = Object.entries(T).sort((a, b) => b[0].length - a[0].length);

  function fill(text, vars) {
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (m, key) => (vars[key] === undefined ? m : String(vars[key])));
  }
  function translate(value, vars) {
    if (typeof value !== "string") return value;
    const source = value;
    let out = T[source];
    if (out === undefined) {
      out = source;
      for (const [en, ar] of entries) {
        if (en.length > 5 && out.includes(en)) out = out.split(en).join(ar);
      }
    }
    return fill(out, vars);
  }
  /* Used by assessment-app.js for strings it builds itself. Vars are translated
     too, so a template can take a category title or a state word directly. */
  window.CrescitaTr = function (key, vars) {
    if (!isAr()) return fill(String(key), vars);
    let mapped = vars;
    if (vars) {
      mapped = {};
      for (const k of Object.keys(vars)) {
        const v = vars[k];
        mapped[k] = typeof v === "string" ? translate(v) : v;
      }
    }
    return translate(key, mapped);
  };

  const originals = new WeakMap();
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 1 && node.matches && node.matches("script,style,code,pre,[data-no-i18n]")) return;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        const tag = p.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "CODE" || tag === "PRE") return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest("[data-no-i18n]")) return NodeFilter.FILTER_REJECT;
        return n.nodeValue && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (walker.nextNode()) {
      const n = walker.currentNode;
      const current = n.nodeValue;
      let rec = originals.get(n);
      if (!rec || current !== rec.written) rec = { source: current, written: current };
      const lead = (rec.source.match(/^\s*/) || [""])[0];
      const trail = (rec.source.match(/\s*$/) || [""])[0];
      const core = rec.source.trim();
      const out = lead + (isAr() ? translate(core) : core) + trail;
      n.nodeValue = out;
      rec.written = out;
      originals.set(n, rec);
    }
    const attrs = node.nodeType === 1 ? [node, ...node.querySelectorAll("[aria-label],[title],[placeholder],[alt]")] : [];
    attrs.forEach((el) => {
      ["aria-label", "title", "placeholder", "alt"].forEach((attr) => {
        if (!el.hasAttribute || !el.hasAttribute(attr)) return;
        const key = "data-l10n-" + attr;
        if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(attr));
        const source = el.getAttribute(key);
        el.setAttribute(attr, isAr() ? translate(source) : source);
      });
    });
  }

  function setLanguage(lang) {
    const ar = lang === "ar";
    root.lang = ar ? "ar" : "en";
    root.dir = ar ? "rtl" : "ltr";
    document.body.dir = root.dir;
    if (!root.dataset.enTitle) root.dataset.enTitle = document.title;
    const title = root.dataset.enTitle;
    document.title = ar ? translate(title) : title;
    walk(document.body);
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = ar ? "EN" : "AR";
      btn.setAttribute("aria-label", ar ? T["Switch to English"] : T["Switch to Arabic"]);
      btn.setAttribute("title", ar ? "English" : "العربية");
    });
    try { localStorage.setItem(STORE, ar ? "ar" : "en"); } catch (e) {}
    document.dispatchEvent(new CustomEvent("crescita:lang", { detail: { lang: ar ? "ar" : "en" } }));
  }

  const params = new URLSearchParams(location.search);
  const saved = (() => { try { return localStorage.getItem(STORE); } catch (e) { return null; } })();
  const initial = params.get("lang") === "ar" || params.get("lang") === "en"
    ? params.get("lang")
    : (saved === "ar" ? "ar" : "en");
  setLanguage(initial);

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-lang-toggle]");
    if (!btn) return;
    setLanguage(isAr() ? "en" : "ar");
  });

  let busy = false;
  new MutationObserver((records) => {
    if (!isAr() || busy) return;
    busy = true;
    records.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType === 1 || n.nodeType === 3) walk(n); }));
    busy = false;
  }).observe(document.body, { subtree: true, childList: true });
})();
