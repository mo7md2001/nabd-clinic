/* Nabeeq — sample clinic data. Doctors, clinics and prices are illustrative. */

const SPECIALTIES = [
  { id: 'internal', name: 'باطنة', icon: 'stethoscope', desc: 'فحص عام وأمراض مزمنة' },
  { id: 'pediatrics', name: 'أطفال', icon: 'child', desc: 'من حديثي الولادة لـ ١٥ سنة' },
  { id: 'dental', name: 'أسنان', icon: 'tooth', desc: 'حشو وتركيب وتجميل' },
  { id: 'derma', name: 'جلدية', icon: 'skin', desc: 'بشرة وشعر وأظافر' },
  { id: 'eyes', name: 'عيون', icon: 'eye', desc: 'فحص نظر وعمليات' },
  { id: 'ortho', name: 'عظام', icon: 'bone', desc: 'مفاصل وإصابات رياضية' },
  { id: 'obgyn', name: 'نساء وتوليد', icon: 'heart', desc: 'متابعة حمل وصحة المرأة' },
  { id: 'ent', name: 'أنف وأذن', icon: 'ear', desc: 'جيوب وأنف وحنجرة' }
];

const AREAS = ['الكل', 'الدقي', 'المهندسين', 'مدينة نصر', 'المعادي', '٦ أكتوبر', 'التجمع الخامس'];

