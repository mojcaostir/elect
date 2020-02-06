CREATE SCHEMA volitve20;

CREATE TABLE volitve20.stranka (
    stranka_id integer not null,
    ime text not null,
    kratica text not null,
    opis text,
    constraint stranka_pkey
        primary key (stranka_id),
    constraint stranka_stranka_id_key
        unique (stranka_id)
);

CREATE TABLE volitve20.zdravstvo (
    stranka_id integer not null,
    vsebina text,
    ocena integer,
    constraint zdravstvo_pkey
        primary key (stranka_id),
    constraint stranka_id_fkey
        foreign key (stranka_id) references volitve20.stranka,
    constraint zdravstvo_key
        unique (stranka_id)
);

CREATE TABLE volitve20.okolje (
    stranka_id integer not null,
    vsebina text,
    ocena integer,
    constraint okolje_pkey
        primary key (stranka_id),
    constraint stranka_id_fkey
        foreign key (stranka_id) references volitve20.stranka,
    constraint okolje_key
        unique (stranka_id)
);

CREATE TABLE volitve20.zunanja_politika (
    stranka_id integer not null,
    vsebina text,
    ocena integer,
    constraint zunanja_politika_pkey
        primary key (stranka_id),
    constraint stranka_id_fkey
        foreign key (stranka_id) references volitve20.stranka,
    constraint zunanja_politika_key
        unique (stranka_id)
);

