// ====== قاعدة بيانات الأبراج والتوافق (لإكمال الشرح) ======

const ZODIAC_SIGNS = [
    { name: 'الحمل', dates: '21/3-19/4', startMonth: 3, startDay: 21, element: 'نار', traits: 'شجاع، عفوي، قيادي.' },
    { name: 'الثور', dates: '20/4-20/5', startMonth: 4, startDay: 20, element: 'أرض', traits: 'عنيد، حسي، عملي.' },
    { name: 'الجوزاء', dates: '21/5-20/6', startMonth: 5, startDay: 21, element: 'هواء', traits: 'فضولي، اجتماعي، متقلب.' },
    { name: 'السرطان', dates: '21/6-22/7', startMonth: 6, startDay: 21, element: 'ماء', traits: 'عاطفي، مخلص، حدسي.' },
    { name: 'الأسد', dates: '23/7-22/8', startMonth: 7, startDay: 23, element: 'نار', traits: 'واثق، سخي، قيادي.' },
    { name: 'العذراء', dates: '23/8-22/9', startMonth: 8, startDay: 23, element: 'أرض', traits: 'منظم، محلل، عملي.' },
    { name: 'الميزان', dates: '23/9-22/10', startMonth: 9, startDay: 23, element: 'هواء', traits: 'متوازن، دبلوماسي، عادل.' },
    { name: 'العقرب', dates: '23/10-21/11', startMonth: 10, startDay: 23, element: 'ماء', traits: 'شغوف، غامض، قوي الإرادة.' },
    { name: 'القوس', dates: '22/11-21/12', startMonth: 11, startDay: 22, element: 'نار', traits: 'متفائل، مغامر، صريح.' },
    { name: 'الجدي', dates: '22/12-19/1', startMonth: 12, startDay: 22, element: 'أرض', traits: 'طموح، منضبط، حذر.' },
    { name: 'الدلو', dates: '20/1-18/2', startMonth: 1, startDay: 20, element: 'هواء', traits: 'مبتكر، مستقل، إنساني.' },
    { name: 'الحوت', dates: '19/2-20/3', startMonth: 2, startDay: 19, element: 'ماء', traits: 'رحيم، فنان، حالم.' }
];

const COMPATIBILITY_RULES = {
    'الحمل-القوس': { match: true, reason: 'كلاهما ناري، يجمعهما الشغف والمغامرة والطاقة العالية. علاقة حيوية وممتعة.' },
    'الثور-العذراء': { match: true, reason: 'كلاهما أرضي، يتشاركان القيم العملية والولاء وحب الاستقرار. علاقة آمنة وبناءة.' },
    'الجوزاء-الحوت': { match: false, reason: 'الجوزاء منطقي هوائي والحوت حالم مائي. اختلاف في نمط الحياة والرؤى. يحتاج إلى الكثير من التفاهم.' },
    'السرطان-العقرب': { match: true, reason: 'كلاهما مائي، يفهمان عمق المشاعر والحاجة للأمان العاطفي. ثقة وولاء عاليين.' },
    'الجدي-الحمل': { match: false, reason: 'الجدي منضبط وعملي، بينما الحمل متهور وسريع ومغامر. اختلاف في طريقة اتخاذ القرارات والتعامل مع المسؤوليات.' },
};

