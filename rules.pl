:- encoding(utf8).
:- use_module(library(lists)).
:- use_module(library(pairs)).
:- use_module(library(uri)).
% rules.pl -- scoring + ranking. Profile = profile(Interests, Skills, Level, Env, Priorities)

top_careers(Profile, N, Top) :-
    findall(S-D, (job(J,_,_), score(J, Profile, S, D)), Pairs),
    sort(1, @>=, Pairs, Desc),
    (   length(Desc, L), L =< N -> Sel = Desc
    ;   length(Sel, N), append(Sel, _, Desc) ),
    pairs_values(Sel, Top).

score(J, profile(Is,Ss,Lvl,Env,Ps), Score, Dict) :-
    job(J,En,Ar), job_data(J, JI, JS, JE, JP, Min), job_desc(J, DE, DA),
    intersection(Is, JI, IH), intersection(Ss, JS, SH),
    subtract(JS, Ss, Miss), intersection(Ps, JP, PH),
    length(IH,NI), length(Is,TI), ratio(NI,TI,IR),
    length(SH,NS), length(JS,TS), ratio(NS,TS,SR),
    length(PH,NP), length(Ps,TP), ratio(NP,TP,PR),
    ( memberchk(Env, JE) -> ER = 1 ; ER = 0 ),
    ( Lvl >= Min -> LR = 1 ; LR is max(0, 1 - (Min-Lvl)*0.35) ),
    Raw is 0.35*IR + 0.30*SR + 0.10*ER + 0.15*PR + 0.10*LR,
    Score is round(min(99, Raw*100)),
    findall(R, ( member(R-C, [strong_interest-(NI >= 2), skill_ready-(SR >= 0.6),
                              level_ok-(LR =:= 1), env_fit-(ER =:= 1), priority_fit-(NP > 0)]),
                 call(C) ), Rules),
    job_links(J, W, WWR),
    Dict = _{id:J, title_en:En, title_ar:Ar, desc_en:DE, desc_ar:DA, score:Score,
             matched_skills:SH, missing_skills:Miss, rules:Rules,
             links:_{wuzzuf:W, wwr:WWR}}.

ratio(_, 0, 0) :- !.
ratio(N, T, R) :- R is N / T.

job_links(J, Wuzzuf, Wwr) :-
    search_term(J, T), uri_encoded(query_value, T, Q),
    format(atom(Wuzzuf), 'https://wuzzuf.net/search/jobs/?q=~w', [Q]),
    format(atom(Wwr),    'https://weworkremotely.com/remote-jobs/search?term=~w', [Q]).
