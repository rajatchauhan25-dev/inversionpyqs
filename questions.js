const questions = [
    {
        "question": "She spotted the novel <u style=\"color:#ffcc00\">A</u> / and shouted, \"Here the book lies <u style=\"color:#ffcc00\">B</u> / that we were searching for<u style=\"color:#ffcc00\">C</u> / all around.\"<u style=\"color:#ffcc00\">D</u>",
        "options": {
            "A": "C",
            "B": "D",
            "C": "A",
            "D": "B"
        },
        "answer": "D",
        "explanation": "'Here' (adverb of place) sentence की शुरुआत होना inversion को दिखाता है इसलिए 'lies' (verb) का use 'the book' (subject) से पहले होगा।",
        "exam": "CGL Pre 20/04/2022"
    },
    {
        "question": "Scarcely had I / started reading / the paper / then the doorbell rang.",
        "options": {
            "A": "then the doorbell rang",
            "B": "the paper",
            "C": "Scarcely had I",
            "D": "started reading"
        },
        "answer": "A",
        "explanation": "'Scarcely' के साथ 'when/before' का use होता है 'then' का नहीं।",
        "exam": "CGL Pre 20/04/2022"
    },
    {
        "question": "No sooner did we heard the announcement / than we rushed towards / the departure gate.",
        "options": {
            "A": "than we rushed towards",
            "B": "No error",
            "C": "No sooner did we heard the announcement",
            "D": "the departure gate"
        },
        "answer": "C",
        "explanation": "'Did' (helping verb) के साथ hear (V1) का use होगा।",
        "exam": "CRPF HCM 23/02/2023 SHIFT-3"
    },
    {
        "question": "No sooner did I received the call / from my brother than I left / for Meerut with my son.",
        "options": {
            "A": "No sooner did I received the call",
            "B": "from my brother than I left",
            "C": "for Meerut with my son",
            "D": "No error"
        },
        "answer": "A",
        "explanation": "'Did' (helping verb) के साथ receive (V1) का use होगा।",
        "exam": "CRPF HCM 26/02/2023 SHIFT-3"
    },
    {
        "question": "No sooner did we arrived at the railway station / than we got into / an argument with a porter.",
        "options": {
            "A": "than we got into",
            "B": "No error",
            "C": "No sooner did we arrived at the railway station",
            "D": "an argument with a porter"
        },
        "answer": "C",
        "explanation": "'Did' (helping verb) के साथ arrive (V1) का use होगा।",
        "exam": "CRPF HCM 28/02/2023 SHIFT-3"
    },
    {
        "question": "No sooner he was / brought to the hospital / than he began panting heavily.",
        "options": {
            "A": "brought to the hospital",
            "B": "No sooner he was",
            "C": "No error",
            "D": "than he began panting heavily"
        },
        "answer": "B",
        "explanation": "'No sooner' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है इसलिए 'was' (verb) का use 'he' (subject) से पहले होगा।",
        "exam": "SSC STENO.18/11/2022 (Shift-1)"
    },
    {
        "question": "Scarcely had he took the medicine when his headache was gone.",
        "options": {
            "A": "Scarcely had he",
            "B": "when his headache was gone",
            "C": "No error",
            "D": "took the medicine"
        },
        "answer": "D",
        "explanation": "'Has/have/had' (helping verb) के साथ 'taken' (V3) का use होगा।",
        "exam": "CGL Mains 08/08/2022"
    },
    {
        "question": "They had hardly completed / half of the work / than the boss called them.",
        "options": {
            "A": "half of the work",
            "B": "They had hardly completed",
            "C": "No error",
            "D": "than the boss called them"
        },
        "answer": "D",
        "explanation": "'Hardly' के साथ 'than' का नहीं 'when/before' का use होता है।",
        "exam": "SSC Stenographer 11/12/2024 Shift-I"
    },
    {
        "question": "No sooner did / the child start crying / then the mother / hugged him.",
        "options": {
            "A": "hugged him",
            "B": "No sooner did",
            "C": "then the mother",
            "D": "the child start crying"
        },
        "answer": "C",
        "explanation": "'No sooner' के साथ 'than' का use होगा, न कि 'then'।",
        "exam": "CGL Pre 11/04/2022 S3"
    },
    {
        "question": "Scarcely had the train stopped at the platform / than the passengers started pushing each other to / enter the train.",
        "options": {
            "A": "to enter the train",
            "B": "stopped at the platform",
            "C": "than the passengers",
            "D": "started pushing each other"
        },
        "answer": "C",
        "explanation": "'Scarcely' के साथ 'when/before' का use होगा।",
        "exam": "CGL Mains 28/01/2019"
    },
    {
        "question": "No sooner did Priya / get her report card / when she started jumping / with joy.",
        "options": {
            "A": "No sooner did Priya",
            "B": "with joy",
            "C": "get her report card",
            "D": "when she started jumping"
        },
        "answer": "D",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "CGL 18/8/2021 (Afternoon)"
    },
    {
        "question": "No sooner / did the chairman arrived / than the proceedings commenced.",
        "options": {
            "A": "proceedings commenced",
            "B": "did the chairman arrived",
            "C": "than the",
            "D": "No sooner"
        },
        "answer": "B",
        "explanation": "'Did' (helping verb) के साथ 'arrive' (V1) का use होगा।",
        "exam": "CPO Tier-II 26/07/2021"
    },
    {
        "question": "No sooner had Kavya started her Online class that the web connection was lost.",
        "options": {
            "A": "started her Online class",
            "B": "that the web connection",
            "C": "No sooner had Kavya",
            "D": "was lost"
        },
        "answer": "B",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'that' का नहीं।",
        "exam": "CGL Tier II-15/11/2020"
    },
    {
        "question": "No sooner did we receive your message when we heaved a sigh of relief.",
        "options": {
            "A": "did we receive",
            "B": "a sigh of relief",
            "C": "your message",
            "D": "when we heaved"
        },
        "answer": "D",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "CGL 04/3/2020"
    },
    {
        "question": "No sooner did the dark clouds gather in the sky / when the electricity was / switched off.",
        "options": {
            "A": "in the sky",
            "B": "the dark clouds gather",
            "C": "when the electricity was switched off",
            "D": "No sooner did"
        },
        "answer": "C",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "CPO 13/12/2019 (S1)"
    },
    {
        "question": "No sooner did the rabbit come out of the bush when the hunter killed it.",
        "options": {
            "A": "Killed it",
            "B": "Come out of the bush",
            "C": "when the hunter",
            "D": "No sooner did the rabbit"
        },
        "answer": "C",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "MTS 14/08/2019 Shift-II"
    },
    {
        "question": "No sooner did I reach the station when the train left.",
        "options": {
            "A": "I reach the",
            "B": "the train left",
            "C": "No sooner did",
            "D": "station when"
        },
        "answer": "D",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "MTS 21/8/2019 S1"
    },
    {
        "question": "No sooner did the comedian begin his act when the audience roared with laughter.",
        "options": {
            "A": "the comedian begin",
            "B": "No sooner did",
            "C": "when the audience",
            "D": "roared with laughter"
        },
        "answer": "C",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "CHSL 05/7/2019 S2"
    },
    {
        "question": "No sooner did he see the tiger when he ran as fast as he could.",
        "options": {
            "A": "no sooner did",
            "B": "he see the tiger",
            "C": "when he ran",
            "D": "as fast as he could"
        },
        "answer": "C",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'when' का नहीं।",
        "exam": "CGL-10/6/2019 S2"
    },
    {
        "question": "No sooner he had left the house than there was phone call for him.",
        "options": {
            "A": "No sooner",
            "B": "he had left",
            "C": "for him",
            "D": "than there was"
        },
        "answer": "B",
        "explanation": "'No sooner' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है, इसलिए 'had' (helping verb) का use 'he' (subject) से पहले होगा।",
        "exam": "CPO-13/3/2019 S3"
    },
    {
        "question": "Scarcely she had heard the news when she fainted.",
        "options": {
            "A": "she fainted",
            "B": "when",
            "C": "heard the news",
            "D": "Scarcely she had"
        },
        "answer": "D",
        "explanation": "'Scarcely' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है, इसलिए 'had' (helping verb) का use 'she' (subject) से पहले होगा।",
        "exam": "CPO-14/3/2019 S1"
    },
    {
        "question": "Hardly he had stepped out of the house when a tree fell on the roof.",
        "options": {
            "A": "out of the house",
            "B": "Hardly he had",
            "C": "when a tree",
            "D": "fell on the roof"
        },
        "answer": "B",
        "explanation": "'Hardly' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है, इसलिए 'had' (helping verb) का use 'he' (subject) से पहले होगा।",
        "exam": "CPO-14/3/2019 S3"
    },
    {
        "question": "Hard had she / thrown the basketball / when it fell / on the ground.",
        "options": {
            "A": "when it fell",
            "B": "thrown the basketball",
            "C": "on the ground",
            "D": "Hard had she"
        },
        "answer": "D",
        "explanation": "'Helping verb + sub' inversion दिए जाने पर sentence के starting में negative adverb 'hardly' का use करते है। इसलिए 'hard' की जगह 'hardly' लिखेंगे।",
        "exam": "SSC CHSL 01/07/2024 Shift-II"
    },
    {
        "question": "Hardly had the news leak out <u>that my telephone started ringing</u>.",
        "options": {
            "A": "No sooner had the news leaked out than",
            "B": "No sooner had the news leaked out that",
            "C": "No improvement",
            "D": "No sooner did the news leaked out than"
        },
        "answer": "A",
        "explanation": "'Hardly' के साथ 'when' और 'no sooner' के साथ 'than' का use होता है।",
        "exam": "SSC CHSL 10/03/2023 SHIFT-2"
    },
    {
        "question": "No sooner did this idea enter his head, than it carried conviction with it.",
        "options": {
            "A": "No sooner does this idea enter",
            "B": "No substitution",
            "C": "No sooner do his idea enter",
            "D": "No sooner has his idea enter"
        },
        "answer": "B",
        "explanation": "No substitution. 'No sooner' के साथ सामान्यतः past indefinite या past perfect tense को use करते हैं।",
        "exam": "SSC CGL Pre 08/12/2022 SHIFT-2"
    },
    {
        "question": "Shyama does not laugh, <u>nor she smiles</u>.",
        "options": {
            "A": "nor she does smile",
            "B": "she does smile",
            "C": "nor does she smile",
            "D": "nor she smile does"
        },
        "answer": "C",
        "explanation": "'Nor' के बाद inversion का use होता है जिसके कारण 'nor she smiles' की जगह 'nor does she smile' का use होगा।",
        "exam": "SSC CGL Pre 08/12/2022 SHIFT-3"
    },
    {
        "question": "<u>No sooner the villagers saw</u> the tiger, than they ran away.",
        "options": {
            "A": "As soon as the villagers saw",
            "B": "No sooner did the villagers see",
            "C": "No sooner had the villagers seen",
            "D": "No sooner did the villagers saw"
        },
        "answer": "B",
        "explanation": "'No sooner' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है, इसलिए 'saw' (V2) को हटाकर 'did' और 'see' (V1) का use होगा।",
        "exam": "Head Constable (M) DP 12/10/2022 Shift-2"
    },
    {
        "question": "No sooner had he got out of her sight <u>that she proceeded to tamper with the letter</u>.",
        "options": {
            "A": "No improvement required",
            "B": "No sooner did he got out of her sight and",
            "C": "As soon as he got out of her sight than",
            "D": "No sooner had he got out of her sight than"
        },
        "answer": "D",
        "explanation": "'No sooner' के साथ 'than' का use होगा, 'that' का नहीं।",
        "exam": "MTS 07/07/2022 S3"
    },
    {
        "question": "Hardly had he disappeared <u>that her mother clomped down the steps</u>, looking for him.",
        "options": {
            "A": "Hardly did he disappeared that her mother",
            "B": "Hardly had he disappear that her mother",
            "C": "No improvement required",
            "D": "Hardly had he disappeared when her mother"
        },
        "answer": "D",
        "explanation": "'Hardly' के साथ 'when/before' का use होगा।",
        "exam": "MTS 14/07/2022 S1"
    },
    {
        "question": "<u>She had no sooner taken</u> a few steps forward that she suddenly recoiled.",
        "options": {
            "A": "No sooner had she taken a few steps forward than",
            "B": "She did no sooner taken a few steps forward than",
            "C": "No improvement required",
            "D": "She did no sooner took a few steps forward than"
        },
        "answer": "A",
        "explanation": "'No sooner' के साथ 'than' का use होगा। Option (b) और (d) में 'did' के साथ 'taken' (V3) और 'took' (V2) है जो वैसे भी हमेशा गलत होता है।",
        "exam": "MTS 14/07/2022 S1"
    },
    {
        "question": "Hardly had we <u>get in but</u> the train started.",
        "options": {
            "A": "we got in when",
            "B": "No substitution required",
            "C": "we got in before",
            "D": "we get in than"
        },
        "answer": "A",
        "explanation": "'Hardly' के साथ 'but' की जगह 'when' का use होगा। Note:- 'When/before' दोनों एक साथ आए तो 'when' का use सही होता है।",
        "exam": "CGL Pre 19/04/2022 S3"
    },
    {
        "question": "Seldom do we find so many birds nesting during this season.",
        "options": {
            "A": "No substitution required",
            "B": "Seldom does we find",
            "C": "Seldom we do find",
            "D": "Seldom did we found"
        },
        "answer": "A",
        "explanation": "No substitution required. 'When' से पहले 'scarcely/barely/hardly' का use होता है।",
        "exam": "CHSL 12/4/2021 S3"
    },
    {
        "question": "<u>No sooner she had put</u> the baby to sleep when a loud noise woke him up.",
        "options": {
            "A": "Scarcely had she",
            "B": "No substitution",
            "C": "No sooner she did",
            "D": "As soon as she had"
        },
        "answer": "A",
        "explanation": "'Hardly/scarcely/barely' के साथ 'when' का use होता है।",
        "exam": "CPO Tier-II 26/07/2021"
    },
    {
        "question": "Hardly had we stepped out of the building <u>then we get drenched</u>.",
        "options": {
            "A": "No substitution required",
            "B": "when we got",
            "C": "than we got",
            "D": "that we are getting"
        },
        "answer": "B",
        "explanation": "'Hardly' के साथ 'when' का use होगा, 'then' का नहीं।",
        "exam": "CGL Tier II 15/11/2020"
    },
    {
        "question": "<u>No soon the chief minister step in</u> than the bomb exploded.",
        "options": {
            "A": "No soon had the Chief Minister",
            "B": "No improvement",
            "C": "No soon does the Chief Minister",
            "D": "No sooner did the Chief Minister"
        },
        "answer": "D",
        "explanation": "'Than' से पहले 'no sooner' का use होता है।",
        "exam": "CGL Tier-1- March 06, 2020 S3"
    },
    {
        "question": "Scarcely had he gone out <u>than</u> a client came to meet him.",
        "options": {
            "A": "he had gone out than",
            "B": "No improvement",
            "C": "he had go out when",
            "D": "had he gone out when"
        },
        "answer": "D",
        "explanation": "'Scarcely' के साथ 'when' का use और 'had' (helping verb) के साथ 'gone' (V3) का use होगा।",
        "exam": "CGL Tier-1-13/06/2019 S3"
    },
    {
        "question": "<u>Not only she objected</u> to his proposal but also condemned it in strong terms.",
        "options": {
            "A": "Not only did she object",
            "B": "Not only did she objected",
            "C": "Not only she had objected",
            "D": "No improvement"
        },
        "answer": "A",
        "explanation": "'Not only' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है, इसलिए 'did' (verb) का use 'she' (subject) से पहले होगा और 'object' (V1) का use होगा।",
        "exam": "CPO 13 March 2019 S1"
    },
    {
        "question": "He did not like the novel, <u>nor I did</u>.",
        "options": {
            "A": "nor did I",
            "B": "no improvement",
            "C": "nor I like it",
            "D": "nor did I likes it"
        },
        "answer": "A",
        "explanation": "'Nor' के बाद inversion का use होने के कारण 'I did' के स्थान पर 'did I' का use होगा।",
        "exam": "SSC MTS 02/08/2019 S1"
    },
    {
        "question": "<u>Hardly we had boarded</u> the train when it started to move.",
        "options": {
            "A": "we are boarded",
            "B": "had we boarded",
            "C": "will we boarded",
            "D": "is we boarded"
        },
        "answer": "B",
        "explanation": "'Hardly' से sentence की starting हुई हो तो inversion होता है इसलिए 'we had' की जगह 'had we' लिखना होगा।",
        "exam": "SSC MTS 08/10/2024 Shift-I"
    },
    {
        "question": "(No sooner did she shouted), than the thieves ran away leaving all the jewellery on the table.",
        "options": {
            "A": "No sooner had she shout",
            "B": "No sooner did she shout",
            "C": "No sooner does she shout",
            "D": "No sooner do she shouts"
        },
        "answer": "B",
        "explanation": "'No sooner' से start होने वाले inversion में 'did + sub + V1' का use होता है। केवल option (b) structure को follow कर रहा है।",
        "exam": "SSC CHSL Pre 03/08/2023"
    },
    {
        "question": "No sooner did it begin to rain <u>that</u> all the guests ran inside.",
        "options": {
            "A": "No substitution required",
            "B": "so that all the guests",
            "C": "than all the guests",
            "D": "when all the guests"
        },
        "answer": "C",
        "explanation": "'No sooner .... than' एक सही pair होता है।",
        "exam": "CPO 09/12/2019"
    },
    {
        "question": "Such was his performance that the audience gave a standing ovation.",
        "options": {
            "A": "So was",
            "B": "Much was",
            "C": "No substitution required",
            "D": "Such as"
        },
        "answer": "C",
        "explanation": "No improvement required. कभी-कभी sentence की starting में 'such' का use किया जाता है तब हम inversion का use करते हैं। Structure - Such + is/are/was/were + noun + that.",
        "exam": "CGL Pre-19/04/2023 S1"
    },
    {
        "question": "Never ________ seen a more disgusting sight.",
        "options": {
            "A": "has I",
            "B": "did I",
            "C": "have I",
            "D": "I have"
        },
        "answer": "C",
        "explanation": "'Never' (negative adverb) से sentence की शुरुआत होना inversion को दिखाता है, इसलिए 'I' (subject) और 'seen' (V3) के अनुसार 'have' (helping verb) का use subject से पहले होगा।",
        "exam": "CDS"
    },
    {
        "question": "I haven't been (a)/to New York before and (b)/ neither my sister. (c)/No error. (d)",
        "options": {
            "A": "I haven't been",
            "B": "to New York before and",
            "C": "neither my sister.",
            "D": "No error"
        },
        "answer": "C",
        "explanation": "वाक्य present perfect tense में है। 'and' के बाद वाली clause की starting neither (negative adverb) से है तो यहाँ inversion होगा। 'neither has my sister' का use होगा।",
        "exam": "CDS-I (2008)"
    },
    {
        "question": "Never I asked (a)/ my Englishman (b)/how much he earned. (c)/ No error (d)",
        "options": {
            "A": "Never I asked",
            "B": "my Englishman",
            "C": "how much he earned.",
            "D": "No error"
        },
        "answer": "A",
        "explanation": "Sentence के starting में negative adv. 'never' का use हुआ है। Sentence past indefinite में है यहाँ inversion का use होगा। 'Never did I ask' लिखना होगा।",
        "exam": "CDS-II 2014"
    },
    {
        "question": "Hardly I had left home for Bombay (a)/ when my son who is settled in Calcutta arrived (b)/without any prior information. (c)/No error (d)",
        "options": {
            "A": "Hardly I had left home for Bombay",
            "B": "when my son who is settled in Calcutta arrived",
            "C": "without any prior information.",
            "D": "No error"
        },
        "answer": "A",
        "explanation": "Sentence के starting में negative adverb 'hardly' का use हुआ है। अतः sentence में inversion का use होगा। 'Hardly had I left' का use होगा।",
        "exam": "CDS-I (2011)"
    },
    {
        "question": "No sooner did I reached there (a)/ the children left the place (b)/with their parents. (c)/No error (d)",
        "options": {
            "A": "No sooner did I reached there",
            "B": "the children left the place",
            "C": "with their parents.",
            "D": "No error"
        },
        "answer": "A",
        "explanation": "'Did' के साथ हम V1 का use करते है। इसलिए 'reached' (V2) के स्थान पर reach (V1) का use होगा।",
        "exam": "CDS-II (2018)"
    }
];