// قاعدة بيانات حظك اليوم (للاختصار، نستخدم 30 جملة فقط. يجب استكمالها إلى 365)
const HOROSCOPE_MESSAGES = [
    "اليوم هو يومك للنجاح، لا تتردد في خوض التحدي الجديد. 💪", "تجنب القرارات المتسرعة اليوم، واستشر المقربين قبل الإقدام. 💡", "رسالة سارة ستصلك عبر البريد أو الهاتف وتغير مزاجك للأفضل. 📞", "قد تقابل شخصاً قديماً يجدد حماسك لهدف كنت قد نسيته. 🕰️", "اليوم مناسب جداً للراحة والاسترخاء وإعادة شحن طاقتك. 🛀",
    "انتبه لمصروفاتك، فقد تواجه تحدياً مالياً يتطلب الحكمة. 💰", "طاقتك العاطفية في أوجها، عبر عن مشاعرك بصدق. ❤️", "النجاح يتطلب عملاً دؤوباً، لا تتوقف عند أول عقبة. 🚀", "حان الوقت لتنظيم مساحة عملك/منزلك، النظام يجلب السلام. 🕊️", "قد تجد حلاً لمشكلة قديمة كنت تعتقد أنها مستعصية. 🗝️",
    "كن مرناً في التعامل، التصلب في الرأي لن يجلب لك سوى المتاعب. 🤝", "يوم إبداعي بامتياز، استغل الأفكار الجديدة التي تلوح في الأفق. 🎨", "استمع جيداً لحديث أحدهم، هناك نصيحة ذهبية مخبأة فيه. 👂", "توقع مفاجأة غير متوقعة تجلب الفرحة إليك وإلى عائلتك. 🎁", "اهتم بصحتك البدنية، ربما حان وقت العودة للتمارين الرياضية. 🏃",
    "لا تدع القلق يسيطر عليك، كل شيء سيكون على ما يرام. ✨", "يوم جيد للمصالحة وبناء الجسور مع من فقدت الاتصال بهم. 🌸", "ستكشف الحقيقة شيئاً ما كان مخفياً عنك. كن مستعداً. 🕵️", "ثق بحدسك اليوم، هو دليلك الأقوى نحو القرار الصحيح. 🔮", "السفر القريب أو التخطيط له سيجلب لك السعادة. ✈️",
    "حافظ على هدوئك في الأماكن المزدحمة، وتجنب الزحام قدر الإمكان. 🚦", "توقع ترقية أو تقديرًا في مجال عملك قريباً. 🏆", "التغيير قادم إليك، استقبله بابتسامة وتفاؤل. 💫", "قد تحتاج إلى تقديم مساعدة لشخص لا تعرفه، وهذا سيعود عليك بالخير. 🤲", "ركز على أهدافك المهنية، اليوم هو يوم التخطيط. 📝",
    "تخلص من الطاقة السلبية المحيطة بك بالخروج للطبيعة. 🌳", "علاقة صداقة قديمة تتجدد وتعود أفضل مما كانت عليه. 👯", "الحظ يبتسم لك في الأمور المالية غير المتوقعة. 💎", "استغل فترة ما بعد الظهر لتعلم مهارة جديدة مفيدة. 📚", "كن أكثر سخاءً مع نفسك وامنحها بعض المتعة التي تستحقها. 🎉"
];


// ====== وظائف عامة (التاريخ والوقت) ======

function updateDateTime() {
    const now = new Date();
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const dayOptions = { weekday: 'long' };

    document.getElementById('current-time').textContent = now.toLocaleTimeString('ar-EG', timeOptions);
    document.getElementById('current-date').textContent = now.toLocaleDateString('ar-EG', dateOptions);
    document.getElementById('current-day').textContent = now.toLocaleDateString('ar-EG', dayOptions);
}


// ====== وظائف مواقيت الصلاة والتنبيهات ======

// مواقيت الصلاة اليومية للقاهرة (بيانات ثابتة للمحاكاة - تتطلب تحديث يومي في نظام حقيقي)
const PRAYER_TIMES = {
    'الفجر': '04:50',
    'الشروق': '06:20', // لا توجد صلاة لكن يضاف كمعلومة
    'الظهر': '11:45',
    'العصر': '14:50',
    'المغرب': '17:05',
    'العشاء': '18:20'
};

let azanInterval = null;

function setupPrayerTimes() {
    const displayDiv = document.getElementById('prayer-times-display');
    displayDiv.innerHTML = '';
    
    // عرض الأوقات في الواجهة
    for (const prayer in PRAYER_TIMES) {
        const div = document.createElement('div');
        div.innerHTML = `<span>${prayer}</span><span class="time">${PRAYER_TIMES[prayer]}</span>`;
        displayDiv.appendChild(div);
    }

    // بدء مراقبة الأوقات
    startAzanMonitor();
}