INSERT INTO volitve20.stranka (stranka_id, ime, kratica, opis) VALUES (1, 'Levica', 'Levica', 'Stranka Levica je politična stranka,
ki deluje v Republiki Sloveniji, vključuje pa se tudi v mednarodne ustanove in zveze
političnih strank s sorodnimi programskimi izhodišči in cilji. Cilj stranke je družbena
preobrazba v demokratični in ekološki socializem. Doseganje ciljev je opredeljeno v
programu stranke.');

INSERT INTO volitve20.stranka (stranka_id, ime, kratica, opis) VALUES (2, 'Lista Marjana Šarca','LMŠ',
'Lista Marjana Šarca (LMŠ) je bila ustanovljena maja 2014 na pobudo Marjana Šarca.
Razlog za ustanovitev so bile prihajajoče lokalne volitve, na katerih se je Marjan Šarec
drugič potegoval za županski mandat, tokrat s svojo listo svetnikov. Ob ustanovitvi so
se na listi zbrali predvsem  občani in občanke Občine Kamnik, ki do tedaj niso bili
politično dejavni, nekaj pa je bilo tudi lokalnih politikov, med njimi trije občinski svetniki.');

INSERT INTO volitve20.stranka (stranka_id, ime, kratica, opis) VALUES (3, 'Stranka modernega centra', 'SMC',
'Stranka modernega centra je mlada in hitro rastoča organizacija, ki se v
slovenskem političnem prostoru uveljavlja skozi svoje članice in člane, svetnike in
svetnice v občinskih in mestnih svetih, podžupanje in podžupane (v prihodnosti tudi
županje in župane), poslanke in poslance, ministrice in ministre ter druge sodelavke in
sodelavce ter prostovoljke in prostovoljce na vseh ravneh delovanja. Članice in člani
stranke imajo pravico pa tudi dolžnost, da se dodatno izobražujejo in usposabljajo ter
s tem pridobivajo znanja in veščine, ki prispevajo k boljšemu delovanju stranke in k
učinkovitejšemu in uspešnejšemu opravljanju funkcij ter zadolžitev v sklopu stranke,
države in družbe.');

INSERT INTO volitve20.stranka (stranka_id, ime, kratica, opis) VALUES (4, 'Socialni demokrati', 'SD',
'Socialna demokracija ima več kot 150-letno tradicijo. Nastala je kot
politično gibanje delavstva za socialne in politične pravice. Njene ključne vrednote so
solidarnost, pravičnost in enakopravnost vseh ljudi. Zato je bila vodilna zaveznica
žensk v boju za njihovo politično in socialno enakopravnost ter ključna politična sila
za promocijo univerzalnih človekovih pravic. V svoji zgodovini je dosegla velikanski
napredek v družbenem ustroju Evrope in uveljavila evropsko socialno državo. V samem
bistvu je zavezana miru in sodelovanju v mednarodni skupnosti. Zgodovina socialne
demokracije je zato tudi zgodovina socialnega, gospodarskega in političnega napredka,
pravic zaposlenih, žensk, manjšin in mednarodne solidarnosti.');

INSERT INTO volitve20.stranka (stranka_id, ime, kratica, opis) VALUES (5, 'Socialno demokratska stranka', 'SDS',
'Čas v letih od 1988 do 1992, ko so nastajali temelji demokratične in
samostojne Slovenije, je ljudska govorica krstila za slovensko pomlad. SDS si danes
kot naslednica tega gibanja prizadeva, da bi upravljanje države potekalo v skladu z
vrednotami tega obdobja, ki je Slovence združilo v skupnih naporih za boljši jutri.');

INSERT INTO volitve20.stranka (stranka_id, ime, kratica, opis) VALUES (6, 'Nova Slovenija', 'NSi',
'Nova Slovenija – krščanski demokrati je demokratična politična stranka,
ki želi povezovati vse državljanke in državljane Republike Slovenije, ki sprejemajo
demokracijo, krščanske vrednote, slovensko kulturo ter evropsko povezovanje in
sodelovanje. V stranki verjamejo v ljudi, ki so dinamični, podjetni, nadarjeni,
ustvarjalni in notranje motivirani. Ljudi, ki imajo bistre ideje in sledijo svojim
sanjam. Verjamejo v ljudi, ki preizkušajo nove zamisli, tvegajo in se ne bojijo
neuspeha. Ljudi, ki se poberejo in hodijo dalje, dokler ne prispejo na cilj. Ljudi,
ki se učijo, rastejo in ustvarjajo. Nova Slovenija – krščanski demokrati verjamejo
v poštene, iskrene, strpne in strokovne ljudi, ki so pripravljeni brez zavidanja in
borbe za prestiž medsebojno sodelovati pri uresničevanju programa krščanske
demokracije na Slovenskem.');


INSERT INTO volitve20.zdravstvo (stranka_id, vsebina, ocena) VALUES (1,
'Dopolnilno zdravstveno zavarovanje bomo nadomestili s solidarnostno dajatvijo.', 4);
INSERT INTO volitve20.zdravstvo (stranka_id, vsebina, ocena) VALUES (2,
'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."', 5);
INSERT INTO volitve20.zdravstvo (stranka_id, vsebina, ocena) VALUES (3,
'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 2);
INSERT INTO volitve20.zdravstvo (stranka_id, vsebina, ocena) VALUES (4,
'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.', 4);
INSERT INTO volitve20.zdravstvo (stranka_id, vsebina, ocena) VALUES (5,
'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ', 3);
INSERT INTO volitve20.zdravstvo (stranka_id, vsebina, ocena) VALUES (6,
'', 0);

INSERT INTO volitve20.okolje (stranka_id, vsebina, ocena) VALUES (1,
'Dopolnilno zdravstveno zavarovanje bomo nadomestili s solidarnostno dajatvijo.', 4);
INSERT INTO volitve20.okolje (stranka_id, vsebina, ocena) VALUES (2,
'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."', 5);
INSERT INTO volitve20.okolje (stranka_id, vsebina, ocena) VALUES (3,
'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 2);
INSERT INTO volitve20.okolje (stranka_id, vsebina, ocena) VALUES (4,
'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.', 4);
INSERT INTO volitve20.okolje (stranka_id, vsebina, ocena) VALUES (5,
'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ', 3);
INSERT INTO volitve20.okolje (stranka_id, vsebina, ocena) VALUES (6,
'', 0);

INSERT INTO volitve20.zunanja_politika (stranka_id, vsebina, ocena) VALUES (1,
'Dopolnilno zdravstveno zavarovanje bomo nadomestili s solidarnostno dajatvijo.', 4);
INSERT INTO volitve20.zunanja_politika (stranka_id, vsebina, ocena) VALUES (2,
'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', 5);
INSERT INTO volitve20.zunanja_politika (stranka_id, vsebina, ocena) VALUES (3,
'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 2);
INSERT INTO volitve20.zunanja_politika (stranka_id, vsebina, ocena) VALUES (4,
'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.', 4);
INSERT INTO volitve20.zunanja_politika (stranka_id, vsebina, ocena) VALUES (5,
'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.', 3);
INSERT INTO volitve20.zunanja_politika (stranka_id, vsebina, ocena) VALUES (6,
'', 0);



