// The made-up world of the staff screens in English and Turkish, keyed by the Arabic text of mock-api.mjs.
// The Arabic world stays as it is in mock-api.mjs; a key that is not here prints a warning and stays Arabic.
// Recitation texts are written the way the real backend writes them for an English / Turkish reader
// (RecitationContentFormatter: the surah's Latin name, "1-12").
// Keys with a ":" are for the same Arabic word in another sense (العمر = the family name Al-Omar, العمر:age = "age").

const people = {
  en: {
    'عبد الله': 'Abdullah', 'حسن': 'Hasan', 'محمد': 'Muhammad', 'سالم': 'Salim', 'فاطمة': 'Fatima', 'علي': 'Ali', 'خالد': 'Khalid',
    'العمر': 'Al-Omar', 'عائشة': 'Aisha', 'عبد الرحمن': 'Abdulrahman', 'يوسف': 'Yusuf', 'سمية': 'Sumayya', 'أحمد': 'Ahmed', 'عمر': 'Omar',
    'سلمان': 'Salman', 'زيد': 'Zaid', 'محمود': 'Mahmoud', 'أنس': 'Anas', 'سعيد': 'Saeed', 'حمزة': 'Hamza', 'بلال': 'Bilal', 'إبراهيم': 'Ibrahim',
    'سامر': 'Samer', 'مريم': 'Maryam', 'سارة': 'Sara', 'ليان': 'Layan', 'هدى': 'Huda', 'سليم': 'Saleem', 'رقية': 'Ruqayya', 'ماهر': 'Maher',
    'وليد': 'Walid', 'مصطفى': 'Mustafa', 'رامي': 'Rami', 'ياسر': 'Yasser', 'جنى': 'Jana', 'فادي': 'Fadi',
    'فؤاد': 'Fuad', 'نور': 'Nour', 'سامي': 'Sami', 'ياسين': 'Yasin', 'مازن': 'Mazen', 'تسنيم': 'Tasnim', 'وائل': 'Wael', 'معاذ': 'Muadh',
    'عادل': 'Adel', 'شهد': 'Shahd', 'نبيل': 'Nabil',
  },
  tr: {
    'عبد الله': 'Abdullah', 'حسن': 'Hasan', 'محمد': 'Muhammed', 'سالم': 'Salim', 'فاطمة': 'Fatma', 'علي': 'Ali', 'خالد': 'Halid',
    'العمر': 'Ömer', 'عائشة': 'Aişe', 'عبد الرحمن': 'Abdurrahman', 'يوسف': 'Yusuf', 'سمية': 'Sümeyye', 'أحمد': 'Ahmed', 'عمر': 'Ömer',
    'سلمان': 'Selman', 'زيد': 'Zeyd', 'محمود': 'Mahmud', 'أنس': 'Enes', 'سعيد': 'Said', 'حمزة': 'Hamza', 'بلال': 'Bilal', 'إبراهيم': 'İbrahim',
    'سامر': 'Samir', 'مريم': 'Meryem', 'سارة': 'Sare', 'ليان': 'Leyan', 'هدى': 'Hüda', 'سليم': 'Selim', 'رقية': 'Rukiye', 'ماهر': 'Mahir',
    'وليد': 'Velid', 'مصطفى': 'Mustafa', 'رامي': 'Rami', 'ياسر': 'Yasir', 'جنى': 'Cana', 'فادي': 'Fadi',
    'فؤاد': 'Fuad', 'نور': 'Nur', 'سامي': 'Sami', 'ياسين': 'Yasin', 'مازن': 'Mazin', 'تسنيم': 'Tesnim', 'وائل': 'Vail', 'معاذ': 'Muaz',
    'عادل': 'Adil', 'شهد': 'Zehra', 'نبيل': 'Nebil',
  },
};