function startAzanMonitor() {
    // إيقاف أي مراقبة سابقة
    if (azanInterval) clearInterval(azanInterval);

    // مراقبة كل دقيقة
    azanInterval = setInterval(() => {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        for (const prayer in PRAYER_TIMES) {
            if (PRAYER_TIMES[prayer] === currentTime) {
                // تفعيل التنبيه إذا كان مفعلًا
                if (document.getElementById('azan-toggle').checked) {
                    playAzanSound(prayer);
                }
                // (يجب أن يتم إيقاف التنبيه بعد 10 دقائق لتجنب التكرار في نظام حقيقي)
            }
        }
    }, 60000); // كل دقيقة
}

function playAzanSound(prayerName) {
    const audio = document.getElementById('azan-audio');
    
    // **ملاحظة الأذان:** المتصفحات تمنع التشغيل التلقائي. يجب أن يكون المستخدم قد تفاعل مع الصفحة مسبقاً.
    alert(`حان الآن موعد أذان ${prayerName} حسب التوقيت المحلي للقاهرة.`);
    
    // محاكاة تشغيل الصوت (قد لا يعمل في جميع المتصفحات بدون تفاعل مسبق)
    audio.play().catch(error => {
        console.warn("فشل تشغيل الصوت التلقائي: " + error);
    });
}

function toggleAzanAlerts() {
    const isChecked = document.getElementById('azan-toggle').checked;
    document.getElementById('prayer-times-section').querySelector('.result-box')?.remove();
    
    if (isChecked) {
        alert("تم تفعيل تنبيهات الأذان بالصوت.");
    } else {
        alert("تم إيقاف تنبيهات الأذان.");
        document.getElementById('azan-audio').pause();
    }
}


// ====== وظائف تذكير التسبيح والتشهد ======

let tasbeehInterval = null;

function toggleTasbeehReminder() {
    const isChecked = document.getElementById('tasbeeh-toggle').checked;
    const messageDiv = document.getElementById('tasbeeh-message');

    if (tasbeehInterval) {
        clearInterval(tasbeehInterval);
        tasbeehInterval = null;
    }

    if (isChecked) {
        messageDiv.innerHTML = '<p>يتم التذكير حالياً بالصوت والرسالة كل فترة (محاكاة).</p>';
        alert("تم تفعيل تذكير التسبيحات والتشهد.");
        
        // محاكاة التذكير كل 20 دقيقة (للاختبار نستخدم 20 ثانية)
        tasbeehInterval = setInterval(() => {
            const tasbeehs = [
                'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', 
                'استغفر الله العظيم', 
                'لا إله إلا الله', 
                'اللهم صل وسلم على نبينا محمد',
                'التشهد: أشهد أن لا إله إلا الله وأشهد أن محمدا رسول الله'
            ];
            const randomTasbeeh = tasbeehs[Math.floor(Math.random() * tasbeehs.length)];
            
            messageDiv.innerHTML = `<p><strong>تذكير:</strong> ${randomTasbeeh}</p>`;
            
            // محاكاة صوت التذكير (يتطلب تفاعلاً مسبقاً)
            // (للتطبيق العملي، يجب استخدام صوت تسبيح مسجل)
            document.getElementById('tasbeeh-audio').src = ''; // يتم تغيير المصدر هنا
            document.getElementById('tasbeeh-audio').play().catch(e => console.log('فشل تشغيل صوت التسبيح.'));
            
            // إظهار تنبيه مرئي
            alert(`تذكير بالتسبيح: ${randomTasbeeh}`);
            
        }, 1200000); // 20 دقيقة = 1200000 مللي ثانية
    } else {
        messageDiv.innerHTML = '<p>تم إيقاف تذكير التسبيحات.</p>';
        alert("تم إيقاف تذكير التسبيحات والتشهد.");
        document.getElementById('tasbeeh-audio').pause();
    }
}


// ====== وظيفة اكتشف برجك (الجديدة) ======