const DOCTORS = [
  {
    id: 1, name: 'د. هالة منصور', spec: 'internal', specName: 'باطنة', title: 'استشاري باطنة وجهاز هضمي',
    area: 'الدقي', clinic: 'مركز نَبيق الطبي — الدقي', address: '١٢ شارع مصدق، الدور الثالث، الدقي',
    fee: 350, rating: 4.9, reviewsCount: 268, years: 16, open: true,
    hours: 'السبت — الخميس · ٤:٠٠ م — ٩:٠٠ م', wait: '١٠ دقايق انتظار',
    insurance: ['متكاملة', 'أليانز', 'مصر للتأمين'],
    bio: 'استشارية باطنة وجهاز هضمي، متابعة الضغط والسكر والقولون العصبي. بتفضل تشرح التشخيص بالتفصيل وتكتب التعليمات على ورقة للمريض.',
    reviews: [
      { who: 'منى ع.', when: 'قبل ٣ أيام', stars: 5, text: 'دكتورة محترمة جداً، شرحت كل حاجة بهدوء والميعاد كان مظبوط.' },
      { who: 'أحمد س.', when: 'قبل أسبوع', stars: 5, text: 'أول مرة أحس إن دكتور بيسمع للآخر. المتابعة كانت ممتازة.' }
    ]
  },
  {
    id: 2, name: 'د. كريم الشاذلي', spec: 'pediatrics', specName: 'أطفال', title: 'أخصائي طب الأطفال وحديثي الولادة',
    area: 'المهندسين', clinic: 'عيادات النيل — المهندسين', address: '٤٤ شارع شهاب، المهندسين',
    fee: 300, rating: 4.8, reviewsCount: 412, years: 12, open: true,
    hours: 'يومياً · ١٠:٠٠ ص — ٢:٠٠ م، ٥:٠٠ — ٩:٠٠ م', wait: '٢٠ دقيقة انتظار',
    insurance: ['متكاملة', 'ميدنت'],
    bio: 'متابعة نمو وتطعيمات وحالات الحرارة المتكررة. العيادة فيها ركن لعب صغير عشان الطفل ميتوترش.',
    reviews: [
      { who: 'سارة م.', when: 'قبل ٥ أيام', stars: 5, text: 'ابني بيخاف من الدكاترة، هنا دخل وهو بيضحك. شكراً.' },
      { who: 'محمود ر.', when: 'قبل ١٢ يوم', stars: 4, text: 'دكتور شاطر، بس العيادة زحمة بعد العصر.' }
    ]
  },
  {
    id: 3, name: 'د. نهى عبد الرحمن', spec: 'dental', specName: 'أسنان', title: 'أخصائية تجميل الأسنان',
    area: 'مدينة نصر', clinic: 'عيادة سمايل — مدينة نصر', address: 'عباس العقاد، برج النخيل، الدور الثاني',
    fee: 400, rating: 4.9, reviewsCount: 197, years: 9, open: true,
    hours: 'السبت — الخميس · ١١:٠٠ ص — ٨:٠٠ م', wait: 'بدون انتظار',
    insurance: ['أليانز'],
    bio: 'حشو تجميلي، تبييض، وتركيب زيركون. بتشتغل بالمواعيد بس، كل ميعاد ٤٥ دقيقة عشان مفيش استعجال.',
    reviews: [
      { who: 'ياسمين ك.', when: 'قبل يومين', stars: 5, text: 'أيد ناعمة جداً ومفيش وجع بعد الحشو. المكان نضيف.' }
    ]
  },
  {
    id: 4, name: 'د. طارق فؤاد', spec: 'ortho', specName: 'عظام', title: 'استشاري جراحة العظام والمفاصل',
    area: 'المعادي', clinic: 'مركز الحركة — المعادي', address: '٩ شارع ٢١٦، دجلة، المعادي',
    fee: 450, rating: 4.7, reviewsCount: 321, years: 18, open: true,
    hours: 'السبت، الاثنين، الأربعاء · ٥:٠٠ — ١٠:٠٠ م', wait: '٣٠ دقيقة انتظار',
    insurance: ['متكاملة', 'مصر للتأمين', 'أليانز'],
    bio: 'إصابات الملاعب، خشونة الركبة، وآلام الظهر. بيفضل العلاج التحفظي والعلاج الطبيعي قبل أي تدخل جراحي.',
    reviews: [
      { who: 'حسام ع.', when: 'قبل ٤ أيام', stars: 5, text: 'شرحلي إصابة الركبة بالأشعة وقاللي مش محتاج عملية. ارتحت.' },
      { who: 'نادية ف.', when: 'قبل أسبوعين', stars: 4, text: 'دكتور ممتاز لكن الانتظار طويل.' }
    ]
  },
  {
    id: 5, name: 'د. سلمى حجازي', spec: 'derma', specName: 'جلدية', title: 'أخصائية جلدية وتجميل بالليزر',
    area: 'التجمع الخامس', clinic: 'عيادة ديرما — التجمع', address: 'الحي الأول، مول كايرو بيزنس بلازا',
    fee: 380, rating: 4.8, reviewsCount: 154, years: 8, open: false,
    hours: 'الأحد — الخميس · ١٢:٠٠ م — ٧:٠٠ م', wait: 'بدون انتظار',
    insurance: [],
    bio: 'علاج حب الشباب وآثاره، تساقط الشعر، وجلسات ليزر. بتبدأ بخطة علاج مكتوبة لمدة ٣ شهور.',
    reviews: [
      { who: 'دينا ص.', when: 'قبل ٦ أيام', stars: 5, text: 'الخطة اللي كتبتها غيّرت بشرتي فعلاً بعد شهرين.' }
    ]
  },
  {
    id: 6, name: 'د. عمر الجندي', spec: 'eyes', specName: 'عيون', title: 'استشاري طب وجراحة العيون',
    area: '٦ أكتوبر', clinic: 'مركز البصر — ٦ أكتوبر', address: 'الحي المتميز، سنتر ٢٦ يوليو',
    fee: 320, rating: 4.6, reviewsCount: 233, years: 14, open: true,
    hours: 'السبت — الأربعاء · ٣:٠٠ م — ٩:٠٠ م', wait: '١٥ دقيقة انتظار',
    insurance: ['متكاملة', 'ميدنت'],
    bio: 'فحص نظر شامل، قياس ضغط العين، ومتابعة مرضى السكر على الشبكية. جهاز تصوير شبكية داخل العيادة.',
    reviews: [
      { who: 'علي م.', when: 'قبل ٩ أيام', stars: 4, text: 'فحص دقيق، والأجهزة حديثة.' }
    ]
  },
  {
    id: 7, name: 'د. مريم الشرقاوي', spec: 'obgyn', specName: 'نساء وتوليد', title: 'استشارية نساء وتوليد',
    area: 'المهندسين', clinic: 'مركز الأمومة — المهندسين', address: '١٥ شارع جامعة الدول، الدور الخامس',
    fee: 500, rating: 4.9, reviewsCount: 389, years: 20, open: true,
    hours: 'السبت — الخميس · ١١:٠٠ ص — ٤:٠٠ م', wait: '٢٥ دقيقة انتظار',
    insurance: ['متكاملة', 'أليانز'],
    bio: 'متابعة حمل، سونار رباعي الأبعاد، وصحة المرأة. بتحجز ٣٠ دقيقة لكل حالة عشان الوقت ميبقاش مضايق.',
    reviews: [
      { who: 'هبة ل.', when: 'قبل ٣ أيام', stars: 5, text: 'متابعة الحمل معاها كانت أرحم فترة في الحمل. مطمنة جداً.' }
    ]
  },
  {
    id: 8, name: 'د. يوسف نبيل', spec: 'ent', specName: 'أنف وأذن', title: 'أخصائي أنف وأذن وحنجرة',
    area: 'الدقي', clinic: 'مركز نَبيق الطبي — الدقي', address: '١٢ شارع مصدق، الدور الأرضي، الدقي',
    fee: 280, rating: 4.5, reviewsCount: 121, years: 7, open: true,
    hours: 'الأحد، الثلاثاء، الخميس · ٥:٠٠ — ١٠:٠٠ م', wait: '١٥ دقيقة انتظار',
    insurance: ['مصر للتأمين'],
    bio: 'التهاب الجيوب المزمن، حساسية الأنف، ومشاكل السمع عند الأطفال والكبار. منظار أنف داخل العيادة.',
    reviews: [
      { who: 'كريم أ.', when: 'قبل ١١ يوم', stars: 4, text: 'تشخيص سريع ودقيق، والدوا اللي كتبه جاب نتيجة.' }
    ]
  }
];

const SLOT_START = 9 * 60;
const SLOT_END = 20 * 60;

function slotsFor(doctorId, dayOffset) {
  const out = [];
  const seed = doctorId * 41 + dayOffset * 13;
  let i = 0;
  for (let m = SLOT_START; m <= SLOT_END; m += 30) {
    const taken = ((seed + i * 7) % 4 === 0) || ((seed + i * 5) % 9 === 0);
    out.push({ min: m, label: fmtTime(m), taken });
    i++;
  }
  return out;
}

function fmtTime(min) {
  let h = Math.floor(min / 60);
  const mm = min % 60;
  const suffix = h >= 12 ? 'م' : 'ص';
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return h12 + ':' + String(mm).padStart(2, '0') + ' ' + suffix;
}

function nextSlot(doc) {
  if (!doc.open) return null;
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const free = slotsFor(doc.id, 0).filter(s => !s.taken && s.min > nowMin + 45);
  if (!free.length) return null;
  return free[Math.min(doc.id % 3, free.length - 1)].label;
}

function money(n) { return n.toLocaleString('en-US') + ' ج.م'; }
