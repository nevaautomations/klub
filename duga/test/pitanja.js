// 16 pitanja po jeziku: po 4 za A1, A2, B1 i B2. Zapis: rečenica|odgovori|redni broj točnog (od 0)
const TEST={
de:['Njemački',`Ich ___ aus Kroatien.|komme|kommst|kommt|0
Wie ___ Sie?|heißt|heißen|heiße|1
Das ist ___ Kollegin, Frau Novak.|mein|meinen|meine|2
Wir treffen uns ___ Montag.|am|im|um|0
Gestern ___ ich lange gearbeitet.|bin|habe|werde|1
Ich bin letzte Woche nach Wien ___.|gefahren|gefahrt|fahren|0
Kannst du mir bitte ___ Bericht schicken?|der|dem|den|2
Das Meeting ist wichtiger ___ die Pause.|wie|als|dann|1
Ich weiß nicht, ob er morgen ___.|kommt|kommen|gekommen|0
Wenn ich mehr Zeit ___, würde ich einen Kurs machen.|habe|habt|hätte|2
Das ist die Firma, ___ ich seit fünf Jahren arbeite.|bei der|die|der|0
Der Vertrag muss bis Freitag ___ werden.|unterschreiben|unterschrieben|unterschrieb|1
___ des schlechten Wetters fand das Treffen statt.|Obwohl|Weil|Trotz|2
Er tat so, als ___ er nichts davon gewusst.|hätte|wäre|hat|0
Die Ergebnisse, ___ wir gestern gesprochen haben, sind sehr gut.|die|über die|denen|1
Es ist nicht auszuschließen, ___ sich der Termin verschiebt.|ob|damit|dass|2`],
en:['Engleski',`My sister ___ in Vienna.|live|lives|living|1
___ you like coffee?|Do|Are|Does|0
There ___ two chairs in the room.|is|be|are|2
We don't work ___ Sunday.|on|in|at|0
I ___ my keys yesterday.|lose|lost|have lost|1
This hotel is ___ than the other one.|more cheap|cheapest|cheaper|2
How ___ money do you need?|much|many|lot|0
Look! It ___ outside.|snows|is snowing|snow|1
I have worked here ___ 2019.|for|from|since|2
If it rains, we ___ at home.|will stay|would stay|stayed|0
The report ___ written last week.|has|was|is|1
She asked me where ___.|did I live|do I live|I lived|2
I wish I ___ more time last year.|had had|have had|would have|0
By the time we arrived, the meeting ___.|already starts|has already started|had already started|2
He denied ___ the email.|to send|sending|send|1
___ the delay, the project was a success.|Although|However|Despite|2`],
it:['Talijanski',`Io ___ di Zagabria.|sono|è|sei|0
Marco ___ trent'anni.|è|ha|fa|1
___ studenti sono in classe.|I|Il|Gli|2
Noi ___ italiano.|parliamo|parlate|parlano|0
Ieri ___ andata al mare con Anna.|ho|sono|sto|1
Questo libro è più interessante ___ quello.|che|come|di|2
Hai visto Luca? Sì, ___ ho visto stamattina.|l'|gli|ne|0
Vado ___ dentista alle cinque.|al|dal|nel|1
Da bambino ___ sempre in montagna.|andrò|vado|andavo|2
Se avessi tempo, ___ un corso.|farei|farò|faccio|0
È la città in ___ sono nato.|che|cui|quale|1
Penso che Maria ___ ragione.|ha|avere|abbia|2
Se mi avessi chiamato, ti ___.|avrei aiutato|avessi aiutato|ho aiutato|0
Vorrei che tu ___ con noi domani.|vieni|venissi|verrai|1
Benché ___ tardi, continuarono a lavorare.|era|è|fosse|2
Il contratto va ___ entro venerdì.|firmato|firmare|firmando|0`],
fr:['Francuski',`Je ___ croate.|suis|es|est|0
Nous ___ deux enfants.|avez|avons|ont|1
C'est ___ amie Marie.|ma|mes|mon|2
Elle habite ___ Paris.|à|en|au|0
Hier, nous ___ au cinéma.|avons allé|sommes allés|allons|1
Paul est plus grand ___ moi.|de|comme|que|2
Je voudrais ___ pain, s'il vous plaît.|du|de la|des|0
Tu connais Anne ? Oui, je ___ connais bien.|lui|la|elle|1
Quand j'étais petit, je ___ au football tous les jours.|jouerai|joue|jouais|2
Si j'avais le temps, je ___ plus souvent.|voyagerais|voyagerai|voyage|0
C'est le livre ___ je t'ai parlé.|que|dont|qui|1
Il faut que tu ___ à l'heure.|es|seras|sois|2
Bien qu'il ___ malade, il est venu travailler.|soit|est|sera|0
Si vous m'aviez prévenu, je ___ plus tôt.|viendrai|serais venu|suis venu|1
Les lettres que j'ai ___ sont sur la table.|écrit|écrits|écrites|2
Elle est partie sans que personne ne ___ remarque.|le|lui|y|0`],
es:['Španjolski',`Yo ___ de Croacia.|soy|estoy|es|0
¿Cómo te ___?|llama|llamas|llamo|1
El banco ___ en la plaza.|es|hay|está|2
A mí me ___ los gatos.|gustan|gusta|gusto|0
Ayer ___ al cine con Ana.|voy|fui|iré|1
Mi casa es más pequeña ___ la tuya.|de|como|que|2
¿Has ___ ya el informe?|escrito|escribido|escribiendo|0
Este regalo es ___ ti, feliz cumpleaños.|con|para|de|1
Cuando era niño, ___ al fútbol todos los días.|jugaré|juego|jugaba|2
Espero que ___ un buen viaje.|tengas|tienes|tendrás|0
Llevo dos años ___ aquí.|trabajar|trabajando|trabajado|1
Si tuviera dinero, ___ una casa.|compraré|compro|compraría|2
Si lo ___ sabido, no habría venido.|hubiera|habría|he|0
No creo que Juan ___ llegado todavía.|ha|haya|habrá|1
El jefe nos pidió que ___ antes.|llegamos|llegaremos|llegáramos|2
Aunque ___ mañana, saldremos de excursión.|llueva|lloviendo|llover|0`],
hr:['Hrvatski za strance',`Ja ___ iz Njemačke.|sam|si|je|0
Kako se ___? Zovem se Tom.|zove|zoveš|zovu|1
Ovo je ___ sestra.|moj|moje|moja|2
Mi ___ hrvatski.|učimo|učite|uče|0
Jučer sam ___ u kino.|idem|išao|ići|1
Živim u ___.|Zagreb|Zagreba|Zagrebu|2
Moj brat je ___ od mene.|stariji|star|najstariji|0
Idem na posao ___.|autobus|autobusom|autobusu|1
Da imam vremena, ___ tečaj.|upisao sam|upisat ću|upisao bih|2
To je žena ___ sam jučer upoznao.|koju|koja|kojoj|0
Cijelo jutro sam ___ izvještaj, ali nisam završio.|napisao|pisao|pisati|1
Bojim se ___.|pse|psima|pasa|2
Da si me nazvao, ___ ti.|pomogao bih|pomoći ću|pomažem|0
S obzirom ___ to da kasnimo, uzet ćemo taksi.|o|na|za|1
Ugovor treba potpisati ___ petka.|u|za|do|2
___ smo bili umorni, nastavili smo raditi.|Iako|Zato|Jer|0`],
sl:['Slovenski',`Jaz ___ iz Zagreba.|sem|si|je|0
Kako ti je ___?|imena|ime|imenu|1
To je ___ hiša.|moj|moje|moja|2
Mi ___ slovensko.|govorimo|govorite|govorijo|0
Včeraj sem ___ v kino.|grem|šel|iti|1
Živim v ___.|Ljubljana|Ljubljano|Ljubljani|2
Ana je ___ od mene.|starejša|stara|najstarejša|0
Midva ___ v službo z vlakom.|gremo|greva|gresta|1
Če bi imel čas, ___ na tečaj.|grem|šel sem|bi šel|2
To je knjiga, ___ sem jo prebral včeraj.|ki|kateri|kdo|0
Nimam ___.|čas|časa|času|1
Jutri ___ doma.|sem bil|bi|bom|2
Če bi me poklical, ___ ti pomagal.|bi|bom|sem|0
Pogodbo je treba podpisati ___ petka.|v|do|za|1
___ je deževalo, smo šli na izlet.|Ker|Da|Čeprav|2
Prosil me je, ___ mu pošljem poročilo.|naj|čeprav|ker|0`],
da:['Danski',`Jeg ___ fra Kroatien.|kommer|komme|kommet|0
Hvad ___ du?|hedde|hedder|heddet|1
Vi bor i ___ hus.|en|den|et|2
Hun ___ to børn.|har|er|have|0
I går ___ jeg i biografen.|er|var|være|1
Min bror er ældre ___ mig.|som|til|end|2
Jeg har ___ en mail til dig.|skrevet|skrev|skrive|0
Kan du ___ mig?|hjælper|hjælpe|hjalp|1
Hvis jeg ___ tid, ville jeg tage på kursus.|har|haft|havde|2
I dag ___ hjemme.|arbejder jeg|jeg arbejder|arbejde jeg|0
Han sagde, at han ___ syg.|være|var|været|1
Det er manden, ___ bor ved siden af.|hvem|hvad|som|2
Rapporten skal ___ inden fredag.|skrives|skriver|skrev|0
Selvom det regnede, ___ vi en tur.|går|gik|gået|1
Hvis du havde ringet, ___ jeg hjulpet dig.|har|er|havde|2
Jeg glæder mig ___ at se dig.|til|på|om|0`],
sv:['Švedski',`Jag ___ från Kroatien.|kommer|komma|kommit|0
Vad ___ du?|heta|heter|hetat|1
Vi bor i ___ hus.|en|den|ett|2
Hon ___ två barn.|har|är|ha|0
I går ___ jag på bio.|är|var|vara|1
Min bror är äldre ___ jag.|som|till|än|2
Jag har ___ ett mejl till dig.|skrivit|skrev|skriva|0
Kan du ___ mig?|hjälper|hjälpa|hjälpte|1
Om jag ___ tid skulle jag gå en kurs.|har|haft|hade|2
I dag ___ hemma.|arbetar jag|jag arbetar|arbeta jag|0
Han sa att han ___ sjuk.|vara|var|varit|1
Det är mannen ___ bor bredvid.|vem|vad|som|2
Rapporten måste ___ före fredag.|skrivas|skriver|skrev|0
Trots att det regnade ___ vi en promenad.|tar|tog|tagit|1
Om du hade ringt ___ jag ha hjälpt dig.|ska|har|skulle|2
Jag ser fram ___ att träffa dig.|emot|på|till|0`],
no:['Norveški',`Jeg ___ fra Kroatia.|kommer|komme|kommet|0
Hva ___ du?|hete|heter|hett|1
Vi bor i ___ hus.|en|den|et|2
Hun ___ to barn.|har|er|ha|0
I går ___ jeg på kino.|er|var|være|1
Broren min er eldre ___ meg.|som|til|enn|2
Jeg har ___ en e-post til deg.|skrevet|skrev|skrive|0
Kan du ___ meg?|hjelper|hjelpe|hjalp|1
Hvis jeg ___ tid, ville jeg ta et kurs.|har|hatt|hadde|2
I dag ___ hjemme.|jobber jeg|jeg jobber|jobbe jeg|0
Han sa at han ___ syk.|være|var|vært|1
Det er mannen ___ bor ved siden av.|hvem|hva|som|2
Rapporten må ___ før fredag.|skrives|skriver|skrev|0
Selv om det regnet, ___ vi en tur.|går|gikk|gått|1
Hvis du hadde ringt, ___ jeg ha hjulpet deg.|skal|har|ville|2
Jeg gleder meg ___ å se deg.|til|på|om|0`],
ru:['Ruski',`Меня ___ Анна.|зовут|зовёт|звать|0
Он ___ в Загребе.|живу|живёт|живут|1
Это ___ книга.|мой|моё|моя|2
Мы ___ по-русски.|говорим|говорите|говорят|0
Вчера она ___ в кино.|ходит|ходила|ходил|1
У меня нет ___.|время|времю|времени|2
Мой брат ___ меня.|старше|старый|старший|0
Я еду на работу ___.|автобус|на автобусе|в автобуса|1
Каждое утро я ___ кофе.|выпил|выпить|пью|2
Если бы у меня было время, я ___ на курсы.|пошёл бы|пойду|иду|0
Это друг, ___ я тебе рассказывал.|который|о котором|которого|1
Завтра я ___ тебе письмо.|написал|писал|напишу|2
Договор должен быть ___ до пятницы.|подписан|подписать|подписывая|0
Он попросил, ___ я позвонил завтра.|что|чтобы|если|1
___ дождь, мы пошли гулять.|Благодаря|Из-за|Несмотря на|2
Прочитав письмо, ___.|он сразу ответил|ему ответили|пришёл ответ|0`]};