function discoverZodiacSign() {
    const birthdateInput = document.getElementById('birthdate-sign-input').value;
    const resultDiv = document.getElementById('discovered-sign-result');
    resultDiv.className = 'result-box';

    if (!birthdateInput) {
        resultDiv.innerHTML = '<p>الرجاء إدخال تاريخ ميلادك لمعرفة برجك.</p>';
        return;
    }

    const dateParts = birthdateInput.split('-');
    const month = parseInt(dateParts[1]);
    const day = parseInt(dateParts[2]);

    let foundSign = null;

    // تحديد البرج بناءً على الشهر واليوم
    for (let i = 0; i < ZODIAC_SIGNS.length; i++) {
        const current = ZODIAC_SIGNS[i];
        const next = ZODIAC_SIGNS[(i + 1) % ZODIAC_SIGNS.length];

        let startDate = new Date(2000, current.startMonth - 1, current.startDay);
        let endDate = new Date(2000, next.startMonth - 1, next.startDay - 1);

        let inputDate = new Date(2000, month - 1, day);

        // التعامل مع الانتقال من ديسمبر إلى يناير
        if (current.name === 'الجدي' && next.name === 'الدلو') {
             // الجدي: 22/12 - 19/1
            if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
                foundSign = current;
                break;
            }
        } else if (inputDate >= startDate && inputDate <= endDate) {
            foundSign = current;
            break;
        }
    }
    
    if (foundSign) {
        resultDiv.classList.add('compatible');
        resultDiv.innerHTML = `
            <h4>برجك الفلكي هو: ${foundSign.name}</h4>
            <p><strong>التواريخ:</strong> ${foundSign.dates}</p>
            <p><strong>العنصر:</strong> ${foundSign.element}</p>
            <p><strong>الخصائص:</strong> ${foundSign.traits}</p>
        `;
    } else {
         resultDiv.classList.add('incompatible');
         resultDiv.innerHTML = `<p>لم يتم العثور على البرج. الرجاء التأكد من صحة التاريخ.</p>`;
    }
}


// ====== وظائف الأبراج والتوافق (وظائف سابقة) ======

function populateZodiacDropdowns() {
    const selectInfo = document.getElementById('zodiac-select');
    const select1 = document.getElementById('sign1');
    const select2 = document.getElementById('sign2');

    ZODIAC_SIGNS.forEach(sign => {
        const option = document.createElement('option');
        option.value = sign.name;
        option.textContent = sign.name;
        
        selectInfo.appendChild(option.cloneNode(true));
        select1.appendChild(option.cloneNode(true));
        select2.appendChild(option.cloneNode(true));
    });
}

function displayZodiacInfo() {
    const selectedSignName = document.getElementById('zodiac-select').value;
    const resultDiv = document.getElementById('zodiac-details');
    const sign = ZODIAC_SIGNS.find(s => s.name === selectedSignName);

    if (sign) {
        resultDiv.classList.remove('compatible', 'incompatible', 'neutral');
        resultDiv.innerHTML = `
            <h4>برج ${sign.name}</h4>
            <p><strong>التواريخ:</strong> ${sign.dates}</p>
            <p><strong>العنصر:</strong> ${sign.element}</p>
            <p><strong>الخصائص الرئيسية:</strong> ${sign.traits}</p>
        `;
    }
}

