// The made-up world of the staff screens in English, Turkish, Russian and Uzbek, keyed by the Arabic text of mock-api.mjs.
// The Arabic world stays as it is in mock-api.mjs; a key that is not here prints a warning and stays Arabic.
// Recitation texts are written the way the real backend writes them for that reader
// (RecitationContentFormatter: the surah's name from QuranMetaData/surah_names.json, "1-12").
// Keys with a ":" are for the same Arabic word in another sense (العمر = the family name Al-Omar, العمر:age = "age").
// Russian and Uzbek people carry family names (`surnames`: Yusuf's family is Саидов / Saidov), as a school there would.
// Uzbek is Latin script with ‘ (U+2018) and ’ (U+2019), never Cyrillic.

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
  ru: {
    'عبد الله': 'Абдулла', 'حسن': 'Хасан', 'محمد': 'Мухаммад', 'سالم': 'Салим', 'فاطمة': 'Фатима', 'علي': 'Али', 'خالد': 'Халид',
    'عائشة': 'Аиша', 'عبد الرحمن': 'Абдурахман', 'يوسف': 'Юсуф', 'سمية': 'Сумайя', 'أحمد': 'Ахмед', 'عمر': 'Умар',
    'سلمان': 'Салман', 'زيد': 'Зайд', 'محمود': 'Махмуд', 'أنس': 'Анас', 'سعيد': 'Саид', 'حمزة': 'Хамза', 'بلال': 'Билал', 'إبراهيم': 'Ибрагим',
    'مريم': 'Марьям', 'سارة': 'Сара', 'ليان': 'Амина', 'هدى': 'Худа', 'رقية': 'Рукия', 'مصطفى': 'Мустафа', 'جنى': 'Камила',
    'نور': 'Нурия', 'ياسين': 'Ясин', 'تسنيم': 'Хадиджа', 'معاذ': 'Муаз', 'شهد': 'Зайнаб',
  },
  uz: {
    'عبد الله': 'Abdulloh', 'حسن': 'Hasan', 'محمد': 'Muhammad', 'سالم': 'Salim', 'فاطمة': 'Fotima', 'علي': 'Ali', 'خالد': 'Xolid',
    'عائشة': 'Oysha', 'عبد الرحمن': 'Abdurahmon', 'يوسف': 'Yusuf', 'سمية': 'Sumayya', 'أحمد': 'Ahmad', 'عمر': 'Umar',
    'سلمان': 'Salmon', 'زيد': 'Zayd', 'محمود': 'Mahmud', 'أنس': 'Anas', 'سعيد': 'Said', 'حمزة': 'Hamza', 'بلال': 'Bilol', 'إبراهيم': 'Ibrohim',
    'مريم': 'Maryam', 'سارة': 'Madina', 'ليان': 'Laylo', 'هدى': 'Hilola', 'رقية': 'Ruqiya', 'مصطفى': 'Mustafo', 'جنى': 'Kamola',
    'نور': 'Nodira', 'ياسين': 'Yosin', 'تسنيم': 'Dilnoza', 'معاذ': 'Muoz', 'شهد': 'Shahzoda',
  },
};

/** Family names (the man's form), keyed by the Arabic last name of mock-api.mjs (the father's name in the Arabic world). */
const surnames = {
  ru: {
    'أحمد': 'Саидов', 'خالد': 'Халидов', 'علي': 'Алиев', 'محمود': 'Махмудов', 'سعيد': 'Сулейманов', 'يوسف': 'Юсупов', 'عمر': 'Умаров',
    'سامر': 'Курбанов', 'سليم': 'Шарипов', 'حسن': 'Хасанов', 'ماهر': 'Магомедов', 'وليد': 'Валиев', 'رامي': 'Рамазанов', 'ياسر': 'Исмаилов',
    'فادي': 'Файзуллин', 'سالم': 'Салимов', 'العمر': 'Абдуллаев', 'فؤاد': 'Нуриев', 'سامي': 'Сабиров', 'مازن': 'Мансуров', 'وائل': 'Гарипов',
    'عادل': 'Адилов', 'نبيل': 'Набиев',
  },
  uz: {
    'أحمد': 'Saidov', 'خالد': 'Xolidov', 'علي': 'Aliyev', 'محمود': 'Mahmudov', 'سعيد': 'Sulaymonov', 'يوسف': 'Yusupov', 'عمر': 'Umarov',
    'سامر': 'Qurbonov', 'سليم': 'Sharipov', 'حسن': 'Hasanov', 'ماهر': 'Rahimov', 'وليد': 'Valiyev', 'رامي': 'Ramazonov', 'ياسر': 'Ismoilov',
    'فادي': 'Fayzullayev', 'سالم': 'Salimov', 'العمر': 'Abdullayev', 'فؤاد': 'Nuriddinov', 'سامي': 'Sobirov', 'مازن': 'Mansurov', 'وائل': 'G‘afurov',
    'عادل': 'Odilov', 'نبيل': 'Nabiyev',
  },
};

