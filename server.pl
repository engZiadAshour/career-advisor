:- encoding(utf8).
:- use_module(library(http/thread_httpd)).
:- use_module(library(http/http_dispatch)).
:- use_module(library(http/http_json)).
:- use_module(library(http/http_files)).
:- use_module(library(yall)).
:- ensure_loaded(knowledge_base).
:- ensure_loaded(rules).

% "static" = the ./static folder next to this file
:- prolog_load_context(directory, D), directory_file_path(D, static, S),
   asserta(user:file_search_path(static, S)).

:- http_handler(root(.),             index,     []).
:- http_handler(root('static/style.css'), http_reply_file(static('style.css'), []), []).
:- http_handler(root('static/app.js'),    http_reply_file(static('app.js'), []),    []).
:- http_handler(root(api/recommend), recommend, [method(post)]).

index(Request) :- http_reply_file(static('index.html'), [], Request).

recommend(Request) :-
    http_read_json_dict(Request, In),
    profile_from_dict(In, Profile),
    top_careers(Profile, 3, Top),
    reply_json_dict(_{careers: Top}).

profile_from_dict(D, profile(Is, Ss, Lvl, Env, Ps)) :-
    atoms(D.get(interests, []), Is),
    atoms(D.get(skills, []), Ss),
    atoms(D.get(priorities, []), Ps),
    Lvl = D.get(level, 2),
    atom_string(Env, D.get(env, "")).

atoms(Strings, Atoms) :- maplist([S,A]>>atom_string(A,S), Strings, Atoms).

server :-
    http_server(http_dispatch, [port(8080)]),
    format("Career Advisor running at http://localhost:8080~n").

:- initialization(server).