function checkCompatibility() {
    const sign1Name = document.getElementById('sign1').value;
    const sign2Name = document.getElementById('sign2').value;
    const resultDiv = document.getElementById('compatibility-result');

    resultDiv.className = 'result-box';
    
    if (!sign1Name || !sign2Name) {
        resultDiv.innerHTML = '<p>الرجاء اختيار برجين للتحقق من التوافق.</p>';
        return;
    }

    if (sign1Name === sign2Name) {
        resultDiv.classList.add('compatible');
        resultDiv.innerHTML = `<h4>توافق الأبراج</h4><p>البرجان متطابقان (${sign1Name}). الأسباب: كلاهما يفهمان احتياجات وطبيعة الآخر بشكل غريزي.</p>`;
        return;
    }

    const key1 = `${sign1Name}-${sign2Name}`;
    const key2 = `${sign2Name}-${sign1Name}`;
    const specificRule = COMPATIBILITY_RULES[key1] || COMPATIBILITY_RULES[key2];

    if (specificRule) {
        resultDiv.classList.add(specificRule.match ? 'compatible' : 'incompatible');
        resultDiv.innerHTML = `<h4>توافق الأبراج بين ${sign1Name} و ${sign2Name}</h4><p><strong>التوافق:</strong> ${specificRule.match ? 'ممتاز' : 'صعب'}</p><p><strong>الأسباب:</strong> ${specificRule.reason}</p>`;
        return;
    }

    const sign1 = ZODIAC_SIGNS.find(s => s.name === sign1Name);
    const sign2 = ZODIAC_SIGNS.find(s => s.name === sign2Name);

    const compatibleElements = (
        (sign1.element === 'نار' && (sign2.element === 'هواء' || sign2.element === 'نار')) ||
        (sign1.element === 'هواء' && (sign2.element === 'نار' || sign2.element === 'هواء')) ||
        (sign1.element === 'أرض' && (sign2.element === 'ماء' || sign2.element === 'أرض')) ||
        (sign1.element === 'ماء' && (sign2.element === 'أرض' || sign2.element === 'ماء'))
    );

    if (compatibleElements) {
        resultDiv.classList.add('compatible');
        resultDiv.innerHTML = `<h4>توافق الأبراج بين ${sign1Name} و ${sign2Name}</h4><p><strong>التوافق:</strong> عالٍ.</p><p><strong>الأسباب:</strong> هناك توافق عنصري. هذه العناصر تدعم بعضها، مما يخلق علاقة متوازنة ومتفاهمة.</p>`;
    } else {
        resultDiv.classList.add('incompatible');
        resultDiv.innerHTML = `<h4>توافق الأبراج بين ${sign1Name} و ${sign2Name}</h4><p><strong>التوافق:</strong> منخفض.</p><p><strong>الأسباب:</strong> يوجد تنافر عنصري. قد يواجه الطرفان صعوبة في فهم احتياجات بعضهما البعض الأساسية وطريقة التواصل.</p>`;
    }
}

function generateDailyHoroscope() {
    const resultDiv = document.getElementById('horoscope-result');

    if (HOROSCOPE_MESSAGES.length === 0) {
        resultDiv.classList.add('neutral');
        resultDiv.innerHTML = '<p>قاعدة بيانات حظك اليوم غير متوفرة حالياً.</p>';
        return;
    }
    
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    const index = dayOfYear % HOROSCOPE_MESSAGES.length;

    const dailyMessage = HOROSCOPE_MESSAGES[index];
    
    resultDiv.className = 'result-box neutral';
    resultDiv.innerHTML = `<h4>رسالة الحظ لهذا اليوم:</h4><p>${dailyMessage}</p>`;
}

function calculateAge() {
    const birthdateInput = document.getElementById('birthdate-input').value;
    const resultDiv = document.getElementById('age-result');
    resultDiv.className = 'result-box';
    
    if (!birthdateInput) {
        resultDiv.innerHTML = '<p>الرجاء إدخال تاريخ ميلادك.</p>';
        return;
    }

    const birthDate = new Date(birthdateInput);
    const today = new Date();

    if (isNaN(birthDate.getTime()) || birthDate > today) {
        resultDiv.classList.add('incompatible');
        resultDiv.innerHTML = '<p>تاريخ ميلاد غير صالح أو في المستقبل.</p>';
        return;
    }

    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    if (ageDays < 0) {
        ageMonths--;
        const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        ageDays += daysInLastMonth;
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }
    
    resultDiv.classList.add('compatible');
    resultDiv.innerHTML = `
        <h4>عمرك الدقيق:</h4>
        <p><strong>العمر:</strong> ${ageYears} سنة، ${ageMonths} شهر، و ${ageDays} يوم.</p>
    `;
}