/** A person's last name in this language: the family name where the language writes one (a woman's ends in -а / -a), else the name itself. */
export const lastName = (lang, ar, gender) => {
  const man = surnames[lang]?.[ar];
  if (man === undefined) return undefined;
  return gender === 'Female' ? man + (lang === 'ru' ? 'а' : 'a') : man;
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
  ru: {
    'مدرسة النور': 'Школа ан-Нур',
    'الفصل الأول 2026': 'Осенний семестр 2026', 'الفصل الثاني 2027': 'Весенний семестр 2027', 'الفصل الثاني 2026': 'Весенний семестр 2026', 'الفصل الأول 2025': 'Осенний семестр 2025',
    'حلقة الفجر': 'Халака аль-Фаджр', 'حلقة النور': 'Халака ан-Нур', 'حلقة الإتقان': 'Халака аль-Иткан', 'حلقة التبيان': 'Халака ат-Тибьян',
    'حلقة الهدى': 'Халака аль-Худа', 'حلقة البيان': 'Халака аль-Баян',
    'قسم البنين': 'Отделение мальчиков', 'قسم البنات': 'Отделение девочек',
    'التسجيل في مدرسة النور': 'Запись в школу ан-Нур', 'املأ النموذج، ونتواصل معك لتحديد الحلقة المناسبة.': 'Заполните форму, и мы свяжемся с вами, чтобы подобрать халаку.',
    'العمر:age': 'Возраст', 'مقدار الحفظ الحالي': 'Сколько уже выучено', 'أقل من جزء': 'Меньше одного джуза', 'من جزء إلى خمسة أجزاء': 'От одного до пяти джузов',
    'أكثر من خمسة أجزاء': 'Больше пяти джузов', 'الأوقات المناسبة': 'Удобное время', 'بعد الفجر': 'После фаджра', 'بعد العصر': 'После асра',
    'بعد المغرب': 'После магриба', 'اسم ولي الأمر': 'Имя родителя', 'فؤاد عبد الله': 'Фуад Нуриев',
    'يوسف أحمد': 'Юсуф Саидов', 'أحمد سعيد': 'Ахмед Саидов', 'سعيد خالد': 'Саид Сулейманов', 'زيد محمود': 'Зайд Махмудов', 'مريم أحمد': 'Марьям Саидова',
    'سارة محمود': 'Сара Махмудова', 'ياسر أحمد': 'Ясир Исмаилов',
    'تم قبول طلاب الدفعة الجديدة في حلقة الفجر، بارك الله فيكم.': 'Новые ученики приняты в халаку аль-Фаджр. Да благословит вас Аллах!',
    'إدارة مدرسة النور': 'Администрация школы ан-Нур',
    'غدًا موعد الحلقة، وطالبان بلا مقرر تسميع: زيد محمود، بلال عمر.': 'Завтра занятие халаки, а у двух учеников нет задания: Зайд Махмудов, Билал Умаров.',
    'سورة الملك 1 - 12': 'Аль-Мульк 1-12', 'سورة عبس': 'Абаса', 'سورة الملك 13 - 30': 'Аль-Мульк 13-30', 'سورة التكوير': 'Ат-Таквир',
    'سورة النبأ 31 - 40': 'Ан-Наба 31-40', 'سورة الانفطار': 'Аль-Инфитар', 'سورة النبأ 1 - 30': 'Ан-Наба 1-30', 'سورة المطففين': 'Аль-Мутаффифин',
    'سورة النازعات 27 - 46': 'Ан-Назиат 27-46', 'سورة الانشقاق': 'Аль-Иншикак', 'سورة النازعات 1 - 26': 'Ан-Назиат 1-26', 'سورة البروج': 'Аль-Бурудж',
  },
  uz: {
    'مدرسة النور': 'Nur Qur’on maktabi',
    'الفصل الأول 2026': 'Kuzgi semestr 2026', 'الفصل الثاني 2027': 'Bahorgi semestr 2027', 'الفصل الثاني 2026': 'Bahorgi semestr 2026', 'الفصل الأول 2025': 'Kuzgi semestr 2025',
    'حلقة الفجر': 'Fajr halqasi', 'حلقة النور': 'Nur halqasi', 'حلقة الإتقان': 'Itqon halqasi', 'حلقة التبيان': 'Tibyon halqasi',
    'حلقة الهدى': 'Hudo halqasi', 'حلقة البيان': 'Bayon halqasi',
    'قسم البنين': 'O‘g‘il bolalar bo‘limi', 'قسم البنات': 'Qizlar bo‘limi',
    'التسجيل في مدرسة النور': 'Nur Qur’on maktabiga yozilish', 'املأ النموذج، ونتواصل معك لتحديد الحلقة المناسبة.': 'Shaklni to‘ldiring, sizga mos halqani tanlash uchun o‘zimiz bog‘lanamiz.',
    'العمر:age': 'Yoshi', 'مقدار الحفظ الحالي': 'Qancha yodlagansiz', 'أقل من جزء': 'Bir poradan kam', 'من جزء إلى خمسة أجزاء': 'Bir poradan besh poragacha',
    'أكثر من خمسة أجزاء': 'Besh poradan ko‘p', 'الأوقات المناسبة': 'Qulay vaqtlar', 'بعد الفجر': 'Bomdoddan keyin', 'بعد العصر': 'Asrdan keyin',
    'بعد المغرب': 'Shomdan keyin', 'اسم ولي الأمر': 'Ota-onaning ismi', 'فؤاد عبد الله': 'Farhod Nuriddinov',
    'يوسف أحمد': 'Yusuf Saidov', 'أحمد سعيد': 'Ahmad Saidov', 'سعيد خالد': 'Said Sulaymonov', 'زيد محمود': 'Zayd Mahmudov', 'مريم أحمد': 'Maryam Saidova',
    'سارة محمود': 'Madina Mahmudova', 'ياسر أحمد': 'Yosir Ismoilov',
    'تم قبول طلاب الدفعة الجديدة في حلقة الفجر، بارك الله فيكم.': 'Yangi o‘quvchilar Fajr halqasiga qabul qilindi. Alloh barakali qilsin!',
    'إدارة مدرسة النور': 'Nur Qur’on maktabi ma’muriyati',
    'غدًا موعد الحلقة، وطالبان بلا مقرر تسميع: زيد محمود، بلال عمر.': 'Ertaga halqa mashg‘uloti, ikki o‘quvchiga hali yod topshirish belgilanmagan: Zayd Mahmudov, Bilol Umarov.',
    'سورة الملك 1 - 12': 'Mulk 1-12', 'سورة عبس': 'Abasa', 'سورة الملك 13 - 30': 'Mulk 13-30', 'سورة التكوير': 'Takvir',
    'سورة النبأ 31 - 40': 'Naba 31-40', 'سورة الانفطار': 'Infitor', 'سورة النبأ 1 - 30': 'Naba 1-30', 'سورة المطففين': 'Mutaffifin',
    'سورة النازعات 27 - 46': 'Noziot 27-46', 'سورة الانشقاق': 'Inshiqoq', 'سورة النازعات 1 - 26': 'Noziot 1-26', 'سورة البروج': 'Buruj',
  },
};

export const NAMES = Object.fromEntries(['en', 'tr', 'ru', 'uz'].map((l) => [l, {...people[l], ...texts[l]}]));

/** How a teacher's name is shown in each language (the Arabic «أ.» before it). */
export const teacherTitle = {
  ar: (first, last) => `أ. ${first} ${last}`,
  en: (first, last, gender) => `${gender === 'Female' ? 'Ustadha' : 'Ustadh'} ${first} ${last}`,
  tr: (first, last) => `${first} ${last} Hoca`,
  ru: (first, last, gender) => `${gender === 'Female' ? 'Устаза' : 'Устаз'} ${first} ${last}`,
  uz: (first, last) => `Ustoz ${first} ${last}`,
};