const texts = {
  en: {
    'مدرسة النور': 'Al-Noor School',
    'الفصل الأول 2026': 'Fall Term 2026', 'الفصل الثاني 2027': 'Spring Term 2027', 'الفصل الثاني 2026': 'Spring Term 2026', 'الفصل الأول 2025': 'Fall Term 2025',
    'حلقة الفجر': 'Al-Fajr Halaqa', 'حلقة النور': 'Al-Noor Halaqa', 'حلقة الإتقان': 'Al-Itqan Halaqa', 'حلقة التبيان': 'At-Tibyan Halaqa',
    'حلقة الهدى': 'Al-Huda Halaqa', 'حلقة البيان': 'Al-Bayan Halaqa',
    'قسم البنين': "Boys' section", 'قسم البنات': "Girls' section",
    'التسجيل في مدرسة النور': 'Join Al-Noor School', 'املأ النموذج، ونتواصل معك لتحديد الحلقة المناسبة.': 'Fill in the form and we will contact you to find the right halaqa.',
    'العمر:age': 'Age', 'مقدار الحفظ الحالي': 'How much you have memorized', 'أقل من جزء': 'Less than one juz', 'من جزء إلى خمسة أجزاء': 'One to five juz',
    'أكثر من خمسة أجزاء': 'More than five juz', 'الأوقات المناسبة': 'Times that suit you', 'بعد الفجر': 'After Fajr', 'بعد العصر': 'After Asr',
    'بعد المغرب': 'After Maghrib', 'اسم ولي الأمر': "Parent's name", 'فؤاد عبد الله': 'Fuad Abdullah',
    'يوسف أحمد': 'Yusuf Ahmed', 'أحمد سعيد': 'Ahmed Saeed', 'سعيد خالد': 'Saeed Khalid', 'زيد محمود': 'Zaid Mahmoud', 'مريم أحمد': 'Maryam Ahmed',
    'سارة محمود': 'Sara Mahmoud', 'ياسر أحمد': 'Yasser Ahmed',
    'تم قبول طلاب الدفعة الجديدة في حلقة الفجر، بارك الله فيكم.': 'The new students have joined Al-Fajr Halaqa. May Allah bless you all.',
    'إدارة مدرسة النور': 'Al-Noor School Admin',
    'غدًا موعد الحلقة، وطالبان بلا مقرر تسميع: زيد محمود، بلال عمر.': 'The halaqa meets tomorrow and two students have no recitation set: Zaid Mahmoud, Bilal Omar.',
    'سورة الملك 1 - 12': 'Al-Mulk 1-12', 'سورة عبس': "'Abasa", 'سورة الملك 13 - 30': 'Al-Mulk 13-30', 'سورة التكوير': 'At-Takwir',
    'سورة النبأ 31 - 40': 'An-Naba 31-40', 'سورة الانفطار': 'Al-Infitar', 'سورة النبأ 1 - 30': 'An-Naba 1-30', 'سورة المطففين': 'Al-Mutaffifin',
    'سورة النازعات 27 - 46': "An-Nazi'at 27-46", 'سورة الانشقاق': 'Al-Inshiqaq', 'سورة النازعات 1 - 26': "An-Nazi'at 1-26", 'سورة البروج': 'Al-Buruj',
  },
  tr: {
    'مدرسة النور': "Nur Kur'an Kursu",
    'الفصل الأول 2026': 'Güz Dönemi 2026', 'الفصل الثاني 2027': 'Bahar Dönemi 2027', 'الفصل الثاني 2026': 'Bahar Dönemi 2026', 'الفصل الأول 2025': 'Güz Dönemi 2025',
    'حلقة الفجر': 'Fecr Halkası', 'حلقة النور': 'Nur Halkası', 'حلقة الإتقان': 'İtkan Halkası', 'حلقة التبيان': 'Tibyan Halkası',
    'حلقة الهدى': 'Hüda Halkası', 'حلقة البيان': 'Beyan Halkası',
    'قسم البنين': 'Erkek bölümü', 'قسم البنات': 'Kız bölümü',
    'التسجيل في مدرسة النور': "Nur Kur'an Kursu'na kayıt", 'املأ النموذج، ونتواصل معك لتحديد الحلقة المناسبة.': 'Formu doldurun, size uygun halkayı birlikte belirleyelim.',
    'العمر:age': 'Yaş', 'مقدار الحفظ الحالي': 'Şu ana kadar ezberiniz', 'أقل من جزء': 'Bir cüzden az', 'من جزء إلى خمسة أجزاء': 'Bir ile beş cüz arası',
    'أكثر من خمسة أجزاء': 'Beş cüzden fazla', 'الأوقات المناسبة': 'Size uygun saatler', 'بعد الفجر': 'Sabah namazından sonra', 'بعد العصر': 'İkindiden sonra',
    'بعد المغرب': 'Akşamdan sonra', 'اسم ولي الأمر': 'Velinin adı', 'فؤاد عبد الله': 'Fuad Abdullah',
    'يوسف أحمد': 'Yusuf Ahmed', 'أحمد سعيد': 'Ahmed Said', 'سعيد خالد': 'Said Halid', 'زيد محمود': 'Zeyd Mahmud', 'مريم أحمد': 'Meryem Ahmed',
    'سارة محمود': 'Sare Mahmud', 'ياسر أحمد': 'Yasir Ahmed',
    'تم قبول طلاب الدفعة الجديدة في حلقة الفجر، بارك الله فيكم.': 'Yeni öğrenciler Fecr Halkası’na kabul edildi. Allah hepinizden razı olsun.',
    'إدارة مدرسة النور': "Nur Kur'an Kursu Yönetimi",
    'غدًا موعد الحلقة، وطالبان بلا مقرر تسميع: زيد محمود، بلال عمر.': 'Halka yarın ve iki öğrencinin tilaveti henüz hazırlanmadı: Zeyd Mahmud, Bilal Ömer.',
    'سورة الملك 1 - 12': 'Al-Mulk 1-12', 'سورة عبس': "'Abasa", 'سورة الملك 13 - 30': 'Al-Mulk 13-30', 'سورة التكوير': 'At-Takwir',
    'سورة النبأ 31 - 40': 'An-Naba 31-40', 'سورة الانفطار': 'Al-Infitar', 'سورة النبأ 1 - 30': 'An-Naba 1-30', 'سورة المطففين': 'Al-Mutaffifin',
    'سورة النازعات 27 - 46': "An-Nazi'at 27-46", 'سورة الانشقاق': 'Al-Inshiqaq', 'سورة النازعات 1 - 26': "An-Nazi'at 1-26", 'سورة البروج': 'Al-Buruj',
  },
};

export const NAMES = {en: {...people.en, ...texts.en}, tr: {...people.tr, ...texts.tr}};

/** How a teacher's name is shown in each language (the Arabic «أ.» before it). */
export const teacherTitle = {
  ar: (first, last) => `أ. ${first} ${last}`,
  en: (first, last, gender) => `${gender === 'Female' ? 'Ustadha' : 'Ustadh'} ${first} ${last}`,
  tr: (first, last) => `${first} ${last} Hoca`,
};
