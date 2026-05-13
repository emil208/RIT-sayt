import staffGroups from "./staffProfiles.js";

const siteConfig = (() => {
    const facebookUrl = "https://www.facebook.com/share/17V9cqf76H/";
    const instagramUrl = "https://www.instagram.com/rabitegovaz/";
    const portalUrl = "https://portal.edu.az/";

    const storage = {
        images: "ritbdplManagedImages",
        content: "ritbdplManagedContent",
        data: "ritbdplManagedData",
        cachedImages: "ritbdplCachedImages",
        cachedContent: "ritbdplCachedContent",
        cachedData: "ritbdplCachedData",
        language: "ritbdplLanguage",
        adminSession: "ritbdplAdminSession"
    };

    const defaultImages = {
        hero: "/images/hero.jpeg",
        lab: "/images/lab.JPG",
        meeting: "/images/meeting.jpeg",
        training: "/images/training.jpeg",
        automation: "/images/automation.jpg",
        electronics: "/images/electronics.jpg",
        design: "/images/design.jpg"
    };

    const dictionary = {
        az: {
            siteName: "RİT Bakı Dövlət Peşə Təhsili Mərkəzi",
            logoAlt: "Rabitə və İnformasiya Texnologiyaları üzrə Bakı Dövlət Peşə Təhsili Mərkəzi",
            skip: "Əsas məzmuna keç",
            address: "Ələsgər Qayıbov küçəsi 13/1, Bakı",
            facebookPage: "Facebook səhifəsi",
            instagramPage: "Instagram səhifəsi",
            home: "Əsas səhifə",
            about: "Haqqımızda",
            centerAbout: "Mərkəz haqqında",
            team: "Rəhbərlik və heyət",
            partners: "Tərəfdaşlar",
            education: "Tədris",
            specialties: "İxtisaslar",
            studyPlans: "Tədris planları",
            programs: "Təhsil proqramları",
            news: "Xəbərlər",
            successfulStudents: "Uğurlu Tələbələrimiz",
            contact: "Əlaqə",
            admission: "Qəbul",
            admissionPortal: "Qəbul portalı",
            viewSpecialties: "İxtisaslara bax",
            sections: "Bölmələr",
            footerAbout: "Rabitə, informasiya texnologiyaları və texniki peşələr üzrə praktik yönümlü təhsil mühiti.",
            footerEducation: "Tədris",
            campusMaps: "Korpus xəritələri",
            allRights: "Bütün hüquqlar qorunur.",
            homeAboutEyebrow: "Mərkəz haqqında",
            homeAboutTitle: "Praktik tədris, laboratoriya mühiti və əmək bazarına yaxın proqramlar",
            homeBadges: ["İKT yönümlü ixtisaslar", "Dual təhsil", "Təcrübə proqramları"],
            modelEyebrow: "Əsas istiqamətlər",
            modelTitle: "Tədris modeli",
            modelLead: "İxtisas seçimi, praktik məşğələ və işə hazırlıq bir-birini tamamlayan tədris mərhələləri kimi qurulur.",
            educationSection: "Tədris bölməsi",
            socialMedia: "Sosial media",
            latestNews: "Son xəbərlər",
            latestNewsLead: "Facebook səhifəsinə yönləndirilmiş xəbərlər və tədbir kartları.",
            loadingSite: "Sayt məlumatları yüklənir...",
            more: "Daha çox",
            close: "Bağla",
            details: "Ətraflı məlumat",
            viewOnFacebook: "Facebookda bax",
            staffTitle: "Rəhbərlik və pedaqoji heyət",
            staffGroupedLead: "Müəllimlər ixtisas və fəaliyyət istiqamətlərinə görə qruplaşdırılıb.",
            successfulStudentsTitle: "Tələbə uğurları",
            successfulStudentsLead: "Tələbə və məzunların layihə, təcrübə və iş həyatında qazandığı nəticələr.",
            partnerTitle: "Təcrübə və əməkdaşlıq tərəfdaşları",
            specialtyTitle: "İxtisas istiqamətləri",
            programStructure: "Təhsil proqramlarının quruluşu",
            contactInfo: "Əlaqə məlumatları",
            phone: "Telefon",
            mobile: "Mobil",
            email: "Email",
            social: "Sosial media",
            campusOne: "I korpus",
            campusTwo: "II korpus",
            campusTwoAddress: "Bakı Kompüter Peşə Liseyi korpusu",
            notFoundTitle: "Səhifə tapılmadı",
            notFoundText: "Seçilən səhifə mövcud deyil.",
            backHome: "Əsas səhifəyə qayıt",
            menuOpen: "Menyunu aç",
            menuClose: "Menyunu bağla",
            languageAz: "Azərbaycan dili",
            languageEn: "English",
            adminOpenSite: "Public sayta bax",
            adminLogout: "Çıxış",
            adminResetAll: "Hamısını sıfırla"
        },
        en: {
            siteName: "RIT Baku State Vocational Education Center",
            logoAlt: "Baku State Vocational Education Center for Communications and Information Technologies",
            skip: "Skip to main content",
            address: "13/1 Alasgar Gayibov Street, Baku",
            facebookPage: "Facebook page",
            instagramPage: "Instagram page",
            home: "Home",
            about: "About",
            centerAbout: "About the center",
            team: "Leadership and staff",
            partners: "Partners",
            education: "Education",
            specialties: "Specialties",
            studyPlans: "Study plans",
            programs: "Education programs",
            news: "News",
            successfulStudents: "Successful students",
            contact: "Contact",
            admission: "Admission",
            admissionPortal: "Admission portal",
            viewSpecialties: "View specialties",
            sections: "Sections",
            footerAbout: "A practical learning environment for communications, information technologies and technical vocations.",
            footerEducation: "Education",
            campusMaps: "Campus maps",
            allRights: "All rights reserved.",
            homeAboutEyebrow: "About the center",
            homeAboutTitle: "Practical training, labs and programs aligned with the labor market",
            homeBadges: ["ICT-focused specialties", "Dual education", "Internship programs"],
            modelEyebrow: "Core directions",
            modelTitle: "Education model",
            modelLead: "Specialty choice, hands-on lessons and career readiness are built as connected stages of learning.",
            educationSection: "Education section",
            socialMedia: "Social media",
            latestNews: "Latest news",
            latestNewsLead: "News and event cards linked to the official Facebook page.",
            loadingSite: "Loading site content...",
            more: "Read more",
            close: "Close",
            details: "Details",
            viewOnFacebook: "View on Facebook",
            staffTitle: "Leadership and teaching staff",
            staffGroupedLead: "Teachers are grouped by specialty and field of work.",
            successfulStudentsTitle: "Student achievements",
            successfulStudentsLead: "Results achieved by students and graduates in projects, practice and work life.",
            partnerTitle: "Practice and cooperation partners",
            specialtyTitle: "Specialty directions",
            programStructure: "Structure of education programs",
            contactInfo: "Contact information",
            phone: "Phone",
            mobile: "Mobile",
            email: "Email",
            social: "Social media",
            campusOne: "Campus I",
            campusTwo: "Campus II",
            campusTwoAddress: "Baku Computer Vocational Lyceum campus",
            notFoundTitle: "Page not found",
            notFoundText: "The selected page does not exist.",
            backHome: "Back to home",
            menuOpen: "Open menu",
            menuClose: "Close menu",
            languageAz: "Azerbaijani",
            languageEn: "English",
            adminOpenSite: "View public site",
            adminLogout: "Log out",
            adminResetAll: "Reset all"
        }
    };

    const sectionOrder = [
        { key: "/", labelKey: "home" },
        { key: "/haqqimizda", labelKey: "centerAbout" },
        { key: "/rehberlik-heyet", labelKey: "team" },
        { key: "/terefdaslar", labelKey: "partners" },
        { key: "/tedris/ixtisaslar", labelKey: "specialties" },
        { key: "/tedris/planlar", labelKey: "studyPlans" },
        { key: "/tedris/proqramlar", labelKey: "programs" },
        { key: "/ugurlu-telebeler", labelKey: "successfulStudents" },
        { key: "/xeberler", labelKey: "news" },
        { key: "/elaqe", labelKey: "contact" }
    ];

    const adminSections = sectionOrder;

    const defaultContent = {
        "/": {
            imageKey: "hero",
            title: {
                az: "Rabitə və İnformasiya Texnologiyaları üzrə peşəkar gələcək",
                en: "A professional future in communications and IT"
            },
            lead: {
                az: "İKT, rabitə, elektronika, dizayn və texniki xidmət sahələrində real avadanlıq, laboratoriya və işəgötürən tərəfdaşlığı ilə praktik təhsil.",
                en: "Practical education in ICT, communications, electronics, design and technical service with real equipment, labs and employer partnerships."
            },
            body: {
                az: "Mərkəz rabitə və informasiya texnologiyaları sahəsində tələbələrin biliklərini real iş mühitinə bağlayan tədris yanaşması ilə fəaliyyət göstərir.",
                en: "The center connects technical knowledge with real work environments through practice-led teaching in communications and information technologies."
            }
        },
        "/haqqimizda": {
            imageKey: "training",
            title: {
                az: "Mərkəz haqqında",
                en: "About the center"
            },
            lead: {
                az: "Rabitə və informasiya texnologiyaları sahəsində praktik yönümlü peşə hazırlığı.",
                en: "Practice-oriented vocational training in communications and information technologies."
            },
            body: {
                az: "Rabitə və İnformasiya Texnologiyaları üzrə Bakı Dövlət Peşə Təhsili Mərkəzi tələbələrə texniki bilikləri praktik bacarıqlarla birləşdirən müasir peşə təhsili təqdim edir.\nTədris prosesi ixtisas dərsləri, laboratoriya məşğələləri, istehsalat təcrübəsi və işəgötürən tərəfdaşlığı üzərində qurulur.",
                en: "The Baku State Vocational Education Center for Communications and Information Technologies provides modern vocational education that combines technical knowledge with practical skills.\nThe learning process is built around specialty lessons, laboratory practice, workplace training and employer cooperation."
            }
        },
        "/rehberlik-heyet": {
            imageKey: "lab",
            title: {
                az: "Rəhbərlik və heyət",
                en: "Leadership and staff"
            },
            lead: {
                az: "İdarəetmə, tədris və istehsalat təlimi komandası bir strukturda təqdim olunur.",
                en: "The management, teaching and workplace training team is presented in one clear structure."
            },
            body: {
                az: "Heyət strukturu direktor, direktor müavinləri, istehsalat təlimi ustaları, ixtisas və ümumtəhsil fənn müəllimləri üzrə bölünür.",
                en: "The staff structure includes the director, deputy directors, workplace training masters, specialty teachers and general education teachers."
            }
        },
        "/terefdaslar": {
            imageKey: "meeting",
            title: {
                az: "Tərəfdaşlar",
                en: "Partners"
            },
            lead: {
                az: "Müqavilə və memorandumlarla təcrübə proqramları, dual təhsil və işə hazırlıq imkanları genişləndirilir.",
                en: "Agreements and memorandums expand internships, dual education and career readiness opportunities."
            },
            body: {
                az: "Müqavilə və memorandum bağlanan şirkətlər tələbələr üçün təcrübə, mentorluq və real iş mühiti imkanları yaradır.",
                en: "Partner companies create internship, mentoring and real workplace opportunities for students."
            }
        },
        "/tedris/ixtisaslar": {
            imageKey: "hero",
            title: {
                az: "İxtisaslar",
                en: "Specialties"
            },
            lead: {
                az: "İKT, rabitə, dizayn və texniki xidmət istiqamətlərində peşə hazırlığı.",
                en: "Vocational training in ICT, communications, design and technical service."
            },
            body: {
                az: "Qəbul elanlarında göstərilən İKT, rabitə, texniki xidmət, dizayn və ofis xidmətləri üzrə istiqamətlər.",
                en: "Directions in ICT, communications, technical service, design and office services listed in admission announcements."
            }
        },
        "/tedris/planlar": {
            imageKey: "training",
            title: {
                az: "Tədris planları",
                en: "Study plans"
            },
            lead: {
                az: "Tədris planları ixtisas səviyyəsinə, qəbul formasına və praktik məşğələ yükünə görə strukturlaşdırılır.",
                en: "Study plans are structured by specialty level, admission format and practical training load."
            },
            body: {
                az: "Baza biliklər, ixtisas fənləri, praktiki məşğələ və istehsalat təcrübəsi ardıcıllıqla planlaşdırılır.",
                en: "Core knowledge, specialty subjects, hands-on practice and workplace training are planned in sequence."
            }
        },
        "/tedris/proqramlar": {
            imageKey: "lab",
            title: {
                az: "Təhsil proqramları",
                en: "Education programs"
            },
            lead: {
                az: "Proqramlarda nəzəri bilik, laboratoriya işi və istehsalat təcrübəsi birlikdə verilir.",
                en: "Programs combine theory, laboratory work and workplace practice."
            },
            body: {
                az: "Proqramlar tələbəni mərhələli şəkildə sahə biliklərinə, laboratoriya bacarıqlarına və real tapşırıqlara hazırlayır.",
                en: "Programs prepare students step by step for field knowledge, lab skills and real assignments."
            }
        },
        "/ugurlu-telebeler": {
            imageKey: "meeting",
            title: {
                az: "Uğurlu Tələbələrimiz",
                en: "Successful students"
            },
            lead: {
                az: "Tələbə və məzunların layihə, təcrübə və iş həyatında qazandığı nəticələr.",
                en: "Results achieved by students and graduates in projects, practice and work life."
            },
            body: {
                az: "Bu bölmədə tələbələrin peşəkar inkişafı, təcrübə uğurları, yarış nəticələri və iş həyatına keçid hekayələri təqdim olunur.",
                en: "This section presents students' professional growth, practice achievements, competition results and career transition stories."
            }
        },
        "/xeberler": {
            imageKey: "meeting",
            title: {
                az: "Xəbərlər",
                en: "News"
            },
            lead: {
                az: "Sosial media və mərkəz yenilikləri kart formatında təqdim olunur.",
                en: "Social media and center updates are presented as news cards."
            },
            body: {
                az: "Mərkəzin tədbirləri, qəbul elanları və tədris yenilikləri bir yerdə təqdim olunur.",
                en: "Events, admission announcements and education updates are collected in one place."
            }
        },
        "/elaqe": {
            imageKey: "training",
            title: {
                az: "Əlaqə",
                en: "Contact"
            },
            lead: {
                az: "Hər iki korpusun xəritəsi, telefon nömrələri və email ünvanı.",
                en: "Maps for both campuses, phone numbers and email address."
            },
            body: {
                az: "Müraciətlər üçün telefon, email və sosial media kanalları aktivdir. Hər iki korpusun xəritəsi aşağıda göstərilir.",
                en: "Phone, email and social media channels are available for inquiries. Maps for both campuses are shown below."
            }
        }
    };

    const siteData = {
        stats: [
            { number: "15+", label: { az: "İKT və texniki yönümlü ixtisas", en: "ICT and technical specialties" } },
            { number: "2", label: { az: "Tədris korpusu", en: "Teaching campuses" } },
            { number: "6", label: { az: "Heyət istiqaməti", en: "Staff directions" } },
            { number: "100%", label: { az: "Praktik tədris fokusu", en: "Practice-focused learning" } }
        ],
        homeCards: [
            {
                icon: "school",
                title: { az: "İxtisas seçimi", en: "Specialty choice" },
                body: {
                    az: "Veb, şəbəkə, elektronika, texniki dəstək, dizayn və ofis xidmətləri üzrə proqramlar.",
                    en: "Programs in web, networks, electronics, technical support, design and office services."
                }
            },
            {
                icon: "book",
                tagClass: "gold",
                title: { az: "Praktik məşğələ", en: "Hands-on practice" },
                body: {
                    az: "Laboratoriya, emalatxana və istehsalat təcrübəsi tədrisin əsas hissəsi kimi qurulur.",
                    en: "Laboratories, workshops and workplace practice are a core part of learning."
                }
            },
            {
                icon: "briefcase",
                tagClass: "coral",
                title: { az: "İşə hazırlıq", en: "Career readiness" },
                body: {
                    az: "Tərəfdaşlarla memorandumlar və real iş mühitinə keçid imkanları tələbələri gücləndirir.",
                    en: "Partnership memorandums and access to real workplaces strengthen students readiness."
                }
            }
        ],
        aboutCards: [
            {
                icon: "certificate",
                title: { az: "Peşəkar yönüm", en: "Professional direction" },
                body: {
                    az: "Tələbə yalnız nəzəri bilik almır, seçdiyi sahənin real iş prosesinə hazırlaşır.",
                    en: "Students do not only learn theory; they prepare for the real workflow of their field."
                }
            },
            {
                icon: "portal",
                tagClass: "gold",
                title: { az: "İKT və rabitə", en: "ICT and communications" },
                body: {
                    az: "Proqramlaşdırma, şəbəkə, elektronika, rabitə və rəqəmsal bacarıqlar əsas fokusdadır.",
                    en: "Programming, networking, electronics, communications and digital skills are core focus areas."
                }
            },
            {
                icon: "briefcase",
                tagClass: "coral",
                title: { az: "Tərəfdaş ekosistemi", en: "Partner ecosystem" },
                body: {
                    az: "Müqavilələr və memorandumlar tələbələrin təcrübə imkanlarını genişləndirir.",
                    en: "Agreements and memorandums expand students practice opportunities."
                }
            }
        ],
        specialties: [
            { az: "Elektronika və kommunikasiya sistemlərinin istismarı", en: "Operation of electronics and communication systems" },
            { az: "Kompüter şəbəkələri və şəbəkə inzibatçılığı", en: "Computer networks and network administration" },
            { az: "Veb dizayner və proqram təminatı", en: "Web design and software" },
            { az: "Sistem və şəbəkə xidməti üzrə texnik", en: "System and network service technician" },
            { az: "Mobil telefonların təmiri ustası", en: "Mobile phone repair specialist" },
            { az: "Kompüterlərin təmiri və texniki xidmət üzrə usta", en: "Computer repair and technical service specialist" },
            { az: "Poliqrafiya üzrə dizayner", en: "Printing design specialist" },
            { az: "Telekommunikasiyada kompüter texnikasının istismarı üzrə operator", en: "Computer equipment operator in telecommunications" },
            { az: "Radio-televiziya aparatlarının təmiri və xidməti radiomexaniki", en: "Radio and TV equipment service mechanic" },
            { az: "İnformasiya texnologiyaları üzrə texniki dəstək mütəxəssisi", en: "IT technical support specialist" },
            { az: "Kombi və kondisioner ustası", en: "Heating and air-conditioning technician" },
            { az: "Rabitə quraşdırıcısı-kabelçi", en: "Communications installer and cabling specialist" },
            { az: "Qrafik dizayner", en: "Graphic designer" },
            { az: "Əməliyyatçı mühasib", en: "Accounting operator" },
            { az: "Kargüzar", en: "Office clerk" }
        ],
        team: [
            {
                initials: "D",
                title: { az: "Direktor", en: "Director" },
                body: {
                    az: "Mərkəzin idarəetməsi, strateji inkişafı və tədris keyfiyyətinə rəhbərlik edir.",
                    en: "Leads center management, strategic development and education quality."
                },
                points: [
                    { az: "İnkişaf strategiyası", en: "Development strategy" },
                    { az: "Tərəfdaşlıq siyasəti", en: "Partnership policy" },
                    { az: "Keyfiyyət nəzarəti", en: "Quality control" }
                ]
            },
            {
                initials: "DM",
                title: { az: "Direktor müavinləri", en: "Deputy directors" },
                body: {
                    az: "Tədris prosesi, tələbə həyatı və gündəlik akademik idarəetməni koordinasiya edir.",
                    en: "Coordinate the learning process, student life and daily academic management."
                },
                points: [
                    { az: "Dərs cədvəlləri", en: "Lesson schedules" },
                    { az: "Tədris planları", en: "Study plans" },
                    { az: "Tərbiyə işləri", en: "Student development" }
                ]
            },
            {
                initials: "U",
                title: { az: "İstehsalat təlimi ustaları", en: "Workplace training masters" },
                body: {
                    az: "Emalatxana və laboratoriya məşğələlərində tələbələrin praktik bacarıqlarını formalaşdırır.",
                    en: "Build students practical skills in workshops and laboratories."
                },
                points: [
                    { az: "Laboratoriya işi", en: "Lab work" },
                    { az: "İstehsalat təcrübəsi", en: "Workplace practice" },
                    { az: "Dual təhsil", en: "Dual education" }
                ]
            },
            {
                initials: "İF",
                title: { az: "İxtisas fənn müəllimləri", en: "Specialty teachers" },
                body: {
                    az: "İKT, rabitə, dizayn və texniki xidmət istiqamətlərində peşə yönümlü dərslər aparır.",
                    en: "Teach vocational lessons in ICT, communications, design and technical service."
                },
                points: [
                    { az: "Proqramlaşdırma", en: "Programming" },
                    { az: "Şəbəkə", en: "Networking" },
                    { az: "Dizayn", en: "Design" }
                ]
            },
            {
                initials: "ÜF",
                title: { az: "Ümumtəhsil fənn müəllimləri", en: "General education teachers" },
                body: {
                    az: "Tələbələrin baza biliklərini, ünsiyyət və analitik düşünmə bacarıqlarını gücləndirir.",
                    en: "Strengthen core knowledge, communication and analytical thinking skills."
                },
                points: [
                    { az: "Baza fənlər", en: "Core subjects" },
                    { az: "Kommunikasiya", en: "Communication" },
                    { az: "Analitik bacarıqlar", en: "Analytical skills" }
                ]
            },
            {
                initials: "M",
                title: { az: "Metodik heyət", en: "Methodology staff" },
                body: {
                    az: "Qiymətləndirmə, metodiki dəstək və təlim nəticələrinin izlənməsini təmin edir.",
                    en: "Supports assessment, methodology and tracking of learning outcomes."
                },
                points: [
                    { az: "Metodiki dəstək", en: "Methodology support" },
                    { az: "Monitorinq", en: "Monitoring" },
                    { az: "Nəticə analizi", en: "Outcome analysis" }
                ]
            }
        ],
        staffGroups,
        partners: [
            {
                tag: { az: "Memorandum", en: "Memorandum" },
                tagClass: "",
                title: "Founder Club",
                body: {
                    az: "Peşə təhsilində təcrübə proqramlarının genişləndirilməsi və tələbələrin real layihələrə çıxışı.",
                    en: "Expanding internship programs and connecting students with real projects."
                },
                image: "automation"
            },
            {
                tag: { az: "Dual təhsil", en: "Dual education" },
                tagClass: "gold",
                title: "İ Service MMC",
                body: {
                    az: "Mobil telefonların təmiri istiqamətində praktik təcrübə və işəgötürən dəstəyi.",
                    en: "Practical experience and employer support in mobile phone repair."
                },
                image: "electronics"
            },
            {
                tag: { az: "Təcrübə", en: "Practice" },
                tagClass: "coral",
                title: "Qanun Nəşriyyatı və Tuna QSC",
                body: {
                    az: "Poliqrafiya və qrafik dizayn ixtisasları üzrə iş yerində təcrübə imkanları.",
                    en: "Workplace practice opportunities in printing and graphic design."
                },
                image: "design"
            }
        ],
        news: [
            {
                tag: { az: "Facebook", en: "Facebook" },
                tagClass: "",
                title: {
                    az: "2025-2026-cı tədris ili üzrə tələbə qəbuluna start verilir",
                    en: "Student admission for the 2025-2026 academic year is starting"
                },
                body: {
                    az: "Qəbul ilk və texniki peşə təhsili səviyyələri üzrə portal.edu.az vasitəsilə aparılır.",
                    en: "Admission for initial and technical vocational levels is managed through portal.edu.az."
                },
                image: "meeting",
                url: facebookUrl
            },
            {
                tag: { az: "Tədris", en: "Education" },
                tagClass: "gold",
                title: { az: "Laboratoriya məşğələləri", en: "Laboratory practice" },
                body: {
                    az: "Tələbələr texniki avadanlıqlarla praktik bacarıqlarını inkişaf etdirirlər.",
                    en: "Students develop practical skills using technical equipment."
                },
                image: "lab",
                url: facebookUrl
            },
            {
                tag: { az: "Tədbir", en: "Event" },
                tagClass: "coral",
                title: { az: "Peşə təhsili üzrə görüş", en: "Vocational education meeting" },
                body: {
                    az: "Mərkəzin fəaliyyəti və inkişaf istiqamətləri üzrə görüş təşkil olunub.",
                    en: "A meeting was held on the center activities and development directions."
                },
                image: "hero",
                url: facebookUrl
            }
        ],
        planCards: [
            {
                icon: "school",
                title: { az: "İlk peşə və texniki peşə təhsili", en: "Initial and technical vocational education" },
                body: {
                    az: "Baza biliklər, ixtisas fənləri, praktiki məşğələ və istehsalat təcrübəsi ardıcıllıqla planlaşdırılır.",
                    en: "Core knowledge, specialty subjects, practical lessons and workplace training are planned in sequence."
                },
                points: {
                    az: ["Nəzəri modullar", "Laboratoriya məşğələləri", "İstehsalat təcrübəsi"],
                    en: ["Theory modules", "Laboratory practice", "Workplace training"]
                }
            },
            {
                icon: "certificate",
                tagClass: "gold",
                title: { az: "Yüksək texniki peşə təhsili", en: "Higher technical vocational education" },
                body: {
                    az: "Şəbəkə inzibatçılığı, proqram təminatı və kommunikasiya sistemləri üzrə daha dərin texniki hazırlıq.",
                    en: "Deeper technical preparation in network administration, software and communication systems."
                },
                points: {
                    az: ["İxtisaslaşmış modullar", "Layihə əsaslı tədris", "Qiymətləndirmə mərhələləri"],
                    en: ["Specialized modules", "Project-based learning", "Assessment stages"]
                }
            },
            {
                icon: "briefcase",
                tagClass: "coral",
                title: { az: "Dual təhsil", en: "Dual education" },
                body: {
                    az: "Tədrisin bir hissəsi tərəfdaş müəssisələrlə real iş mühitində aparılır.",
                    en: "Part of the program is delivered in real workplaces together with partner organizations."
                },
                points: {
                    az: ["İş yerində öyrənmə", "Mentor dəstəyi", "Peşə davranışları"],
                    en: ["Learning at work", "Mentor support", "Professional behavior"]
                }
            }
        ],
        programCards: [
            {
                icon: "portal",
                title: { az: "Rəqəmsal bacarıqlar", en: "Digital skills" },
                body: {
                    az: "Proqramlaşdırma, texniki dəstək, şəbəkə və sistem idarəetməsi.",
                    en: "Programming, technical support, networking and system administration."
                }
            },
            {
                icon: "shield",
                tagClass: "gold",
                title: { az: "Texniki xidmət", en: "Technical service" },
                body: {
                    az: "Elektronika, rabitə avadanlığı, mobil cihaz və kompüter texniki xidməti.",
                    en: "Electronics, communications equipment, mobile device and computer service."
                }
            },
            {
                icon: "book",
                tagClass: "coral",
                title: { az: "Dizayn və poliqrafiya", en: "Design and printing" },
                body: {
                    az: "Qrafik dizayn, veb dizayn və poliqrafiya üzrə praktik hazırlıq.",
                    en: "Practical preparation in graphic design, web design and printing."
                }
            }
        ],
        successfulStudents: [
            {
                tag: { az: "Təcrübə", en: "Practice" },
                tagClass: "",
                title: {
                    az: "Qrafik dizayn istiqaməti üzrə məzunumuz yaradıcı agentlikdə fəaliyyətə başladı",
                    en: "Our graphic design graduate started working at a creative agency"
                },
                body: {
                    az: "Portfoliolu yekun işi və istehsalat təcrübəsi nəticəsində məzunumuz real layihələrdə iştirak etməyə başlayıb.",
                    en: "Thanks to a portfolio-based final project and workplace practice, our graduate started contributing to real client projects."
                },
                image: "design",
                url: ""
            },
            {
                tag: { az: "Layihə", en: "Project" },
                tagClass: "gold",
                title: {
                    az: "Şəbəkə inzibatçılığı tələbəmiz texniki layihə təqdimatı ilə fərqləndi",
                    en: "Our network administration student stood out with a technical project presentation"
                },
                body: {
                    az: "Laboratoriya məşğələlərində hazırlanan layihə komanda işi, təhlükəsizlik və şəbəkə qurulumu bacarıqlarını nümayiş etdirdi.",
                    en: "The lab-built project demonstrated teamwork, security awareness and network deployment skills."
                },
                image: "electronics",
                url: ""
            },
            {
                tag: { az: "İşə qəbul", en: "Employment" },
                tagClass: "coral",
                title: {
                    az: "Veb dizayn və proqram təminatı üzrə tələbəmiz tərəfdaş şirkətdə işə qəbul olundu",
                    en: "Our web design and software student was hired by a partner company"
                },
                body: {
                    az: "Təcrübə müddətində göstərdiyi nəticələrdən sonra tələbəmiz junior səviyyədə iş təklifi alıb.",
                    en: "After strong results during internship, the student received a junior-level job offer."
                },
                image: "automation",
                url: ""
            },
            {
                tag: { az: "İnkişaf", en: "Growth" },
                tagClass: "",
                title: {
                    az: "Əməliyyatçı-mühasib ixtisası üzrə tələbəmiz rəqəmsal ofis bacarıqları ilə seçildi",
                    en: "Our accounting operator student stood out with digital office skills"
                },
                body: {
                    az: "Sənədləşmə, hesabat və ofis proqramları üzrə bacarıqlarını praktik tapşırıqlarla inkişaf etdirən tələbəmiz nümunə nəticə göstərib.",
                    en: "The student showed exemplary progress by strengthening documentation, reporting and office software skills through practical tasks."
                },
                image: "training",
                url: ""
            }
        ],
        contactItems: [
            { label: { az: "Ünvan", en: "Address" }, value: { az: "Ələsgər Qayıbov küçəsi 13/1, Bakı", en: "13/1 Alasgar Gayibov Street, Baku" }, url: "" },
            { label: { az: "Telefon", en: "Phone" }, value: { az: "(012) 56 749 02, (012) 567 18 66", en: "(012) 56 749 02, (012) 567 18 66" }, url: "tel:+994125674902" },
            { label: { az: "Mobil", en: "Mobile" }, value: { az: "+994 99 739 95 65", en: "+994 99 739 95 65" }, url: "tel:+994997399565" },
            { label: { az: "Email", en: "Email" }, value: { az: "rabite@vet.edu.az", en: "rabite@vet.edu.az" }, url: "mailto:rabite@vet.edu.az" },
            { label: { az: "Sosial media", en: "Social media" }, value: { az: "Facebook səhifəsi", en: "Facebook page" }, url: facebookUrl }
        ],
        contactMaps: [
            {
                title: { az: "I korpus", en: "Campus I" },
                body: { az: "Ələsgər Qayıbov küçəsi 13/1, Bakı", en: "13/1 Alasgar Gayibov Street, Baku" },
                url: "https://www.google.com/maps?q=%C6%8Fl%C9%99sg%C9%99r%20Qay%C4%B1bov%20k%C3%BC%C3%A7%C9%99si%2013%2F1%20Bak%C4%B1&output=embed"
            },
            {
                title: { az: "II korpus", en: "Campus II" },
                body: { az: "Bakı Kompüter Peşə Liseyi korpusu", en: "Baku Computer Vocational Lyceum campus" },
                url: "https://www.google.com/maps?q=Bak%C4%B1%20Komp%C3%BCter%20Pe%C5%9F%C9%99%20Liseyi&output=embed"
            }
        ]
    };

    return {
        facebookUrl,
        instagramUrl,
        portalUrl,
        storage,
        defaultImages,
        dictionary,
        defaultContent,
        sectionOrder,
        adminSections,
        siteData
    };
})();

export default siteConfig;


