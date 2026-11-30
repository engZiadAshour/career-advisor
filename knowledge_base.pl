:- encoding(utf8).
% knowledge_base.pl -- FACTS ONLY. Add a career by adding one line to each table.

% job(Id, EnglishTitle, ArabicTitle)
job(frontend,  'Frontend Developer',  'مطوّر واجهات أمامية').
job(backend,   'Backend Developer',   'مطوّر Backend').
job(fullstack, 'Full-Stack Developer','مطوّر Full-Stack').
job(mobile,    'Mobile Developer',    'مطوّر تطبيقات موبايل').
job(datasci,   'Data Scientist / ML', 'عالم بيانات / ML').
job(devops,    'DevOps Engineer',     'مهندس DevOps').
job(security,  'Security Engineer',   'مهندس أمن سيبراني').
job(games,     'Game Developer',      'مطوّر ألعاب').

% job_data(Id, Interests, RequiredSkills, WorkStyles, Priorities, MinLevel)
job_data(frontend,  [ui],               [html_css,javascript,git],         [team,fast],         [creative,balance], 1).
job_data(backend,   [backend,data],     [python,sql,git,linux],            [independent,remote],[stability,balance],2).
job_data(fullstack, [ui,backend],       [javascript,html_css,sql,git],     [fast,team],         [growth,earning],   3).
job_data(mobile,    [mobile,ui],        [java,javascript,git],             [team,fast],         [creative,growth],  2).
job_data(datasci,   [data,ai],          [python,math,sql],                 [independent,team],  [impact,earning],   3).
job_data(devops,    [infra,backend],    [linux,networking,git,python],     [independent,fast],  [stability,earning],3).
job_data(security,  [security,infra],   [networking,linux,python],         [independent,remote],[impact,stability], 3).
job_data(games,     [games,ui],         [cpp,math,git],                    [team,independent],  [creative,impact],  3).

% job_desc(Id, English, Arabic)
job_desc(frontend,  'Build the interfaces people see and touch.',          'بتبني الواجهات اللي المستخدم بيشوفها وبيتعامل معاها.').
job_desc(backend,   'Design servers, databases and APIs behind the app.',  'بتصمم السيرفرات وقواعد البيانات والـ APIs اللي ورا التطبيق.').
job_desc(fullstack, 'Own a feature from the UI down to the database.',     'بتشتغل على الميزة كاملة من الواجهة لقاعدة البيانات.').
job_desc(mobile,    'Ship apps for Android and iOS.',                      'بتطلّع تطبيقات للأندرويد والـ iOS.').
job_desc(datasci,   'Turn data into models and decisions.',                'بتحوّل البيانات لنماذج وقرارات.').
job_desc(devops,    'Automate deployment, cloud and reliability.',         'بتأتمت النشر والسحابة واستقرار الأنظمة.').
job_desc(security,  'Find weaknesses and protect systems.',                'بتدوّر على الثغرات وبتحمي الأنظمة.').
job_desc(games,     'Create gameplay, engines and interactive worlds.',    'بتصنع اللعب والمحركات والعوالم التفاعلية.').

% search_term(Id, Keyword) -- used to build the WUZZUF / We Work Remotely links
search_term(frontend,  'Frontend Developer').
search_term(backend,   'Backend Developer').
search_term(fullstack, 'Full Stack Developer').
search_term(mobile,    'Mobile Developer').
search_term(datasci,   'Data Scientist').
search_term(devops,    'DevOps Engineer').
search_term(security,  'Security Engineer').
search_term(games,     'Game Developer').
