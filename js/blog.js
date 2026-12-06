/* blog.js - Blog rendering for Baca
 *
 * Renders blog posts from a static data array (no backend needed).
 * Categories: hadith, sabab-nuzul, fasting, features, reflection, dua, stories
 *
 * v25 features:
 *   - Full body content for every post (read more)
 *   - Read-more modal with full article
 *   - Pagination (8 posts per page) with category filter
 *
 * The blog is WEB ONLY. Hidden in the installed mobile app (standalone mode).
 */

(function () {
    'use strict';

    var POSTS = [
        // === HADITH (12) ===
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Best of People',
            excerpt: 'The Prophet (PBUH) said: "The best of you are those who learn the Quran and teach it." A simple reminder that every verse you read and share with others is a seed of ongoing charity that keeps growing even after you are gone.',
            date: '2026-08-20',
            icon: 'fa-book-open',
            body: [
                'In a single, brief sentence, the Prophet Muhammad (peace and blessings be upon him) captured the entire purpose of an Islamic life: to learn the truth, live by it, and pass it on. He said, "The best of you are those who learn the Quran and teach it." (Sahih al-Bukhari). This hadith is not only a recommendation; it is a complete philosophy of education and da\'wah wrapped in a few words.',
                'Notice the order. Learning comes before teaching. The Prophet did not say "those who teach the Quran" alone, because teaching without learning is dangerous. A teacher who has not first sat as a student, who has not struggled with the meanings, who has not wept in the night over a single verse, will pass on only the shell of the message. But the one who learns first carries the weight of the Book, and when they finally speak, their words have gravity.',
                'Look also at the reward. The Prophet (PBUH) described a beautiful form of sadaqah jariyah: ongoing charity. When you teach someone a single verse, and they teach it to their children, and their children teach it to theirs, the chain stretches all the way to the Day of Judgement. Every letter recited by every person in that chain is written in your book. You may have forgotten the moment you taught it, but Allah does not forget.',
                'Many Muslims freeze when they hear this hadith. They think, "I am not qualified to teach." But the Arabic word used here is not "teach as a scholar." It is a general teaching. If you read a verse, understand it, and mention it to your sister, your friend, your child, you have taught it. You do not need a certificate. You need sincerity. Even a non-Arab who teaches the recitation of al-Fatihah to a new Muslim has fulfilled this hadith.',
                'Practical steps: pick one short surah you love. Memorise its translation. Find one person this week who does not know it. Share it. Do not wait to be perfect. The Prophet (PBUH) said, "Convey from me, even if it is one verse." The path of "the best of people" begins with one verse and one person. Start today.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'A Lamp in the House',
            excerpt: 'The Prophet (PBUH) said: "The one who is proficient in the recitation of the Quran will be with the honourable scribes, and the one who recites it with difficulty will have a double reward." Never feel discouraged if reading is hard. Your effort itself is rewarded.',
            date: '2026-08-20',
            icon: 'fa-lightbulb',
            body: [
                'The Prophet (PBUH) said: "The one who is proficient in the recitation of the Quran will be with the honourable, righteous scribes (the angels), and the one who recites it with difficulty, stammering through it, will have a double reward." (Sahih al-Bukhari and Muslim). This hadith is one of the most encouraging statements in the entire religion, and it deserves to be written on the wall of every Quran classroom in the world.',
                'The first category is the proficient reciter. They have mastered tajweed, they recite smoothly, they know where to pause and where to continue. Their reward is the company of the noble angels, the scribes who record deeds. Imagine standing beside the very angels who have written your good deeds all your life. That is the rank of the one who has beautified their recitation.',
                'But the second category is where the real mercy shines. The one who recites with difficulty, who stumbles over Arabic letters, whose tongue is not used to the sounds, who feels embarrassed in front of others, gets a DOUBLE reward. Double. Why? Because their effort is greater. They are spending the same time as the proficient reciter, but producing less result, and yet they continue. Allah sees the struggle, not just the output.',
                'This is a profound answer to a common silent question. Many converts, many non-Arab Muslims, many older people learning late in life, quietly give up on Quran reading because they feel they will never sound "good." They feel their recitation is embarrassing. This hadith pulls the rug out from under that whisper. The shame is not in stumbling; the shame is in stopping.',
                'If you are a teacher, never let a struggling student feel small. If you are a student, never apologise for your stumbles. Every letter you fight to pronounce is counted. Every repetition of the same word you cannot get right is recorded. The Path is not about perfection. The Path is about continuing.',
                'Action for today: open the Quran to a page you find difficult. Recite it slowly, even if you have to stop every word. You are getting a double reward per letter, while the fluent reciter is getting a single reward per letter. Your slowness, in the eyes of Allah, is not a deficiency. It is a multiplier.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Quran Intercedes',
            excerpt: 'The Prophet (PBUH) said: "Read the Quran, for it will come as an intercessor for its companions on the Day of Resurrection." Imagine the Book you spent time with in this life speaking on your behalf in the next.',
            date: '2026-08-21',
            icon: 'fa-hands-praying',
            body: [
                'On the Day of Resurrection, when every soul will be desperate for any advocate, the Quran will rise and speak. The Prophet (PBUH) said: "Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions." (Sahih Muslim). It will not be a silent book in the next life. It will speak, and its words will carry weight in the court of Allah.',
                'Imagine the scene. You are standing among billions. The sun is drawn close. People are drowning in their own sweat. There is no shade except the shade of Allah\'s throne, and even the prophets are saying "nafsi, nafsi" - myself, myself. In that moment, when no friend can help, no relative can vouch, no lawyer can defend, the Quran you read in this life will step forward and say, "O Lord, this servant spent time with me. They read me at night. They wept over me. They tried to live by me. Let me intercede for them."',
                'The Quran intercedes in two ways. First, by testifying to the good it produced in you. Reading the Quran changes the heart. It makes one softer, more honest, more generous, more patient. The Quran will point to these changes and say, "This is the fruit of my presence in their life." Second, by directly requesting Allah\'s mercy, which Allah grants because He loves His own words and He loves those who love His words.',
                'But notice the hadith carefully. The Quran is an intercessor for its "companions." The Arabic word used is "ashab" - companions. Companionship is not a casual relationship. A companion is someone you spend time with, sit with, walk with, talk to. To make the Quran your companion means you do not just open it on Fridays and at funerals. You sit with it daily. You carry it in your bag. You read it on the train. You sleep with it near your pillow. Companionship is consistent presence.',
                'Think about the relationships in your life that you call companionships. Your spouse, your best friend, your siblings. How often do you see them? Daily? Weekly? Now ask yourself how often you sit with the Quran. The answer to that question is the answer to whether the Quran will be your companion on the Day of Judgement.',
                'Begin a habit today. Even if it is one page. Even if it is one ayah. But every single day. Because the Quran will only intercede for those who are its true companions, and true companionship is built in small, daily, unglamorous moments of showing up.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'Whoever Reads a Letter',
            excerpt: 'The Prophet (PBUH) said: "Whoever reads a letter from the Book of Allah will receive a good deed, and each good deed is multiplied by ten." Think about that the next time you read just one page. The numbers add up fast.',
            date: '2026-08-21',
            icon: 'fa-star',
            body: [
                'The Prophet (PBUH) said: "Whoever reads a letter from the Book of Allah will have a good deed, and each good deed is multiplied by ten. I do not say that Alif-Lam-Mim is one letter, but Alif is a letter, Lam is a letter, and Mim is a letter." (Tirmidhi). Read this hadith slowly. It is a math problem hidden in a sentence.',
                'A single page of the Arabic Quran has roughly 200 letters. According to this hadith, that is 2,000 good deeds per page. A typical juz (one-thirtieth of the Quran) has about 10 pages. That is 20,000 good deeds per juz. The entire Quran is 30 juz, which means a complete reading earns you approximately 600,000 good deeds. And the Ramadan multiplier - every good deed multiplied by 70 or more in that month - pushes these numbers into the millions.',
                'But the Prophet (PBUH) was not just giving us arithmetic. He was teaching us how to think about small things. He specifically said, "I do not say Alif-Lam-Mim is one letter." He wanted us to count each letter separately. Why? Because the human mind dismisses small things. We think, "It is just one letter, just one word, just one page." The Prophet (PBUH) interrupts that whisper. Each letter matters. Each letter is recorded. Nothing is wasted.',
                'This hadith also reshapes our relationship with the Quran as beginners. If you are someone who finds it difficult to recite, who can only read a few lines before you are tired, take heart. The hadith does not say "whoever recites fluently." It says "whoever reads a letter." Even the slow, halting reader, who takes five minutes to get through one short surah, is racking up rewards letter by letter, at the same rate as the fluent reciter.',
                'Notice also that the hadith mentions a multiplied reward. Allah, out of His generosity, does not count one good deed as one. He counts it as ten, and sometimes more. In Ramadan, He multiplies further. On Fridays, He multiplies further. The whole system is rigged in your favour, if only you would show up.',
                'So the next time you think, "I do not have time to read Quran today," remember the math. A single page is two thousand deeds. A single surah, like al-Ikhlas (which takes less than a minute), is several hundred deeds. The question is not whether you have time. The question is whether you are willing to collect what is being handed out for free.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Heart Rusts',
            excerpt: 'The Prophet (PBUH) said: "These hearts rust just as iron rusts, and water polishes them." He was asked what the water was, and he replied: "The Quran and the remembrance of death." Let the Quran be the polish your heart needs today.',
            date: '2026-08-22',
            icon: 'fa-heart',
            body: [
                'The Prophet (PBUH) said: "Indeed, these hearts rust just as iron rusts, and indeed their polish is the remembrance of Allah and the recitation of the Quran." (Reported by Ibn Abi Dunya and others, with some weakness but the meaning is supported by other authentic narrations). He was asked, "O Messenger of Allah, what is the polish?" He said, "The Quran and the remembrance of death."',
                'Hold that image in your mind. A heart. Made of iron. Exposed to air, to moisture, to time. Slowly, invisibly, a layer of rust forms. It does not happen all at once. It happens in tiny daily deposits. A lie here. A backbite there. A missed prayer. A harsh word to a parent. A jealous thought. Each one adds a thin film. After a year, the iron is dull. After ten years, it is unrecognisable. The heart feels heavy. Worship feels empty. Quran feels dry. You wonder why your iman is low.',
                'Now imagine the polish. Water running over the rusted iron. Patient, persistent, gentle. The Quran is that water. Each ayah you read scrapes away a layer of rust. Each tear you shed in prayer dissolves a film. Each moment of dhikr rubs the surface clean. This is why a single ayah, read with presence, can shift the entire state of your heart in a moment. It is not the information that changes you. It is the contact.',
                'The Prophet (PBUH) paired the Quran with the remembrance of death. Why? Because the Quran polishes the heart, but the remembrance of death keeps it polished. Without death-awareness, the rust returns the moment you close the Book. With death-awareness, every decision is weighed. Every word is measured. Every prayer is treated as if it might be the last. The two together form a complete maintenance routine for the soul.',
                'A practical question: when did you last feel your heart was polished? You know the feeling. It is the moment after a sincere salah, when the world seems quieter. It is the moment a verse hits you in a way it never has before. It is the moment you give charity in secret and feel a quiet joy. That feeling is the polish. If it has been a long time, the rust has been building. That is not a judgement. It is a diagnosis. And the cure is the same as it has always been.',
                'Today, take one ayah. Sit with it for five minutes. Not reading forward. Not finishing a page. Just one ayah. Let the water run on that one spot of rust. You will feel it. And that feeling is the proof that the polish still works.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'No People Gather',
            excerpt: 'The Prophet (PBUH) said: "No people gather in a house of the houses of Allah, reciting the Book of Allah and studying it together, except tranquility descends upon them, mercy covers them, and the angels surround them." Gather to read, even if it is online.',
            date: '2026-08-22',
            icon: 'fa-users',
            body: [
                'The Prophet (PBUH) said: "No people gather in a house from the houses of Allah, reciting the Book of Allah and studying it together, except that tranquility descends upon them, mercy covers them, the angels surround them, and Allah mentions them to those in His presence." (Sahih Muslim). This is one of the most beautiful descriptions of collective worship in the entire hadith corpus.',
                'Notice the four rewards, in order. First, tranquility (sakinah) descends. This is a heavenly calm that wraps the gathering. People who have been in such gatherings know the feeling. The room becomes quieter than its physical silence. Hearts slow down. Worries lift. It is not a psychological effect. It is a real descent of something from Allah onto the gathering.',
                'Second, mercy covers them. The Arabic word is ghashiyat, which means to cover completely, like a blanket. Mercy is not just pointed in their direction. It is wrapped around them. Every person in the circle, every latecomer, every child sitting on the edge, is covered. Even the person who came out of habit, with no special intention, is covered.',
                'Third, the angels surround them. Not one angel. Many. They form a circle around the gathering, layered between the people and the world. They are witnesses. They are participants. They are protectors. The Prophet (PBUH) mentioned in another hadith that the angels are the "fuel of the gathering" - they bring with them the light and the barakah that the gathering radiates.',
                'Fourth, and most astonishing, Allah mentions them to those in His presence. Allah, who has no need to mention anyone, chooses to point to that gathering and speak of those people. Imagine Allah saying to the angels, "Look at My servants. They came for Me. They left their homes for Me. They gave up their evening for Me." This is the highest of the four rewards, and it is the one we cannot even comprehend.',
                'In our time, the "house of Allah" can be extended in meaning. A living room where a family opens the Quran together. A masjid where a halaqah meets weekly. An online Quran circle where friends gather over video. The location matters less than the gathering itself. The key ingredients are: gathering, reciting, and studying. Not a lecture. Not a one-way talk. A shared recitation and shared reflection.',
                'If you do not have such a gathering in your life, start one. Even two people are a gathering. Invite a sibling. Invite a friend. Pick a short surah. Read one ayah each. Share one reflection each. Close with du\'a. Twenty minutes. That is all it takes to be in a gathering that the angels surround and that Allah mentions in His presence.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Quran is a Proof',
            excerpt: 'The Prophet (PBUH) said: "The Quran is a proof for you or against you." The way you live with the Quran determines whether it speaks for you or against you. Let it be your greatest advocate.',
            date: '2026-08-23',
            icon: 'fa-scale-balanced',
            body: [
                'The Prophet (PBUH) said: "The Quran is a proof for you or against you." (Sahih Muslim). Read the sentence twice. It is one of the most sobering statements in the entire religion. The same book, the same verses, the same letters, can either testify in your favour or testify against you. The Quran is not neutral. It is an active witness.',
                'Think about how a witness works in a court. A witness does not argue. A witness does not defend. A witness states what they saw. The Quran, on the Day of Judgement, will state what it saw. It will say, "This servant read me, but did not act on me." Or it will say, "This servant read me, and lived by me." It will say, "They recited Surah al-Baqarah but ignored the command to give charity." Or it will say, "They recited Surah al-Baqarah and gave until it hurt."',
                'The same surah, the same ayah, the same letter, can be for you or against you. This is the deep, uncomfortable meaning of the hadith. Many Muslims assume that reading the Quran is always a good deed, full stop. But the Prophet (PBUH) is warning us that reading without acting is a debt, not a credit. You know the verses. You know the obligations. You know the prohibitions. That knowledge is now a witness to your behaviour. Ignorance would have been an excuse. Knowledge is not.',
                'Consider the verse that commands kindness to parents (17:23). If you read it, you are now a witness to that command. If you then speak harshly to your mother, the Quran will testify that you knew and you acted against what you knew. The reading itself becomes a charge against you. But if you read it and then go and kiss your mother\'s forehead, the Quran testifies that you read and acted. The reading becomes a credit.',
                'This is why some early Muslims used to weep when they recited certain verses. They were not weeping from joy. They were weeping from fear that the verse might be a witness against them. Al-Hasan al-Basri said, "We used to read a verse and feel as though a mountain was placed on our backs, because we knew we would be questioned about it." Today, we read the same verses and feel nothing. That numbness is itself a symptom.',
                'But this hadith should not drive you to despair. It should drive you to action. The Quran as a proof FOR you is the most powerful advocate you can have. Read it. Understand it. Act on even one verse. Then on another. Then another. The Quran will accumulate testimony in your favour, ayah by ayah, action by action. By the end of your life, the Quran will be your loudest, most eloquent defender on the Day you need defending most.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'Fasting and the Quran',
            excerpt: 'The Prophet (PBUH) said: "Fasting and the Quran intercede for the servant on the Day of Resurrection. Fasting says: O Lord, I prevented him from food and desires, so accept my intercession. And the Quran says: I prevented him from sleep, so accept my intercession."',
            date: '2026-08-24',
            icon: 'fa-sun',
            body: [
                'The Prophet (PBUH) said: "Fasting and the Quran will intercede for the servant on the Day of Resurrection. Fasting will say: O Lord, I prevented him from food and desires, so accept my intercession. And the Quran will say: O Lord, I prevented him from sleep, so accept my intercession." (Musnad Ahmad, hasan). This hadith gives us a glimpse into the Day of Judgement that we rarely think about: inanimate acts of worship speaking on our behalf.',
                'Picture the scene. You are standing. The fast you kept speaks. It does not just say "he fasted." It says, "I prevented him from food and desires." The fast is proud of what it did to you. It says, "I took his appetite, his thirst, his desires, his comfort - and he let me. He chose me over his hunger. He chose me over his impulses. So, O Lord, accept my intercession for him." This is the fast arguing on your behalf, not as a passive record but as an active advocate.',
                'Then the Quran speaks. It does not say "he read me." It says, "I prevented him from sleep." This is profound. The Quran is taking credit for the nights you gave up to read it. Every tahajjud, every qiyam, every late-night reading session, every early-morning page before Fajr - the Quran is counting those as its own actions. It says, "I took his sleep. He chose to be with me instead of his pillow. So, O Lord, accept my intercession for him."',
                'Notice the pairing. Fasting and the Quran are the two forms of worship that most directly require the body to give up its primary appetites: food and sleep. Fasting takes the day. The Quran takes the night. Together, they cover the whole human experience. And on the Day of Judgement, they stand together as twin witnesses, two advocates who have been preparing their case for years.',
                'This hadith also explains why Ramadan is the most blessed month. In Ramadan, fasting and Quran are combined. The fast is obligatory, and the Quran was revealed in this month. The two advocates are present at maximum intensity. The nights are filled with taraweeh and qiyam, where the Quran speaks. The days are filled with fasting, where the fast speaks. By the end of the month, you have spent thirty days building your case.',
                'But the intercession is not limited to Ramadan. Every voluntary fast you keep outside of Ramadan - Mondays, Thursdays, the white days, the six days of Shawwal - adds to the testimony of the fast. Every night you wake for qiyam, even outside of Ramadan, adds to the testimony of the Quran. The two of them are watching your whole life, not just one month a year.',
                'If you are someone who finds fasting difficult, remember that the difficulty itself is the point. The fast speaks more eloquently for someone who struggled than for someone who found it easy. The same for the Quran: the one who drags themselves out of bed at 3am to read one page has a more eloquent Quran-advocate than the one who reads for hours without effort. Your weakness is the strength of your witness.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Example of a Believer',
            excerpt: 'The Prophet (PBUH) said: "The example of the believer who reads the Quran is like that of a citron, its taste is sweet and its scent is pleasant." Your recitation should leave a sweet impression on everyone around you.',
            date: '2026-08-24',
            icon: 'fa-lemon',
            body: [
                'The Prophet (PBUH) said: "The example of the believer who recites the Quran and acts according to it is like a citron, which tastes good and smells good. And the example of the believer who does not recite the Quran but acts according to it is like a date, which tastes good but has no smell. And the example of the hypocrite who recites the Quran is like the sweet basil, which smells good but tastes bitter. And the example of the hypocrite who does not recite the Quran is like the colocynth, which tastes bitter and has no smell." (Sahih al-Bukhari and Muslim).',
                'Four categories. Four fruits. The Prophet (PBUH) used a single, vivid analogy to describe the entire spectrum of religious life. Let us walk through each one carefully, because the analogy is more precise than it first appears.',
                'First, the believer who recites and acts: the citron. The citron (utrujjah) is a fruit whose peel is fragrant, whose flesh is sweet, and whose seeds contain medicine. It is good inside and good outside. The believer who recites the Quran (the outward act) and acts on it (the inward reality) is good inside and good outside. Their private life matches their public recitation. People enjoy being around them, just as people enjoy the scent and taste of a citron.',
                'Second, the believer who does not recite but acts: the date. The date has no scent, but its taste is sweet and nourishing. This is the sincere Muslim who does not have much Quran in their life, perhaps due to lack of opportunity, education, or habit, but their character is excellent. They are honest, kind, generous, trustworthy. Their action is the sweet fruit. The "scent" of recitation is missing, but their substance is real. Allah honours them, and they are still among the people of Paradise.',
                'Third, the hypocrite who recites: sweet basil. Sweet basil smells wonderful but has no nutritional value; some varieties are even slightly bitter. This is the person who recites beautifully, knows the Quran well, perhaps even leads taraweeh, but their private life contradicts what they recite. People are impressed by them. They look religious. But their "fruit" is empty or bitter. The recitation is a performance, not a transformation.',
                'Fourth, the hypocrite who does not recite: the colocynth. This is a desert fruit that looks like a watermelon but is intensely bitter and even poisonous. This is the worst category: someone who neither recites nor acts. There is nothing good to offer. They are far from the Quran and far from good character.',
                'The natural question: which one are you? The goal is not to insult ourselves but to diagnose honestly. Most of us fluctuate between the citron and the date. Some days our recitation is strong and our character matches. Some days our character is decent but our recitation is dry. The danger is slipping into the sweet basil category: reciting beautifully while secretly harming people, lying, cheating, or being cruel to family. The recitation becomes a mask.',
                'The Prophet (PBUH) paired recitation with action deliberately. The Quran is meant to be tasted in the mouth AND in the limbs. If only one is present, you are in the second or third category. If both are present, you are in the first. May Allah make us citrons: sweet to taste, fragrant to smell, and medicinal to those who sit with us.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'Recite Even If You Stumble',
            excerpt: 'The Prophet (PBUH) said to a man who was struggling to recite: "Keep reciting, for the one who recites the Quran with difficulty, stammering through it, will have a double reward." Your struggle is seen and rewarded.',
            date: '2026-08-25',
            icon: 'fa-person-walking',
            body: [
                'The Prophet (PBUH) said: "The one who recites the Quran and is proficient in it will be with the honourable scribes, and the one who recites the Quran while it is difficult for him, and stumbles through it, will have two rewards." (Sahih al-Bukhari and Muslim). The word used for "stumbling" in Arabic is yattada\'ad, which describes the effort of someone whose tongue is not used to the sounds, who hesitates, who repeats, who struggles to form each word.',
                'There is a beautiful story behind this hadith. A man came to the Prophet (PBUH) and recited, but his recitation was difficult to listen to. He was embarrassed. Some of the companions may have smirked or shifted uncomfortably. The Prophet (PBUH) noticed. He did not correct the man\'s tajweed. He did not tell him to come back later when he had practiced. He said, in front of everyone, "For this one is a double reward." He turned the man\'s public embarrassment into a public honour.',
                'This is a masterclass in tarbiyah, in spiritual upbringing. The Prophet (PBUH) understood that shame is the most common reason people quit the Quran. A child who is laughed at in madrasah will associate the Quran with humiliation for life. A new Muslim who is corrected too sharply in the masjid may never open the Book again. An older person who never learned to read may die without finishing a single surah, because they are too ashamed to be heard.',
                'The hadith tells us that the struggle itself is the reward. Allah sees the difficulty you put in, not just the output you produce. The fluent reciter, who has memorised tajweed and reads smoothly, gets one reward per letter. The stumbling beginner gets two rewards per letter. Their slowness is not a deficiency. It is a multiplier. The very thing they are embarrassed about is the thing that doubles their reward.',
                'If you are a parent, never let your children feel ashamed of their recitation. Praise them for trying. Sit with them when they struggle. Tell them about the double reward. Make the struggle something to be proud of, not something to hide. If you are a teacher, the same. If you are an adult beginner, the same. The Prophet (PBUH) publicly honoured a struggling reciter. We should do no less for those around us, and for ourselves.',
                'There is also a deeper truth here. Allah does not need our perfection. He could have made the Quran only for the fluent, only for the scholars, only for those who could master it. Instead, He made the Quran accessible to every Muslim at every level. The child who reads al-Fatihah for the first time is in the same reward-structure as the hafidh who has recited it ten thousand times. The Quran does not belong to the elite. It belongs to anyone willing to sit with it, even clumsily, even slowly, even with mistakes.',
                'Pick up the Book. Read. Stumble. Repeat. Your stumbles are recorded. Your struggles are multiplied. Your two rewards per letter are waiting.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'Envy in Two Things',
            excerpt: 'The Prophet (PBUH) said: "Envy is not justified except in two cases: a man whom Allah has given the Quran and he recites it during the night and day, and a man whom Allah has given wealth and he spends it in charity." Let people envy your connection with the Quran.',
            date: '2026-08-25',
            icon: 'fa-eye',
            body: [
                'The Prophet (PBUH) said: "Envy is not justified except in two cases: a man whom Allah has given knowledge of the Quran, and he acts by it during the night and day; and a man whom Allah has given wealth, and he spends it in charity during the night and day." (Sahih al-Bukhari and Muslim). Envy (hasad) is normally forbidden in Islam, because it is a wish for the blessing to be removed from the other person. But here, the Prophet (PBUH) makes a specific exception.',
                'The Arabic word used here is ghibtah, which is better translated as "admiration that wishes for the same without wishing the other to lose it." It is a healthy form of envy. You see someone with a blessing, and you say, "I wish I had that too." You do not wish them to lose it. You wish Allah gives you the same. This is the only permissible form of envy in Islam, and it is permitted in only two cases.',
                'First case: the person of the Quran. Allah has given them understanding of the Book. They wake up at night to recite it. They act by it during the day. Their Quran is not theoretical. It is lived. You see them and your heart says, "I wish I had that relationship with the Book." This is permissible. In fact, it is encouraged. It is the seed of the journey. Without this healthy envy, we would never begin.',
                'Second case: the generous person. Allah has given them wealth, and they spend it in charity, secretly and openly. They are not hoarders. They are channels. Wealth flows through their hands to those who need it. You see them and your heart says, "I wish I had that generosity, that trust in Allah\'s provision, that freedom from the love of money." Again, this is permissible envy. It pushes you to give more, to trust more, to spend in the way of Allah more.',
                'Notice the pattern. Both exceptions are about actions, not states. The first is not "envy the scholar." It is "envy the one who acts by the Quran night and day." The second is not "envy the rich." It is "envy the one who gives in charity night and day." The Prophet (PBUH) did not permit envy of knowledge without action, or wealth without spending. He permitted envy of the fruit, not the seed.',
                'This hadith also tells us, indirectly, what we should be aiming for in our own lives. We should aim to be the kind of person whom others look at and wish they had our Quran, our generosity. Not because we are showing off, but because our lives are visibly different. Our nights are lit by recitation. Our days are marked by charity. People can see the barakah. They want what we have. And that wanting pushes them closer to Allah.',
                'A sobering inverse question: would anyone envy your relationship with the Quran? If someone watched your life for a week, would they say, "I wish I had that"? If the answer is no, the path is clear. Begin. One ayah a night. One pound a week. Build the life that others would want to envy.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Parent and the Quran',
            excerpt: 'The Prophet (PBUH) said: "Whoever reads the Quran, learns it, and acts upon it will be given a crown of light to wear on the Day of Resurrection, and its light will be brighter than the sun. And his parents will be given garments that surpass the whole world." Your reading elevates your parents too.',
            date: '2026-08-26',
            icon: 'fa-crown',
            body: [
                'The Prophet (PBUH) said: "Whoever reads the Quran, learns it, and acts upon it will be given a crown of light on the Day of Resurrection, brighter than the sun. Its light will illuminate the entire gathering. His parents will wear two garments that the world has never seen. They will say: \'Why have we been given these garments?\' It will be said: \'Because of your child\'s recitation of the Quran.\'" (Bayhaqi, hasan).',
                'This hadith is one of the most generous rewards in the entire religion, and it is often overlooked. The reward is not only for the reciter. It is also for their parents. The parents, who may have never memorised a single surah, who may have never led a single salah, who may have been simple people with no religious education, are dressed in garments of light because of the Quran their child learned.',
                'Imagine the scene on the Day of Judgement. Billions of people, dressed in their simple shrouds, anxious, waiting. Among them, two people suddenly find themselves wearing garments of dazzling light. They are confused. They did not memorise the Quran. They did not lead taraweeh. They did not write tafsir. Why are they being dressed like this? A voice tells them: "This is because of your child, whom you raised to recite the Book of Allah."',
                'For parents, this hadith is a calling. Your child\'s Quran is also your own. The mother who sits with her daughter every evening to listen to her memorise, even though she does not understand Arabic herself, is building her own garment of light. The father who drives his son to madrasah every morning before school, even though he is exhausted from work, is weaving his own crown. The parents who invest in their children\'s Quran education are investing in their own akhirah.',
                'For children, especially adult children, this hadith is also a calling. Your Quran is not only for you. It is for your parents. If they are alive, your recitation is raising their rank. If they have passed away, your recitation is reaching them in the grave. Every letter you read, every surah you memorise, every salah in which you recite, is a deposit into a garment that will be handed to your mother on the Day of Resurrection.',
                'There is a beautiful reverse dimension to this hadith. Just as your Quran dresses your parents in light, your neglect of the Quran leaves them without that extra garment. The choice is not just about you. It is about them. The parent who dies and finds their child has stopped reading the Quran is waiting for a garment that never came. The parent who dies and finds their child has become a hafidh is wearing something they did not expect.',
                'If your parents are alive, call them today. Tell them you are reciting for them. Tell them that their support of your Quran education (or their support of you, even if you did not have a formal Quran education, just their support of you being a Muslim) is something you honour. If your parents have passed, dedicate your next khatam to them. The crown of light is real. The garment of light is real. And the reciter is not the only one who wears it.'
            ]
        },

        // === SABAB NUZUL (8) ===
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'Why Al-Fatihah Was Revealed First',
            excerpt: 'Al-Fatihah, meaning "The Opening," was the first complete surah revealed to the Prophet (PBUH). It serves as the gateway to the Quran and the backbone of every prayer. Every conversation with Allah begins with praise, and this surah teaches us exactly how to start.',
            date: '2026-08-26',
            icon: 'fa-scroll',
            body: [
                'Al-Fatihah, "The Opening," occupies a unique position in the Quran. It is not the very first revelation chronologically (Surah Al-Alaq, the first five verses, came earlier), but it is widely regarded as the first complete surah revealed to the Prophet Muhammad (PBUH). It is the gateway through which the rest of the Quran is approached, and it is the only surah that every Muslim, without exception, recites in every single unit of every prayer.',
                'The sabab nuzul (reason for revelation) of Al-Fatihah is tied to the very beginning of revelation. After the Prophet (PBUH) received the first verses of Al-Alaq in the Cave of Hira, he returned home trembling. Khadijah (may Allah be pleased with her) took him to Waraqah ibn Nawfal, her elderly cousin who was a Christian scholar. Waraqah confirmed that the visitor who came to the Prophet was the same Namus (angel) who had come to Musa. From this point onward, the revelations continued, and Al-Fatihah was among the earliest complete surahs given to the Prophet.',
                'A famous hadith in Bukhari describes a conversation between the Prophet (PBUH) and Abu Sa\'id ibn al-Mu\'alla. Abu Sa\'id said: "I was praying in the masjid when the Prophet called me, but I did not answer him until I finished my prayer. When I came to him, he said: \'What prevented you from coming to me?\' I said: \'O Messenger of Allah, I was praying.\' He said: \'Did Allah not say: O you who believe, respond to Allah and the Messenger when he calls you (8:24)?\' Then he said: \'I will teach you a surah which is the greatest surah in the Quran, before you leave the masjid.\' Then he took my hand, and when he was about to leave, I reminded him. He said: \'Praise be to Allah, Lord of the Worlds (Al-Fatihah). It is the seven oft-repeated verses, and the Great Quran which has been given to me.\'"',
                'The structure of Al-Fatihah is itself a lesson in how to approach Allah. The first three verses are pure praise: "All praise is for Allah, Lord of the Worlds; the Most Merciful, the Most Compassionate; Master of the Day of Judgement." You do not begin by asking. You begin by acknowledging who you are speaking to. This is the etiquette of du\'a, taught in seven short verses: praise, then devotion, then request.',
                'The middle verse is the servant\'s declaration: "You alone we worship, and You alone we ask for help." This is the pivot of the surah. Everything before is Allah\'s attributes; everything after is the servant\'s requests. The servant stands at the midpoint, between praise and petition, and announces their complete dependence.',
                'The last three verses are the requests: "Guide us to the straight path; the path of those whom You have favoured, not the path of those who have earned Your anger, nor the path of those who have gone astray." The whole surah, in its final form, is a single, focused prayer for guidance. And Allah, in His mercy, responds to this prayer by giving us the rest of the Quran - which is itself the answer to "Guide us to the straight path."',
                'This is why Al-Fatihah is recited in every rak\'ah of every prayer. It is not a ritual formality. It is the entire Quran in浓缩 form. Ibn Abbas is reported to have said: "The foundation of the Quran is Al-Fatihah, and the foundation of Al-Fatihah is \'Iyyaka na\'budu wa iyyaka nasta\'in\' (You alone we worship, and You alone we ask for help)." Every conversation with Allah begins with this surah. Every salah is restarted with this surah. Every recitation of the Quran begins, in spirit, with the seven oft-repeated verses.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'The Night of Power',
            excerpt: 'Surah Al-Qadr was revealed to tell us about Laylatul Qadr, the night better than a thousand months. The Quran itself was sent down on this night. It falls in the last ten nights of Ramadan, most likely on an odd numbered night. Search for it with sincere prayer.',
            date: '2026-08-27',
            icon: 'fa-moon',
            body: [
                'Surah Al-Qadr was revealed to honour and explain a single night: Laylatul Qadr, the Night of Decree. Allah says: "Indeed, We sent it down during the Night of Decree. And what will make you know what the Night of Decree is? The Night of Decree is better than a thousand months. The angels and the Spirit descend in it, by permission of their Lord, with every decree. Peace it is until the emergence of dawn." (97:1-5)',
                'The "we sent it down" refers to the Quran. According to the strongest opinion among the mufassirun, the Quran was sent down in its entirety from the Preserved Tablet (al-Lawh al-Mahfuz) to the lowest heaven (Bayt al-Izzah) on Laylatul Qadr, and then revealed to the Prophet (PBUH) gradually over twenty-three years. This means the Quran has a special relationship with this night, and worship on this night has a special relationship with the Quran.',
                'The "thousand months" comparison is staggering. A thousand months is roughly 83 years. A human lifespan. One night of Laylatul Qadr is worth a lifetime of worship. The Prophet (PBUH) said: "Whoever stands in prayer on Laylatul Qadr out of faith and seeking reward, his previous sins will be forgiven." (Bukhari). And in another narration: "Whoever stays up praying Laylatul Qadr out of faith and seeking reward, it will be equivalent to praying for a thousand months."',
                'But which night is it? The Prophet (PBUH) said: "Search for Laylatul Qadr in the odd nights of the last ten days of Ramadan." (Bukhari). So it is one of the 21st, 23rd, 25th, 27th, or 29th nights of Ramadan. Many scholars believe it changes from year to year, so that the Muslim does not become complacent. The Prophet (PBUH) himself did not specify the exact night, even though he was shown it, because he came out to tell the companions and found two Muslims arguing, and the knowledge was taken from him.',
                'Aisha (may Allah be pleased with her) asked the Prophet (PBUH): "O Messenger of Allah, if I know which night is Laylatul Qadr, what should I say in it?" He said: "Say: O Allah, You are the Most Forgiving, the Most Generous, You love to forgive, so forgive me." (Tirmidhi). This short du\'a has become the standard invocation of the last ten nights of Ramadan. The third attribute - "You love to forgive" - is the key. Allah does not just forgive. He loves to forgive. He delights in it. And on this night, that delight is at its peak.',
                'The sabab nuzul of the surah itself, according to some reports, involved a story the Prophet (PBUH) told about a man from Banu Isra\'il who worshipped Allah for a thousand months, carrying his weapon the whole time, never putting it down. The companions were amazed and felt they could not match this. Allah, in His mercy, revealed Surah Al-Qadr to say: I have given you a night that equals a thousand months. You do not need to worship for a lifetime to match that man. You need to worship one night.',
                'Practical guidance: do not let the last ten nights of Ramadan pass without serious effort. Even if you cannot do i\'tikaf in the masjid, take annual leave from work for the last ten days. Pray tahajjud at home. Recite the Quran. Give charity every night, even a small amount. Make the du\'a the Prophet (PBUH) taught Aisha. Sleep less in those ten days. Even if you are wrong about which night it is, the effort is recorded. And if you are right, the reward is beyond calculation.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'Ayat al-Kursi and Its Power',
            excerpt: 'Ayat al-Kursi (2:255) was revealed to confirm the greatness of Allah in a way no other verse does. The Prophet (PBUH) called it the greatest verse in the Quran. Reading it after every prayer grants you protection until the next prayer.',
            date: '2026-08-27',
            icon: 'fa-shield-halved',
            body: [
                'Ayat al-Kursi, the "Verse of the Throne," is verse 255 of Surah Al-Baqarah. It is widely regarded as the greatest single verse in the entire Quran. The Prophet (PBUH) confirmed this when he said to Ubayy ibn Ka\'b: "O Abu al-Mundhir, do you know which verse in the Book of Allah is the greatest?" Ubayy said: "Allah and His Messenger know best." The Prophet (PBUH) repeated the question, and Ubayy said: "Ayat al-Kursi." The Prophet (PBUH) struck him on the chest and said: "By Allah, congratulate Abu al-Mundhir for this knowledge." (Muslim).',
                'The verse begins: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence." Then it lists Allah\'s attributes: neither drowsiness nor sleep overtakes Him; to Him belongs whatever is in the heavens and the earth; who can intercede with Him except by His permission; He knows what is before them and what is behind them, and they do not encompass any of His knowledge except what He wills; His Kursi extends over the heavens and the earth, and their preservation does not tire Him; and He is the Most High, the Most Great.',
                'The sabab nuzul, according to some reports, is connected to a conversation between the Prophet (PBUH) and a Jew who came to test him. The Jew asked: "O Muhammad, your Lord - does He sleep?" The Prophet (PBUH) did not answer immediately, and Allah revealed Ayat al-Kursi, which includes the line "Neither drowsiness overtakes Him nor sleep." This answered the question with finality: Allah does not sleep. The Creator of sleep does not sleep. The One who invented drowsiness does not get drowsy.',
                'There is another famous report connected to this verse. Abu Hurayrah (may Allah be pleased with him) was guarding the zakah of Ramadan. A poor man came to steal food, and Abu Hurayrah caught him. The man said: "Let me go, for I am poor and have dependents." Abu Hurayrah let him go. This happened three nights in a row. On the third night, the man said: "If you let me go, I will teach you something that, if you do it, no thief will approach you, and no shaytan will come near you." He then taught Abu Hurayrah Ayat al-Kursi and told him to recite it before sleeping.',
                'The Prophet (PBUH) confirmed this when Abu Hurayrah told him what had happened. He said: "He spoke the truth, though he is a liar. Do you know whom you were talking to, Abu Hurayrah?" Abu Hurayrah said: "No." The Prophet (PBUH) said: "That was the shaytan." The very being who is the source of whispers and thefts was the one who revealed the protection against himself, because he knew the verse would be more powerful than his attempts.',
                'The Prophet (PBUH) said in another authentic narration: "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death." (Reported by an-Nasa\'i and others, with some debate on authenticity, but the meaning is supported). The reason is that the verse is a complete declaration of tawheed, and reciting it after prayer seals that prayer with the highest statement of Allah\'s oneness.',
                'There is also a protection element. Reciting Ayat al-Kursi in the morning and evening is reported to protect from harm, evil, and jinn until the next recitation. Reciting it before sleeping protects the house. Reciting it after every obligatory prayer maintains a continuous state of protection. The verse is short enough to memorise in a day, and once memorised, it becomes a lifetime companion.',
                'Action: memorise Ayat al-Kursi if you have not already. Recite it after every salah. Recite it in the morning and evening. Recite it before sleeping. The Prophet (PBUH) called it the greatest verse in the Book. We should treat it as such.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'Surah Al-Ikhlas Equals a Third',
            excerpt: 'The Prophet (PBUH) told his companions that Surah Al-Ikhlas equals one third of the Quran. It was revealed when the people of Makkah asked the Prophet to describe the lineage of Allah. The answer: He is One, without beginning or end, and nothing compares to Him.',
            date: '2026-08-28',
            icon: 'fa-hand-fist',
            body: [
                'Surah Al-Ikhlas, the 112th surah, is one of the shortest in the Quran - only four verses - but the Prophet (PBUH) said it equals one-third of the Quran. In a famous hadith in Bukhari, the Prophet (PBUH) asked his companions: "Is any of you able to recite a third of the Quran in one night?" They found this difficult and said: "Who among us is able to do that?" He said: "Allah the One, the Self-Sufficient (Surah Al-Ikhlas) is one third of the Quran."',
                'The sabab nuzul: the people of Makkah (some reports say the Jews of Madinah) came to the Prophet (PBUH) and said: "Describe your Lord to us. Is He made of gold? Silver? Copper? Tell us His lineage so we can know Him." They were thinking of Allah in the terms they were used to: idols, lineages, parentage, the begetting of children. They could not conceive of a deity without these features.',
                'In response, Allah revealed Surah Al-Ikhlas: "Say: He is Allah, the One. Allah, the Self-Sufficient. He neither begets nor is born. And there is none comparable to Him." Four short verses. Each one strikes at a different false conception of divinity. The first affirms His absolute oneness. The second affirms His self-sufficiency - He needs nothing and no one. The third denies the pagan idea that gods beget gods. The fourth denies that anything in creation resembles Him.',
                'Why is this surah equal to one-third of the Quran? Because the Quran, broadly speaking, has three subjects: tawheed (the oneness of Allah), ahkam (laws and commands), and qisas (stories of the prophets). Surah Al-Ikhlas is the most concentrated statement of tawheed in the entire Book. Four verses that compress the entire doctrine. So if you recite it, you have recited, in spirit, one of the three great themes of the Quran.',
                'There is a beautiful story connected to this surah. Mu\'adh ibn Anas (may Allah be pleased with him) reported that a man said to the Prophet (PBUH): "O Messenger of Allah, I love this surah." The Prophet (PBUH) said: "Your love for it will admit you to Paradise." (Tirmidhi). Love of the surah - not just recitation, but love - is rewarded with Paradise. Because to love this surah is to love tawheed, and to love tawheed is the essence of faith.',
                'The Prophet (PBUH) also used this surah for protection. He would recite it, along with Al-Falaq and An-Nas, three times in the morning and three times in the evening, and say: "This is sufficient for me." He would also recite these three surahs three times before sleeping, blow into his hands, and wipe his body. He would do the same when sick. These three surahs are sometimes called al-Mu\'awwidhatayn (the two protective ones - though technically that refers to Al-Falaq and An-Nas, with Al-Ikhlas added).',
                'Aisha (may Allah be pleased with her) reported that before the Prophet (PBUH) went to sleep, he would cup his hands together, recite Surah Al-Ikhlas and the two protective surahs, and blow into his hands, then wipe his face and whatever was reachable of his body. He would do this three times. This was his nightly routine. The Prophet (PBUH), the most protected human being, still took these precautions. How much more do we need them?',
                'Action: memorise Surah Al-Ikhlas if you have not (it is only four short verses). Recite it three times in the morning and three times in the evening. Recite it before sleeping. And reflect, each time, on the four meanings: He is One, He needs nothing, He has no parent or child, nothing is like Him. These four denials define the doctrine of tawheed, and this surah is the Quran in miniature.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'The Cave of Protection',
            excerpt: 'Surah Al-Kahf was revealed in response to a test the people of Makkah set for the Prophet, asking about the story of the young men who slept in a cave for centuries. Reading it every Friday brings light between you and the Kaaba.',
            date: '2026-08-28',
            icon: 'fa-mountain',
            body: [
                'Surah Al-Kahf, the 18th surah, was revealed in response to a deliberate test set by the leaders of Quraysh. They had sent a delegation to the Jews of Madinah to ask about the Prophet (PBUH), since the Jews were People of the Book and might know whether Muhammad was a true prophet. The Jews told the Quraysh: "Ask him about three things: the story of the young men who left their people in ancient times (the People of the Cave), the story of the man who travelled to the east and west of the earth (Dhul-Qarnayn), and the meaning of the Ruh (the soul)."',
                'The Quraysh came back to Makkah and posed these questions to the Prophet (PBUH). The Prophet (PBUH) said: "I will give you the answer tomorrow" - and he did not say "in shaa Allah" (if Allah wills). For fifteen nights, no revelation came. The Makkans began to mock. The Prophet (PBUH) was grieved. Finally, the revelation came, with the answers to all three questions, and a gentle rebuke: "And do not say about anything: I will do that tomorrow, except (with the addition): if Allah wills." (18:23-24).',
                'The surah then tells the story of the young men (Ashab al-Kahf) in detail. They were youths who believed in Allah in a society that did not. Their king was a tyrant who worshipped idols and persecuted believers. The youths fled to a cave and prayed to Allah for mercy. Allah put them to sleep for 300 solar years (309 lunar years, the famous "three hundred years, adding nine"). When they woke, they sent one of them to the city to buy food with an old coin, and the people of the city were astounded to see a man from centuries ago. The story became a sign of resurrection.',
                'The surah also tells the story of Dhul-Qarnayn, a righteous king who travelled to the ends of the earth and built a wall to contain the tribes of Gog and Magog. And it tells the parable of the two gardens, the rich man who forgot Allah and lost everything, and the poor man who trusted Allah and was content.',
                'The Prophet (PBUH) said: "Whoever memorises the first ten verses of Surah Al-Kahf will be protected from the Dajjal (the False Messiah)." (Muslim). In another narration: "Whoever recites Surah Al-Kahf on Friday, a light will shine for him between this Friday and the next." (Bayhaqi, hasan). In yet another: "Whoever recites Surah Al-Kahf on Friday, a light will shine for him from his feet to the sky, and it will light up the Day of Judgement, and he will be forgiven for the sins between the two Fridays."',
                'The connection to Friday is significant. Friday is the best day of the week, the day Adam was created, the day the Hour will occur, the day the Quran was first revealed (according to some reports). Reciting Surah Al-Kahf on Friday is a sunnah that has been preserved by Muslims for over a thousand years. Many Muslims make it a habit to read the entire surah every Friday, even if it takes 30-40 minutes.',
                'Why is this surah so protective? Because it deals with the four great trials that every human being faces: trial of faith (the People of the Cave kept their faith in a hostile society), trial of wealth (the parable of the two gardens), trial of knowledge (Musa and Khidr - the scholar who knew more than Musa), and trial of power (Dhul-Qarnayn - the king who used his power justly). Reading this surah every Friday is a weekly reminder of these four trials and a weekly immunisation against them.',
                'Action: make Friday your Surah Al-Kahf day. Set aside 30 minutes. Read the surah. If you cannot read Arabic yet, read a translation. Reflect on one of the four stories each week. The light promised by the Prophet (PBUH) is real, but it is not free. It is earned by the recitation and the reflection.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'Surah An-Nas and the Whispers',
            excerpt: 'The last three surahs were revealed when the Prophet (PBUH) was affected by a spell cast on him. Allah sent these surahs as a cure and a protection. Reading them morning and evening shields you from harm, envy, and negative thoughts.',
            date: '2026-08-29',
            icon: 'fa-shield-heart',
            body: [
                'Surahs Al-Ikhlas (112), Al-Falaq (113), and An-Nas (114) are often called the "three protective surahs" or al-Mu\'awwidhat (the ones used for seeking refuge). They were revealed, according to authentic hadith, in the context of a specific event: the spell that was cast on the Prophet (PBUH) by a Jewish man named Lubaid ibn al-A\'sam, with the help of his daughters.',
                'The story is reported in Bukhari from Aisha (may Allah be pleased with her). A spell was cast on the Prophet (PBUH) in Madinah. He started to feel that he was doing something he had not actually done. He complained to Aisha, and she told him it might be a spell. The Prophet (PBUH) made du\'a, and Allah revealed to him in a dream that the spell was cast by Lubaid ibn al-A\'sam, that the spell was in the well of Dharwan, and that it was tied with the hair of the Prophet (PBUH) and the teeth of a comb.',
                'The Prophet (PBUH) went to the well, looked in, and saw the spell tied to a rock under the water. He ordered the well to be drained. As the spell was pulled out and the verses were recited over it, the knots untied, one by one, until the spell was completely broken. He said: "Bismillah, and in Allah I seek refuge, from all evil, O Allah, cure me." After the spell was broken, the Prophet (PBUH) said: "The Prophet of Allah does not die until he has shown his enemies what they did."',
                'In response to this attack, Allah revealed Surah Al-Falaq and Surah An-Nas. (Some scholars include Al-Ikhlas as well, but the stronger opinion is that Al-Ikhlas was revealed earlier in Makkah.) These two surahs are the Quran\'s most concentrated formulas of protection. Al-Falaq seeks refuge from external evils: the darkness, those who blow on knots (literally referring to sorcery), and the envier. An-Nas seeks refuge from internal evils: the whispers of the shaytan, whether from jinn or men.',
                'The Prophet (PBUH) used these three surahs constantly. He recited them three times in the morning and three times in the evening. He recited them three times before sleeping. He recited them when sick. He recited them after every obligatory prayer. He recited them over his grandchildren Hasan and Husayn before they slept, just as his grandfather Ibrahim had done before him. He said: "Recite these surahs, for you will not find anything like them."',
                'An-Nas specifically addresses the whisper (waswas). The whisper is the most subtle form of attack. It does not come from outside. It comes from inside the mind. A thought that is not yours, that feels like yours, that leads you to doubt, fear, jealousy, despair, or arrogance. The Prophet (PBUH) said: "The shaytan flows through the son of Adam like blood flows through his veins." (Bukhari). The remedy is not to silence the whisper - that is impossible - but to seek refuge in Allah from it. The whisper loses its power when it is named and rejected.',
                'The sabab nuzul of these surahs teaches us something important: the Prophet (PBUH) himself was tested in this way. He was the best of creation, the most beloved to Allah, and yet he was not spared the trial of spiritual attack. This is comforting for the rest of us. If you feel whispers, anxiety, dark thoughts, or sudden shifts in your heart, you are not alone. The Prophet (PBUH) felt it too. And the cure Allah gave him is the same cure Allah gave you: three short surahs, recited with presence, three times a day.',
                'Action: memorise the three protective surahs (if you have not already). Recite them three times every morning, three times every evening, and three times before sleeping. Cup your hands, blow gently into them, and wipe over your body. This was the Prophet\'s (PBUH) daily routine. It should be ours.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'The Change of Qibla',
            excerpt: 'Verses in Surah Al-Baqarah (2:144-150) were revealed when the Muslims were commanded to change the direction of prayer from Jerusalem to Makkah. It was a test of obedience. The Quran reminds us that Allah is everywhere, but unity of direction matters.',
            date: '2026-08-29',
            icon: 'fa-compass',
            body: [
                'For roughly sixteen to eighteen months after the migration to Madinah, the Muslims prayed facing Jerusalem (Bayt al-Maqdis). This was the original qibla of Islam. The Prophet (PBUH) longed to face the Ka\'bah, the house built by his forefather Ibrahim (peace be upon him), but he waited for Allah\'s command. He would often turn his face to the sky, looking up, hoping for the revelation to come.',
                'The Jews of Madinah used the qibla as an argument against the Prophet (PBUH). They said: "Muhammad prays towards our qibla. This proves his religion is incomplete, and that he follows us." This argument stung the Prophet (PBUH). He wanted to face the Ka\'bah, both because of his love for the house of Ibrahim and because the Jewish argument was harmful.',
                'Allah responded with the revelation of 2:144: "We have certainly seen the turning of your face, O Muhammad, toward the heaven. And We will surely turn you to a qibla with which you will be pleased. So turn your face toward al-Masjid al-Haram (the Sacred Mosque in Makkah). And wherever you are, turn your faces toward it." The command came in the middle of a prayer. The Prophet (PBUH) was leading Dhuhr (some reports say Asr) when the revelation arrived through a messenger. He immediately turned around in the prayer, from facing north toward Jerusalem to facing south toward Makkah, and the entire congregation behind him turned with him.',
                'Imagine the moment. You are in the middle of a prayer. You are the imam. You have been facing this direction your entire Muslim life. Suddenly, a command comes. You turn 180 degrees. The people behind you turn 180 degrees with you. Nobody asks why. Nobody hesitates. The obedience is immediate, total, wordless. This single moment is one of the most beautiful images of submission in the entire seerah.',
                'The Jews were upset. They said: "What has happened to their religion? They were facing our qibla, and now they have changed it." Allah revealed 2:142-143: "The foolish among the people will say: What has turned them away from their qibla? Say: To Allah belongs the east and the west. He guides whom He wills to a straight path. And thus We have made you a just community, that you may be witnesses over the people, and the Messenger may be a witness over you."',
                'There is a beautiful detail in the hadith about this event. Before the change, the Prophet (PBUH) had been praying in a place where the rows of worshippers extended such that some people were in a place between the Ka\'bah and Jerusalem. When he turned, those people had to physically move to be behind him again. The narrator describes how they shuffled, still in the prayer, to maintain the rows. Their obedience was not just turning their faces; it was rearranging their bodies to maintain the structure of the congregation.',
                'The change of qibla was a test for the believers. Allah says in 2:143: "And We did not make the qibla which you were facing except that We might make evident who would follow the Messenger from who would turn back on his heels." The test was not of belief in Allah - that had been established. The test was of obedience to the Messenger. Would you do what he said, even if it contradicted your previous practice? Even if the People of the Book mocked you? Even if the change was sudden and unexplained?',
                'This is why the qibla is more than a direction. It is a discipline of unity. When 1.9 billion Muslims around the world face the same point, five times a day, they are practising a deep kind of community. The qibla is one of the most powerful symbols of unity in human civilization. There is no other religion on earth where every single worshipper, in every single prayer, faces the same physical location.',
                'Allah reminded the believers, in the same passage, that the direction itself is not the point: "Righteousness is not that you turn your faces toward the east or the west, but righteous is the one who believes in Allah, the Last Day, the angels, the Book, and the prophets." (2:177). The qibla is a discipline, not a charm. The benefit is in the obedience, not in the direction. Allah is everywhere. But the unity of facing one direction trains the heart to submit, and the heart that submits to the direction will submit to the One it is directed toward.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'The Story of Yusuf',
            excerpt: 'Surah Yusuf was revealed as a single complete surah, a beautiful narrative of patience, betrayal, forgiveness, and reunion. The Prophet (PBUH) called it "the best of stories." It was revealed during the Year of Sorrow, comforting the Prophet through his own trials.',
            date: '2026-08-30',
            icon: 'fa-book',
            body: [
                'Surah Yusuf, the 12th surah, was revealed as a single, complete surah - unlike most surahs which were revealed gradually over time. It was revealed in what is known as the "Year of Sorrow" (Am al-Huzn), the year in which the Prophet (PBUH) lost both his wife Khadijah and his uncle Abu Talib, his two greatest supporters. The surah came as a comfort, a reminder that the path of prophets is paved with patience, betrayal, and ultimately reunion.',
                'The sabab nuzul, according to several reports, is connected to a question the companions asked the Prophet (PBUH). They said: "O Messenger of Allah, tell us the story of Yusuf." They had heard bits of the story from the People of the Book, but they wanted the full, accurate account. Allah revealed the entire Surah Yusuf in response, beginning with the line: "We relate to you the best of stories, in that We have revealed to you this Quran, though before it you were among the unaware." (12:3)',
                'The story of Yusuf (peace be upon him) is one of the most complete and beautiful narratives in the entire Quran. It begins with a dream: a young Yusuf sees eleven stars, the sun, and the moon bowing to him. His father Yaqub, himself a prophet, recognises the significance and warns him not to tell his brothers, fearing their jealousy. The brothers, jealous of their father\'s love for Yusuf, plot to kill him or abandon him. They throw him into a well, fake his death with a blood-stained shirt, and tell their father that a wolf ate him.',
                'From the well, Yusuf is picked up by a caravan and sold into slavery in Egypt. He is bought by a nobleman, al-Aziz. He grows up handsome and wise. The wife of al-Aziz, Zulaykha, attempts to seduce him. He refuses, and she has him imprisoned. In prison, he interprets the dreams of two fellow prisoners. Years later, the king of Egypt has a dream that nobody can interpret. One of the released prisoners remembers Yusuf, and Yusuf interprets the king\'s dream: seven years of plenty, followed by seven years of famine.',
                'Yusuf is released, made the minister of finance, and manages the famine with such wisdom that the entire region depends on Egypt for food. His brothers come to buy grain, not recognising him. He tests them, reveals himself to them eventually, forgives them, and brings his father and the entire family to Egypt. The dream he had as a child is fulfilled when his parents and brothers bow to him in respect.',
                'What makes this surah "the best of stories"? Several things. First, the structure is complete: it has a beginning (the dream), a middle (the trials), and an end (the reunion and fulfilment). Second, the characters are realistic: the jealous brothers, the sorrowing father, the patient Yusuf, the repentful Zulaykha, the grateful king. Third, the moral is woven into the narrative, not preached separately: patience in the face of betrayal, forgiveness of those who wronged you, trust in Allah\'s plan even when nothing makes sense.',
                'The surah was revealed to comfort the Prophet (PBUH). He had been betrayed by his own people - the people of his city, his tribe, even some of his relatives. He had lost his supporters. He was grieving. And Allah sent him the story of Yusuf, a prophet who was betrayed by his own brothers, thrown into a well, sold into slavery, imprisoned falsely, and finally elevated to the highest rank in Egypt. The message: O Muhammad, you are not the first prophet to be tested. The story of Yusuf is your story. Be patient. The end will be beautiful.',
                'The surah also contains one of the most beautiful verses in the Quran, the verse of patience and beauty: "Indeed, he who fears Allah and is patient, then indeed, Allah does not waste the reward of those who do good." (12:90). This verse, spoken by Yusuf himself to his brothers after revealing his identity, is the entire message of the surah in a single line. Patience and taqwa. That is the formula.',
                'The surah ends with Yusuf looking back at his life and saying: "My Lord, You have given me a kingdom and taught me the interpretation of dreams. Originator of the heavens and earth, You are my protector in this world and the Hereafter. Cause me to die a Muslim and join me with the righteous." (12:101). This is the dua of someone who has seen the whole arc of a life, who has known pain and glory, and who asks only for a good end. May Allah give us all such an end.'
            ]
        },

        // === FASTING (3) ===
        {
            category: 'fasting',
            categoryLabel: 'Fasting',
            title: 'Fasting on Monday',
            excerpt: 'The Prophet (PBUH) was asked about fasting on Monday. He said: "That is the day I was born, the day I was sent as a Messenger, and the day I received revelation." A beautiful reason to fast this Monday.',
            date: '2026-08-31',
            icon: 'fa-sun',
            body: [
                'The Prophet (PBUH) was once asked about fasting on Mondays. His answer was one of the most personal statements he ever made about his own life: "That is the day I was born, the day I was sent (as a Messenger), and the day I received revelation." (Sahih Muslim). In a single sentence, the Prophet (PBUH) gave us three reasons to honour Monday with a fast.',
                'The first reason: it is the day he was born. The Prophet (PBUH) was born on a Monday in the Year of the Elephant (around 570 CE). His birth was the beginning of a mercy to all the worlds. To fast on Monday is to thank Allah for sending the Prophet as a mercy. It is a small act of gratitude for a gift that we cannot ever repay.',
                'The second reason: it is the day he was sent as a Messenger. This refers to the beginning of his prophethood, the day the first revelation came to him in the Cave of Hira. That Monday was the day the message began. From that day forward, the world had a prophet among it again, after centuries of prophetic silence. To fast on Monday is to honour the moment the Quran began its descent to humanity.',
                'The third reason: it is the day he received revelation. This is broader than the first revelation. It refers to the fact that throughout his prophethood, revelations frequently came on Mondays. Monday was a day of fresh contact with the divine for the Prophet (PBUH). To fast on Monday is to align oneself with that rhythm of revelation.',
                'When the Prophet (PBUH) was asked about his own fasting habits, Aisha (may Allah be pleased with her) reported: "The Messenger of Allah used to fast on Mondays and Thursdays." (Tirmidhi). When asked about Thursday, he said: "Deeds are presented to Allah on Mondays and Thursdays, and I want my deeds to be presented while I am fasting." (Tirmidhi).',
                'This is a profound image. Once a week, twice a week, our deeds are lifted up to Allah. The angels carry them. The Prophet (PBUH) wanted his record to be lifted while he was in a state of worship, not while he was eating lunch. So he fasted on those days. It is like cleaning your house before a guest arrives - except the "guest" is the angel carrying your deeds to the Lord of the worlds.',
                'Fasting on Mondays and Thursdays is a sunnah mu\'akkadah (emphasised tradition) of the Prophet (PBUH). It is not obligatory, but it is highly recommended. The reward is great, the difficulty is low, and the spiritual benefit is consistent. Many Muslims who have built this habit report that their weeks feel different - anchored, structured, more conscious of Allah.',
                'If you have never fasted on a Monday, try it. Just one Monday. Wake up before Fajr, make the intention, eat a small suhoor if you can. Then fast until Maghrib. It is only one day. You will likely find it easier than you expected. And you will join a tradition that goes back to the Prophet (PBUH) himself, who chose this day for the most beautiful reasons.'
            ]
        },
        {
            category: 'fasting',
            categoryLabel: 'Fasting',
            title: 'Fasting on Thursday',
            excerpt: 'The Prophet (PBUH) used to fast on Mondays and Thursdays. He said: "Deeds are presented to Allah on Mondays and Thursdays, and I want my deeds to be presented while I am fasting." Try it this Thursday.',
            date: '2026-09-03',
            icon: 'fa-calendar-day',
            body: [
                'The Prophet (PBUH) said: "Deeds are presented to Allah on Mondays and Thursdays, and I want my deeds to be presented while I am fasting." (Tirmidhi, hasan). This hadith is short, but it contains a complete theology of voluntary worship. Let us unpack it carefully.',
                'First, the fact itself: deeds are presented to Allah twice a week, on Mondays and Thursdays. This does not mean Allah is unaware of our deeds on other days. Allah is aware of everything at every moment. The "presentation" is a particular form of divine attention, a periodic review in which the angels lift up our records and Allah, in His mercy, looks at them. This is a special time of divine focus on human affairs.',
                'Second, the Prophet\'s response: he wanted his deeds to be presented while he was fasting. Why? Because fasting is a state of worship that encompasses the entire body and soul. When you are fasting, your stomach is empty, your tongue is guarded, your eyes are lowered, your desires are restrained. Every part of you is in a state of submission. There is no part of you that is "off duty." So when your deeds are lifted up in that state, the entire record is consistent - every action is coloured by the fast.',
                'This is in contrast to a state where, say, you have just finished a heavy meal and are watching television. Your salah record might be excellent, but in that moment, you are in a state of ease and consumption. The Prophet (PBUH) preferred the contrast: when his deeds were presented, he wanted to be in a state of self-restraint, not self-indulgence.',
                'There is a deeper dimension. The Prophet (PBUH) said in another hadith: "Allah says: Every deed of the son of Adam is for him, except fasting; it is for Me, and I will reward it for it." (Bukhari). Fasting is the one act of worship that is uniquely Allah\'s. Why? Because every other act of worship can be seen by others - salah, charity, hajj, even dhikr. But fasting is invisible. Only Allah knows for sure whether you are fasting. You could be eating in private, and nobody would know. So fasting is the act that is purely between you and Allah. It is the most sincere of the acts of worship.',
                'When your deeds are presented on a Thursday, and you are fasting, Allah sees a record that is accompanied by the most sincere act of worship. The fast itself is the envelope around the rest of your deeds. It is as if you sent your weekly report in a gold-leaf envelope instead of a plain one. The content is the same, but the presentation is different.',
                'The practical sunnah: fast on Mondays and Thursdays. If you cannot do both, do one. If you cannot do weekly, do monthly. If you cannot do monthly, do on special occasions. But try. The Prophet (PBUH) was consistent with this. He was not a person who fasted only in Ramadan. His voluntary fasting was a regular part of his life. We should aim for the same.',
                'A final note: voluntary fasting is not meant to be extreme. The Prophet (PBUH) explicitly forbade fasting every single day, saying: "Whoever fasts forever has not fasted." (Bukhari). The body has rights. The family has rights. The sunnah is balance - fast some days, eat some days. The rhythm itself is the worship. The contrast between the fasting day and the eating day is what keeps the heart soft and the soul grateful.'
            ]
        },
        {
            category: 'fasting',
            categoryLabel: 'Fasting',
            title: 'The White Days',
            excerpt: 'Fasting on the 13th, 14th, and 15th of every Islamic month (the white days when the moon is full) was a regular practice of the Prophet (PBUH). It is like fasting the whole year in reward. Three days, huge return.',
            date: '2026-09-10',
            icon: 'fa-circle',
            body: [
                'The Prophet (PBUH) used to fast on the 13th, 14th, and 15th of every Islamic (lunar) month. These three days are called al-Ayyam al-Bid, the "white days," because the nights are lit by the full moon. The Prophet (PBUH) said: "Fasting three days of every month is like fasting the entire year." (Bukhari and Muslim). The reward is enormous compared to the effort.',
                'The reason these three days are recommended is connected to the lunar cycle. The 13th, 14th, and 15th of each Islamic month are the nights when the moon is fullest and the nights are brightest. In a time before electric lighting, these were the nights when travel was safest and people were most active. Fasting on these days was a way of dedicating the most active, brightest days of the month to Allah.',
                'There is also a numerical miracle in this practice. The Prophet (PBUH) said: "Fasting three days of every month is fasting the whole year." The companions asked: "How is that?" He said: "Allah multiplies the good deed by ten. So three days times ten is thirty days, which is a full month. And twelve months of this is like fasting the whole year." (Reported in various hadith collections). The math: 3 days × 10 (the reward multiplier) = 30 days = 1 month. 12 months × 1 month of fasting = 12 months of fasting = the whole year. The multiplication is built into the system.',
                'Abu Dharr (may Allah be pleased with him) reported: The Prophet (PBUH) said: "If you fast three days of every month, then fast the 13th, 14th, and 15th." (Tirmidhi, hasan). So while any three days of the month fulfil the general sunnah of fasting three days per month, the specific sunnah is to fast on the white days. The Prophet (PBUH) was asked which three days, and he specified these.',
                'The white days are particularly beneficial for several reasons. First, the moon is full, and there is a subtle connection between the lunar cycle and the human body that has been recognised in many traditions. Second, the days fall in the middle of the Islamic month, breaking up the month into thirds. The fast becomes a regular rhythm, not just an occasional act. Third, fasting these days creates a beautiful community pattern - Muslims all over the world are fasting on the same days, even outside of Ramadan.',
                'If you have never fasted the white days, this is one of the most accessible sunnah fasts. Three days. Once a month. The 13th, 14th, and 15th of every Islamic month. You can find the dates by checking an Islamic calendar (Hijri calendar) - they correspond to the same Hijri dates every month. The reward, as the Prophet (PBUH) told us, is equivalent to fasting the entire year.',
                'A practical tip: if fasting three consecutive days is too difficult, you can fast the 13th, then break the 14th and fast the 15th, or any combination. The most beloved fasting to the Prophet (PBUH) was the fasting of Dawud (peace be upon him), which was alternate days. But the sunnah of the white days is to fast them together. Try the three together first; if you cannot, do what you can. Allah sees the intention and the effort, not just the perfect completion.',
                'One more dimension: the white days are a way to keep the spirit of Ramadan alive throughout the year. Many Muslims feel a deep spiritual high during Ramadan, then lose it after Eid. The white days are a monthly return to that state. Three days of fasting, dhikr, and Quran every month - a mini-Ramadan. The heart does not have to wait eleven months for the next Ramadan to come. The rhythm can be monthly.'
            ]
        },

        // === FEATURES (3) ===
        {
            category: 'features',
            categoryLabel: 'Feature',
            title: 'Word by Word Analysis',
            excerpt: 'Tap any Arabic word in the Mushaf Reader to see its transliteration, translation, and root meaning. Perfect for deepening your understanding one word at a time. Try it on any verse.',
            date: '2026-08-30',
            icon: 'fa-magnifying-glass',
            body: [
                'Baca\'s Mushaf Reader includes a feature that turns every Arabic word into a doorway. Tap any word in any verse, and a small panel opens showing you three things: the transliteration (how the word is pronounced, written in Latin letters), the translation (the English meaning), and the root (the three or four-letter Arabic root from which the word is derived).',
                'Why does the root matter? Arabic is a root-based language. Most Arabic words come from a three-letter (sometimes four-letter) root. From this root, many related words are formed by adding letters, changing vowels, or applying patterns. For example, the root k-t-b gives you: kataba (he wrote), kitab (book), maktab (office/library), maktabah (bookstore), kaatib (writer), maktuub (written/destined), and dozens more. Knowing the root opens the entire family of words to you.',
                'When you tap a word in the Quran and see its root, you suddenly understand connections you never saw before. You read "yaqin" and learn it comes from a root meaning "certainty." You read "sabr" and learn it comes from a root meaning "to bind" or "to restrain." You read "iman" and learn it comes from a root meaning "to be safe, to trust." Each root is a small lesson in Arabic vocabulary and a window into how the early Muslims thought.',
                'This feature is particularly useful for three groups of people. First, the non-Arab Muslim who has always wanted to understand the Quran but felt overwhelmed. Word-by-word analysis lets you start small. Pick one verse a day. Tap each word. Read the meanings. Within a month, you will recognise hundreds of words that recur throughout the Quran. Second, the Arabic student who wants to see the language in action. The Quran is the highest form of Arabic, and seeing the root system applied to actual verses is the best way to learn. Third, the long-time Muslim who has been reading the Quran for years but wants to go deeper. There is always another layer.',
                'To use the feature: open the Mushaf Reader (from the home page, click "Open the Mushaf"). Pick any surah. Tap any Arabic word. A small panel will appear with the three pieces of information. You can tap word after word, building your understanding of the verse piece by piece. You can also tap and hold (or right-click on desktop) to copy the word\'s information for your notes.',
                'Pair this feature with the tafsir button on each verse. The tafsir gives you the big picture - what the verse means as a whole. The word-by-word analysis gives you the micro level - what each piece of the verse means. Together, they form a complete picture: the forest and the trees. The verse becomes alive in a way that a single translation cannot capture.',
                'Action: open the Mushaf Reader right now. Pick a short surah you know well, like Al-Fatihah or Al-Ikhlas. Tap each word. Read the roots. See how many you recognise. Even a single session of word-by-word analysis will change how you hear that surah the next time you pray. The Quran is meant to be understood, not just recited. This feature is one of the easiest ways to start understanding it.'
            ]
        },
        {
            category: 'features',
            categoryLabel: 'Feature',
            title: 'Install Baca for Offline Reading',
            excerpt: 'You can install Baca as a mobile app that works offline. Tap "Install App" in the footer or use your browser menu to add it to your home screen. Read the Quran anywhere, even without internet.',
            date: '2026-08-31',
            icon: 'fa-download',
            body: [
                'Baca is a Progressive Web App (PWA). This means it can be installed on your phone or computer and used like a native app, with one big advantage: it works offline. Once installed, you can read the Quran, listen to recitations you have cached, and access your bookmarks even when you have no internet connection. This is particularly useful for travel, for areas with poor connectivity, and for those who want to disconnect from notifications while reading.',
                'To install on Android: open baca-al-qur-an.vercel.app in Chrome (or any modern browser). You will see an "Install App" banner in the footer, or you can open the browser menu (three dots in the top right) and select "Install app" or "Add to Home Screen." Confirm, and Baca will appear in your app drawer with its own icon. It will open in its own window, without the browser chrome, and will work offline.',
                'To install on iPhone (iOS): open the site in Safari. Tap the Share button (the square with the up arrow at the bottom). Scroll down and tap "Add to Home Screen." Tap Add. Baca will appear on your home screen with its own icon. When you tap it, it will open in standalone mode, without the Safari browser chrome, and will work offline for content you have previously loaded.',
                'To install on desktop (Windows, Mac, Linux): open the site in Chrome or Edge. You should see an "Install" icon in the address bar (a small monitor with a plus). Click it and confirm. Baca will be installed as a desktop app, accessible from your start menu / applications folder, and will run in its own window. This is useful for keeping your Quran reading separate from your browser tabs.',
                'Once installed, Baca behaves like a real app. It has its own icon, opens in its own window, and most importantly, the audio recitations you have played will be cached. So if you listen to Surah Al-Mulk every night before sleeping, the audio will be available even if your internet goes down. The Quran text itself is small and cached on first load, so the entire text is always available offline.',
                'There is one important difference between the web version and the installed app version. In the installed app (standalone mode), some sections are hidden because they are accessible via the mobile More sheet: topics, journeys, bookmarks, featured reciters, daily reflection, reading progress, daily challenge, and achievements. These are still available via the bottom tab bar and the More sheet. The web version shows everything at once; the installed app is more focused and minimal, designed for daily use on a phone.',
                'If you have been using Baca in your browser, consider installing it. The difference is small but meaningful. An installed app is one tap away. A browser tab is buried among dozens of other tabs. An installed app feels like yours. A browser bookmark feels like a reference. The Quran deserves a place on your home screen, not just in your bookmarks. Try it, and see if it changes your daily reading habit.'
            ]
        },
        {
            category: 'features',
            categoryLabel: 'Feature',
            title: 'Daily Adhkar with Audio',
            excerpt: 'Never miss your morning and evening adhkar again. Baca includes the full collection with Arabic audio, transliteration, and translation. Set a daily reminder and build the habit.',
            date: '2026-09-01',
            icon: 'fa-bell',
            body: [
                'The morning and evening adhkar are one of the most beloved sunnahs of the Prophet (PBUH). They are a set of remembrances and du\'as that he used to recite after Fajr (morning) and after Asr (evening). They are short - typically taking five to ten minutes - but they form a powerful spiritual shield for the day and the night.',
                'The Prophet (PBUH) said: "Whoever says: \'There is no god but Allah, alone, without partner. To Him belongs the dominion, and to Him is the praise, and He is over all things powerful\' - one hundred times, it will be equivalent for him to freeing ten slaves, and one hundred good deeds will be written for him, and one hundred bad deeds will be erased from him." (Bukhari and Muslim). This is just one of dozens of adhkar. Each one has its own reward, its own protection, its own benefit.',
                'Baca includes the full collection of authentic morning and evening adhkar. Each adhkar is presented with three pieces of information: the Arabic text (so you can recite it), the transliteration (so you can learn it if you do not read Arabic), and the English translation (so you know what you are saying). For most of the adhkar, there is also an audio recording, so you can hear the pronunciation and follow along.',
                'The benefit of audio is enormous for beginners. Many Muslims want to recite the adhkar but feel they cannot because they do not read Arabic fluently. With audio, you can listen first, repeat, and gradually learn. Within a few weeks, you will have memorised the most important adhkar, and you will not need the audio anymore. Within a year, the entire morning and evening routine will be in your memory.',
                'A special feature of Baca\'s adhkar section is the daily reminder. You can set a reminder for after Fajr (morning) and after Asr (evening). The reminder will notify you on your phone, and a single tap will take you directly to the adhkar page. This is the single most effective way to build the habit. Most people fail at adhkar not because they do not want to do it, but because they forget. The reminder solves the forgetting problem. After a few weeks, the reminder becomes unnecessary - the habit is self-sustaining.',
                'A particular du\'a to highlight: the Prophet (PBUH) said: "Whoever says in the morning: \'O Allah, I ask You for the well-being of this day and every day, in my religion, my worldly life, my family, and my wealth\' - Allah will protect him." (Reported in various collections, hasan). This du\'a, recited in the morning, places the entire day under Allah\'s protection. There is an equivalent one for the evening. These are short, easy to memorise, and deeply meaningful.',
                'Another particularly beautiful adhkar: "We have entered the morning, and the dominion belongs to Allah - praise be to Allah. There is no god but Allah, alone, without partner. To Him belongs the dominion, and to Him is the praise, and He is over all things powerful. My Lord, I ask You for the good of this day: its openings, its light, its guidance, and its blessings. And I seek refuge in You from the evil of what is in it and what comes after it." This is one of the longest and most comprehensive of the morning adhkar. It takes about thirty seconds to recite. Try it tomorrow morning after Fajr, and feel the difference in your day.',
                'Action: open Baca\'s adhkar page. Set the morning and evening reminders. Try it for one week. By the end of the week, you will likely not need the reminders anymore. The habit will be part of your day, and you will not want to miss it.'
            ]
        },

        // === REFLECTION (3) ===
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'The Power of Bismillah',
            excerpt: 'Every surah in the Quran except Surah At-Tawbah begins with Bismillah ir-Rahman ir-Raheem. Before you start anything today, a meal, a task, a journey, say it. It transforms the ordinary into an act of worship.',
            date: '2026-09-02',
            icon: 'fa-heart',
            body: [
                'Bismillah ir-Rahman ir-Raheem. "In the name of Allah, the Most Gracious, the Most Merciful." This phrase appears at the beginning of every surah in the Quran except one (At-Tawbah, which is a surah of war and warning, not of mercy). It appears 114 times in the Quran. It is the most repeated phrase in the daily life of a Muslim. And it is, in many ways, the key to the entire religion.',
                'The Prophet (PBUH) said: "Every important matter that does not begin with Bismillah is cut off (from blessing)." (Abu Dawud, hasan). The word "cut off" here is abtar, which means cut, truncated, incomplete. The meaning is that any action that does not begin with the name of Allah is incomplete, lacking in blessing, lacking in divine support. It may still happen, it may still succeed materially, but it will not have the spiritual weight that Bismillah brings.',
                'The Companion Jabir (may Allah be pleased with him) reported: "When the verse \'And your Lord is blessed (tabaaraka)\' was revealed, the Prophet (PBUH) said: \'Everything in which Bismillah is mentioned has blessing in it, and everything in which it is not mentioned has no blessing.\'" This is the spiritual principle behind the sunnah of saying Bismillah before eating, before sleeping, before travelling, before intimacy, before any action of significance.',
                'The two names of Allah in Bismillah: ar-Rahman and ar-Raheem. Both come from the root r-h-m, meaning mercy, womb, compassion. Ar-Rahman is the intensive form: the Most Merciful, the One whose mercy is vast and encompasses all of creation. Ar-Raheem is the active form: the Continually Merciful, the One who shows mercy specifically and repeatedly to the believers. Together, the two names cover both the universal mercy (to all) and the specific mercy (to the believers).',
                'The Prophet (PBUH) said: "Allah has a hundred mercies. One of them He has sent down to the jinn, humans, animals, and insects. By it they are merciful to one another, and by it the wild animal is merciful to its young. And Allah has kept ninety-nine mercies, with which He will be merciful to His servants on the Day of Resurrection." (Bukhari and Muslim). One mercy, divided among all of creation, is the source of every act of compassion we see on earth. Ninety-nine are held back for the believers on the Day of Judgement. Bismillah invokes this mercy at the beginning of every action.',
                'A beautiful story: a Companion named Abu Hurayrah (may Allah be pleased with him) said: "I was walking with the Prophet (PBUH) when he heard a man reciting Bismillah ir-Rahman ir-Raheem. The Prophet (PBUH) said: \'He has been forgiven.\' I asked: \'Forgiven for what?\' He said: \'For nothing specific. He has been forgiven in general.\'" The simple recitation of Bismillah, with sincerity, is itself a means of forgiveness. The name of Allah, mentioned with intention, opens the doors of mercy.',
                'Practical steps for today: say Bismillah before every action of any significance. Before eating. Before drinking. Before entering your home. Before leaving your home. Before starting your car. Before opening your laptop. Before starting a conversation. Before sleeping. Before every prayer. Make it a reflex. The phrase is short, the meaning is vast, and the effect on your day will be more than you expect. The ordinary becomes worship. The mundane becomes sacred. The name of Allah, repeated through the day, transforms the texture of the day itself.'
            ]
        },
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'The Quran is Not Just for Reading',
            excerpt: 'The first word revealed was Iqra, which means read, but it also means recite, proclaim, and convey. The Quran is meant to be lived, not just read. Let one verse today change one action in your life.',
            date: '2026-09-03',
            icon: 'fa-lightbulb',
            body: [
                'The first word of the Quran revealed to the Prophet Muhammad (PBUH) was "Iqra" - "Read" (or "Recite"). The full first revelation was: "Read in the name of your Lord who created. Created man from a clinging clot. Read, and your Lord is the Most Generous. Who taught by the pen. Taught man that which he knew not." (96:1-5). This word, Iqra, contains the entire purpose of the Quran in a single command.',
                'But Iqra is a richer word than "read" suggests. In classical Arabic, Iqra can mean: to read, to recite aloud, to proclaim, to convey, to study. The word contains all of these meanings at once. The Quran is not just to be read silently. It is to be recited aloud, proclaimed to others, studied deeply, conveyed to those who have not heard it. The whole life of the Prophet (PBUH) after this revelation was a living out of Iqra in all its dimensions.',
                'There is a beautiful detail in the hadith of the first revelation. When the angel said "Iqra," the Prophet (PBUH) said: "I am not a reader" (ma ana bi-qari). The Prophet was unlettered - he could not read or write. So the angel squeezed him three times and then recited the verses to him. The Quran was first received by the Prophet (PBUH) not through reading but through hearing. This is significant: the Quran is fundamentally an oral revelation. It is meant to be heard, recited, transmitted by voice. The written text is a tool for preserving the oral recitation, not the other way around.',
                'There is a profound danger in treating the Quran as just a book to be read. A book can be read and put back on the shelf. A book can be read without changing anything. A book can be skimmed, highlighted, summarised, and abandoned. But the Quran was not sent to be on a shelf. It was sent to be lived. The Prophet (PBUH) was the living Quran. Aisha (may Allah be pleased with her), when asked to describe the Prophet\'s character, said: "His character was the Quran." (Muslim). The Quran walked on the earth in the form of a man.',
                'What does it mean to live the Quran? It means that when you read "Establish the prayer," you establish the prayer. When you read "Give charity," you give charity. When you read "Be kind to your parents," you go and be kind to your parents. When you read "Lower your gaze," you lower your gaze. When you read "Do not backbite," you stop backbiting. The reading is connected to the action. Without the action, the reading is incomplete.',
                'There is a hadith that terrifies the heart of anyone who reads the Quran without acting on it. The Prophet (PBUH) said: "The Quran is a proof for you or against you." (Muslim). The same verses that you recite will either testify in your favour or against you. If you read "establish the prayer" and you do not pray, the verse testifies against you. If you read "establish the prayer" and you pray, the verse testifies for you. The reading itself is a witness.',
                'This is why the early Muslims used to take their time with the Quran. They would learn ten verses, not move on until they had understood them and acted on them. The Prophet (PBUH) said: "The best of you are those who learn the Quran and teach it." (Bukhari). Learning includes action. Teaching includes the example of one\'s own life. The Quran is not a textbook. It is a manual for living.',
                'A practical challenge: today, take one verse that you read. Choose one action it implies. Do that action today. Just one verse, one action. If you read "say the truth," say one truth today. If you read "give charity," give a small charity today. If you read "be patient," practise patience in one situation today. The Quran will become alive in you, action by action, day by day. That is what Iqra really means.'
            ]
        },
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'A Letter to Your Future Self',
            excerpt: 'Every page you read, every ayah you memorize, every duaa you make from the Quran is a letter to your future self in the hereafter. What kind of letter are you writing today?',
            date: '2026-09-04',
            icon: 'fa-envelope',
            body: [
                'Imagine that every page of the Quran you read, every ayah you memorise, every du\'a you make, is a letter you are writing to your future self. Not your future self in five years or ten years, but your future self in the Hereafter. The self who will stand before Allah. The self who will be asked about every moment of every day. The self who will need every ally they can find.',
                'Now ask yourself: what kind of letter am I writing today?',
                'Every letter has content, and the content of your letter is your actions. A page of the Quran read with presence is a paragraph. A memorised surah is a verse. A du\'a answered by Allah is a paragraph of light. A tear shed in the night is a sentence written in gold. A salah prayed on time is a stamp. A charity given in secret is a signature. The letter accumulates through the day, through the year, through the life.',
                'And every letter has an address. The address is not your home on earth. The address is your home in the Hereafter. The letter is sealed at the moment of your death, and it is delivered to you on the Day of Judgement. You will open it. You will read it. You will see, in a single document, the entire shape of your relationship with Allah, summarised in the actions you took.',
                'Some letters will be long. The letter of someone who spent fifty years reading the Quran, praying the night, giving charity, helping orphans, teaching children, visiting the sick. Their letter will be thick. It will have many pages. When they open it on the Day of Judgement, the light will pour out of it. The angels will marvel. Allah will be pleased. Their letter will be a complete record of a life lived in service.',
                'Some letters will be short. The letter of someone who meant well but never got around to it. Who always intended to start. Who had a Quran on the shelf for twenty years and never opened it. Who knew the salah was obligatory and never quite established it. Their letter will be one or two lines. When they open it on the Day of Judgement, they will see how thin it is. They will wish, with every fibre of their being, that they had written more.',
                'The Quran describes this moment with chilling clarity: "Until, when death comes to one of them, he says: \'My Lord, send me back, that I may do righteousness in that which I left behind.\' No! It is only a word he is saying." (23:99-100). The letter is sealed. There is no return. There is no rewriting. The life you lived is the letter you sent.',
                'But here is the mercy: you are not yet at that moment. You are still writing. The pen is still in your hand. The letter is still open. You can still add a paragraph today. You can still add a sentence tonight. You can still add a word in the next minute. The letter is open until the moment Allah decrees for you to return to Him.',
                'Some of us have written very little so far. That is true. But the remaining pages of your life are unwritten. You can fill them. Today, you can write a paragraph by reading one page of the Quran. Tonight, you can write a sentence by praying two rak\'ahs before sleeping. Tomorrow, you can write a sentence by giving a small charity. The pages are waiting. The pen is in your hand. The letter is your life.',
                'A beautiful image from the seerah: when the Prophet (PBUH) was dying, Aisha (may Allah be pleased with her) was leaning him against her chest. He was saying: "O Allah, the Highest Companion." He was preparing to meet the letter he had written. He had filled it. He had finished it. He was ready. May Allah give us all the time and the tawfiq to fill our letters before they are sealed.'
            ]
        },

        // === DUA (3) ===
        {
            category: 'dua',
            categoryLabel: 'Dua',
            title: 'Dua for Knowledge',
            excerpt: 'Rabbi zidni ilma. My Lord, increase me in knowledge. This is from Surah Ta-Ha (20:114). A short, powerful dua you can recite before reading the Quran or studying anything beneficial.',
            date: '2026-09-04',
            icon: 'fa-hands-praying',
            body: [
                'Rabbi zidni ilma. "My Lord, increase me in knowledge." This short du\'a is from the Quran itself, from Surah Ta-Ha (20:114). Allah says: "And say: My Lord, increase me in knowledge." It is one of the few du\'as that the Quran explicitly commands the Prophet (PBUH) - and by extension, all of us - to say.',
                'Notice the placement of this du\'a in the Quran. It comes immediately after a verse about the Day of Judgement and immediately before a verse about patience. The context is profound: knowledge, in the Quranic view, is not just information. It is a means of preparing for the Hereafter and a tool for remaining patient through the trials of this life. Knowledge without the Hereafter is half-knowledge. Knowledge without patience is brittle knowledge.',
                'The word "knowledge" in Arabic is ilm. The Quran uses this word over 750 times in various forms. The first word revealed was Iqra, which is a command to read, recite, and learn. The first surah revealed, Surah Al-Alaq, contains the line: "He taught man that which he knew not." (96:5). The entire Quran, from its first revelation to its final verses, is a document about knowledge - its source, its purpose, its ethics, and its fruits.',
                'The Prophet (PBUH) said: "Whoever travels a path in search of knowledge, Allah makes easy for him a path to Paradise." (Muslim). The path to Paradise is paved with the search for knowledge. This is not just religious knowledge; the early Muslims understood ilm broadly to include any beneficial knowledge - religious, scientific, linguistic, practical. As long as the knowledge is used for the sake of Allah and the benefit of His creation, it is part of the path.',
                'The Prophet (PBUH) also said: "When Allah wishes good for someone, He gives him understanding of the religion." (Bukhari). The ability to understand the religion is itself a gift from Allah. It is not the result of intelligence alone. There are geniuses who do not understand the Quran, and there are simple people who understand it deeply. The understanding is given, not earned. And the du\'a "Rabbi zidni ilma" is one of the ways we ask for this gift.',
                'A beautiful practice of the early Muslims: they used to recite "Rabbi zidni ilma" before every sitting of knowledge. Before opening a book. Before attending a class. Before asking a question. Before making a decision. The du\'a became a habit, a reflex, a constant request to the One who has all knowledge to give them more.',
                'This du\'a is particularly useful for students. If you are studying anything - Quran, Arabic, school subjects, university courses, professional skills - make this du\'a your companion. Recite it before you sit down to study. Recite it when you are stuck on a problem. Recite it when you are tired. Recite it when you have an exam. The du\'a is short, but the meaning is vast. You are asking the Source of all knowledge for an increase in knowledge. The request is to the right address.',
                'There is also a subtle blessing in this du\'a. The Prophet (PBUH) said: "Knowledge is not acquired by extensive learning; rather, it is a light that Allah casts into the heart." This means that real knowledge is not just the accumulation of facts. It is a light, a way of seeing, a capacity to understand the deeper meanings of things. And this light is given by Allah, not by study alone. Study is the means; the light is the gift. The du\'a is the request for the gift.',
                'Action: make this du\'a a part of your daily routine. Recite it before reading the Quran. Recite it before studying. Recite it before making a difficult decision. Recite it when you feel confused or uncertain. Rabbi zidni ilma. Four words. A lifetime of benefit.'
            ]
        },
        {
            category: 'dua',
            categoryLabel: 'Dua',
            title: 'Dua for Protection',
            excerpt: 'Bismillahil-ladhi la yadurru ma asmihi shay un fil ardi wa la fis sama i wa huwas sami ul alim. In the name of Allah, with whose name nothing on earth or in the sky can cause harm. Read this three times morning and evening for complete protection.',
            date: '2026-09-05',
            icon: 'fa-shield',
            body: [
                'There is a du\'a that the Prophet (PBUH) called the most comprehensive du\'a for protection. He said: "Whoever says three times in the morning and three times in the evening: \'Bismillahil-ladhi la yadurru ma\'asmihi shay\'un fil-ardi wa la fis-sama\'i wa huwas-Sami\'ul \'Alim\' - nothing will harm him." (Abu Dawud, Tirmidhi, hasan).',
                'The translation: "In the name of Allah, with whose name nothing on earth or in the sky can cause harm, and He is the All-Hearing, the All-Knowing." The du\'a is short enough to memorise in one sitting, and its meaning is vast. It places the reciter under the protection of Allah\'s name, which is a fortress that nothing in creation can penetrate.',
                'The sabab (reason) for this du\'a, according to a report from Uthman ibn Affan (may Allah be pleased with him): the Prophet (PBUH) said: "Nothing will harm the servant who says this du\'a three times in the morning and three times in the evening." Uthman, who was a companion of the Prophet, became paralysed (some say he was bitten) and the Prophet visited him. Uthman said: "O Messenger of Allah, I used to say the du\'a, but I forgot it yesterday evening." The Prophet (PBUH) said: "If you had said it, you would not have been harmed."',
                'This story shows the practical power of this du\'a. The harm came because the protection was not in place. The protection is a daily maintenance, not a one-time inoculation. The du\'a needs to be recited every morning and every evening, without fail. The protection only covers the day (if said in the morning) or the night (if said in the evening). Skipping a session leaves a gap.',
                'The du\'a covers all kinds of harm: physical harm (accidents, illness, attacks), spiritual harm (whispers, evil eye, sorcery), emotional harm (anxiety, fear, depression), and social harm (enemies, betrayal, loss). The du\'a is general: "nothing on earth or in the sky." This means every category of harm, from every source, is covered by the name of Allah.',
                'The phrase "He is the All-Hearing, the All-Knowing" at the end of the du\'a is important. It affirms two of Allah\'s attributes. As-Sami\' (the All-Hearing) means He hears the du\'a you are making right now. Al-\'Alim (the All-Knowing) means He knows what harm might come to you today, even if you do not. The du\'a is not a request to an unaware deity; it is a request to the One who hears the request and knows what to do about it.',
                'Pair this du\'a with the three protective surahs (Al-Ikhlas, Al-Falaq, An-Nas) for the full sunnah of morning and evening protection. The Prophet (PBUH) used to recite both. The surahs provide one kind of protection (against spiritual evils, whispers, envy, sorcery). The du\'a of "Bismillahil-ladhi..." provides another kind (against all forms of harm, including physical). Together, they form a complete shield.',
                'If you are someone who struggles with anxiety about the future, this du\'a is a particularly powerful remedy. Anxiety is, in part, a fear of future harm. The du\'a explicitly addresses future harm and places it under Allah\'s protection. Reciting it slowly, with presence, in the morning, can shift the entire emotional weather of your day. You are no longer walking out into a random, dangerous world. You are walking out under the protection of the name of Allah.',
                'Action: memorise this du\'a today. It is short. Recite it three times every morning and three times every evening. Make it part of your morning and evening adhkar. Within a week, it will be a habit. Within a month, you will not be able to imagine leaving the house without it. The protection is real, the harm is real, and the difference between reciting and not reciting can be the difference between a safe day and a harmed one.'
            ]
        },
        {
            category: 'dua',
            categoryLabel: 'Dua',
            title: 'Dua for Forgiveness',
            excerpt: 'Rabbi ghfir li wa tub alayya innaka antat tawwabur rahim. My Lord, forgive me and accept my repentance, for You are the Accepter of repentance, the Most Merciful. A beautiful dua the Prophet (PBUH) recited over a hundred times a day.',
            date: '2026-09-06',
            icon: 'fa-hand-holding-heart',
            body: [
                'The Prophet (PBUH) - the best of creation, the one whose sins (past and future) were already forgiven by Allah - used to recite a specific du\'a of repentance over a hundred times a day. Ibn Umar (may Allah be pleased with him) reported: "We counted that the Messenger of Allah said in one gathering one hundred times: \'Rabbi-ghfir li wa tub alayya, innaka anta-Tawwabu-r-Rahim.\' - \'My Lord, forgive me and accept my repentance. Indeed, You are the Accepting of repentance, the Merciful.\'" (Abu Dawud, Tirmidhi, hasan).',
                'Pause on that for a moment. The Prophet (PBUH), whose sins were already forgiven, asked for forgiveness a hundred times in a single sitting. If the best of creation did this, what should we do? How many times a day should we, with our many faults and failings, be asking Allah for forgiveness?',
                'The Prophet (PBUH) said in another hadith: "By Allah, I seek forgiveness from Allah and I repent to Him more than seventy times a day." (Bukhari). And in another narration: "I seek forgiveness one hundred times a day." The Prophet (PBUH) was constant in his repentance. It was not a one-time event for him; it was a daily rhythm, a constant return to Allah.',
                'Why did the Prophet (PBUH) seek forgiveness so often? Not because he had committed many sins - he was protected from major sins and did not persist in minor ones. But because there are levels of worship, and the highest level of any worship one day is below the level of the next day. The worshipper is always climbing. What was excellent yesterday is only good today. What was good today is only acceptable tomorrow. The Prophet (PBUH) was always climbing higher, and his "lower" days were higher than our best days, but they were lower than his own potential - and so he sought forgiveness for not reaching the maximum.',
                'There is also a deep wisdom in making istighfar a habit. The Prophet (PBUH) said: "Whoever holds firmly to istighfar, Allah will make for him a way out of every difficulty, relieve him of every worry, and provide for him from where he does not expect." (Abu Dawud, hasan). Istighfar is not just about forgiveness. It is also a means of unlocking provision, relief from worries, and unexpected openings in life. Many Muslims who have built the habit of daily istighfar report dramatic changes in their lives - opportunities appearing, debts being paid, problems resolving, doors opening.',
                'The Arabic of the du\'a is short: "Rabbi-ghfir li wa tub alayya, innaka anta-Tawwabu-r-Rahim." The structure is: address to Allah (Rabbi - my Lord), request (ghfir li - forgive me; wa tub alayya - and accept my repentance), and justification using two of Allah\'s names (innaka anta-Tawwabu-r-Rahim - indeed You are the Accepting of repentance, the Merciful). The justification by Allah\'s names is a beautiful Quranic style of du\'a: you ask Allah by His own attributes, the attributes that match your request.',
                'At-Tawwab (the Accepting of Repentance) is one of Allah\'s most beautiful names. The root t-w-b means "to return." Allah is the One to whom we return, and He accepts our return. The name is in the intensive form: not just the One who accepts repentance, but the One who accepts repentance again and again and again. No matter how many times you turn back to Him, He accepts. There is no limit. There is no expiry. There is no "you have used up your chances."',
                'Ar-Rahim (the Merciful) is the second name invoked. This is the active form of mercy, the mercy shown specifically to the believers, particularly in the Hereafter. The du\'a pairs forgiveness (covering past sins) with mercy (enabling future good). The combination is complete: forgiveness wipes the past, mercy opens the future.',
                'A practical challenge: recite this du\'a one hundred times today. It takes about ten minutes. You can do it during your commute, while washing dishes, while walking, while waiting. The count is not as important as the consistency. If one hundred feels like too much, start with thirty-three. Build the habit. The Prophet (PBUH) - again, the one whose sins were already forgiven - did this one hundred times in a single sitting. We have far more reasons to do the same. May Allah make us among the people of constant istighfar.'
            ]
        },

        // === STORIES (8 new long-form posts) ===
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Ashab al-Kahf: The Sleepers in the Cave',
            excerpt: 'A group of young believers, persecuted by a tyrant king, fled to a cave and were put to sleep by Allah for 300 years. When they woke, the entire world had changed. Their story is one of faith, patience, and the eternal protection of Allah.',
            date: '2026-09-07',
            icon: 'fa-mountain',
            body: [
                'The story of Ashab al-Kahf, the People of the Cave, is one of the most beloved and mysterious stories in the entire Quran. It is told in Surah Al-Kahf (18:9-26), revealed in response to a test set by the people of Makkah, who had been told by the Jews of Madinah to ask the Prophet (PBUH) about the young men who fled their city in ancient times. The Prophet (PBUH) did not know the details, waited for revelation, and received the entire story.',
                'The story is set in a city where the king, a man named Diqyanus in some traditions, had embraced idol worship and demanded that all his subjects do the same. He persecuted those who refused. Among the people of the city were a group of young men, sons of the noble families, who had been raised in idolatry but whose hearts had been opened to the truth of tawheed. They could no longer worship idols. They could no longer pretend. They knew that the only god worthy of worship was the One who created the heavens and the earth.',
                'These young men did not have a plan. They did not have an army. They did not have a leader among them. They had only faith. The Quran describes them: "Indeed, they were youths who believed in their Lord, and We increased them in guidance." (18:13). Notice the order: they believed first, and then Allah increased them in guidance. The belief came first, the increase came after. This is the pattern of spiritual growth in the Quran - Allah gives more to those who already have some.',
                'The young men withdrew from the city. They found a cave on a mountainside and entered it. The Quran says: "When they withdrew from them and that which they were worshipping apart from Allah, they took refuge in the cave." (18:16). The act of physically withdrawing from a corrupt society was, in their case, an act of worship. Sometimes the most religious thing you can do is to leave a place where religion is impossible.',
                'Inside the cave, they prayed. The Quran records their du\'a: "Our Lord, give us mercy from Yourself and prepare for us from our affair a right way." (18:10). This short du\'a is one of the most beautiful in the Quran. They did not ask for victory. They did not ask for revenge. They did not ask for the destruction of the king. They asked for mercy and for the right way forward. They left the outcome to Allah.',
                'Allah, in His mercy, put them to sleep. The Quran describes the sleep in detail: "And you would think them awake, while they were asleep. And We turned them to their right sides and their left sides, with their dog stretching its forelegs at the entrance." (18:18). The sleep was not a normal sleep. It was a divine preservation. Their bodies did not decay. Their clothes did not wear out. The cave was protected from the sun and the elements. They slept for 300 solar years, which is 309 lunar years - the famous "three hundred years, adding nine."',
                'When they woke, they did not know how long they had slept. They sent one of them to the city to buy food, with a silver coin that was now centuries old. The Quran says: "And similarly, We awakened them that they might question one another. One of them said: How long have you remained here? They said: We have remained a day or part of a day. Another said: Your Lord is most knowing of how long you have remained." (18:19). They were not certain. They left the timing to Allah.',
                'The one who went to the city encountered a world he did not recognise. The language had changed. The currency had changed. The religion had changed. The city had become Christian (according to most reports), worshipping the One God. When he tried to buy food with the ancient coin, the people were astounded. They followed him back to the cave. The Quran describes the moment: "And thus We made them be discovered, that they might know that the promise of Allah is true, and that there is no doubt about the Hour." (18:21). The discovery was a sign of resurrection. The story was a proof that the One who can preserve sleepers for 300 years can also resurrect the dead on the Day of Judgement.',
                'The story ends with the young men dying, their location concealed by Allah so that no shrine could be built over them. The Quran records the disagreement of the people: "Those who prevailed in their affair said: We will surely construct over them a masjid." (18:21). The Quran does not endorse this; it reports it. The lesson is that the people, even after seeing the sign, returned to their old habits of veneration. The young men were saved by Allah, but their story was preserved by Allah to teach the rest of us.',
                'The lessons of this story are many. The first lesson is the power of sincere faith in a hostile society. The young men were few. They were surrounded by idolatry. They had no power. But they had truth, and truth is more powerful than any king. The second lesson is that Allah protects those who turn to Him. They fled to the cave, made du\'a, and Allah preserved them for centuries. The third lesson is that the world changes. The tyrant who persecuted them was forgotten within decades. The young men, who seemed defeated, became immortal. The fourth lesson is the proof of resurrection. If Allah can preserve a body for 300 years without decay, He can resurrect it on the Day of Judgement. The story is, in a sense, a mini-resurrection.',
                'The Prophet (PBUH) encouraged us to recite Surah Al-Kahf every Friday. He said a light will shine between this Friday and the next for the one who does so. The story of Ashab al-Kahf is the first major story in that surah, and it is the foundation of the surah\'s protection. Reading it weekly is a renewal of the lessons: faith in difficulty, trust in Allah, the smallness of tyrants, the greatness of Allah. May Allah make us among the people of the cave - those who hold to their faith even when the whole world is against them.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Nuh and the Great Flood',
            excerpt: 'A prophet who preached for 950 years and was mocked by his people. When only a handful believed, Allah commanded him to build an ark. The flood that followed wiped out the entire civilization. A story of patience, obedience, and divine justice.',
            date: '2026-09-07',
            icon: 'fa-water',
            body: [
                'Nuh (Noah, peace be upon him) is one of the five greatest prophets in Islam, the others being Ibrahim, Musa, Isa, and Muhammad (peace be upon them all). Nuh is called "the grateful servant" and the second father of humanity - after the flood, all human beings descend from his three surviving sons. His story is told in detail in several surahs of the Quran, particularly Surah Nuh (71), Surah Hud (11:25-49), and Surah Al-Mu\'minun (23:23-30).',
                'Nuh was sent to a people who had become corrupt. They were wealthy, powerful, and idolatrous. The idols they worshipped were originally statues of righteous men who had lived among them, but over the centuries the veneration had turned into worship. Nuh\'s mission was to call them back to the worship of Allah alone.',
                'The Quran tells us the length of Nuh\'s mission: "And We sent Noah to his people, and he remained among them a thousand years minus fifty years." (29:14). Nine hundred and fifty years. Imagine preaching for nearly a millennium, day after day, night after night, and seeing almost no response. Most of us give up on a project after a few months of slow progress. Nuh did not give up after centuries.',
                'Nuh\'s method was gentle. He called his people with patience, with kindness, with reason. The Quran records his words: "O my people, indeed I am to you a clear warner, saying: Worship Allah, fear Him, and obey Him. Allah will forgive you of your sins and delay you for a specified term. Indeed, the term of Allah, when it comes, will not be delayed, if you only knew." (71:2-4). He tried every approach. He preached publicly. He preached privately. He warned. He encouraged. He wept. He persisted.',
                'The response of his people was mockery. They laughed at him. They called him crazy. They covered their clothes when he passed by, so that even his presence would not affect them. They said: "We see you in clear error." (7:60). Nuh replied: "O my people, there is no error in me, but I am a messenger from the Lord of the worlds." (7:61). They said: "If you do not desist, O Noah, you will surely be of those who are stoned." (26:116). The threat of violence was constant.',
                'After centuries of this, Nuh made a du\'a that is one of the most painful in the Quran: "And Noah said: My Lord, do not leave upon the earth from among the disbelievers an inhabitant. Indeed, if You leave them, they will mislead Your servants and not beget except every wicked one." (71:26-27). This was not a du\'a of revenge. It was a du\'a of recognition. After 950 years, Nuh understood that his people would not change. Their corruption had become so deep, so entrenched, that the only solution was to start over. The du\'a was a release - for Nuh and for the people.',
                'Allah answered the du\'a. He commanded Nuh to build an ark. The Quran describes the scene: "And construct the ship under Our observation and Our inspiration, and do not address Me concerning those who have wronged. Indeed, they are to be drowned." (11:37). Imagine Nuh, a prophet, building a giant ship in the middle of the desert, miles from any water. The mockery of his people intensified. They would pass by and say: "You are building a ship in the desert? Where is the water?" The Quran records their mockery: "And every time an assembly of the eminent of his people passed by him, they ridiculed him." (11:38).',
                'Nuh replied with patience and quiet confidence: "If you ridicule us, we will ridicule you just as you ridicule. And you are going to know who will receive a punishment by which he will be humiliated, and upon whom will descend an lasting punishment." (11:38-39). He kept building. The ark was built. The Quran describes its size: it was a great ship, large enough to hold the believers, a pair of every kind of animal, and supplies for a long journey.',
                'When the construction was finished, the sign came. The Quran describes the moment: "Until when Our command came and the oven overflowed, We said: Load upon the ship of every [creature] two mates and your family - except for those upon whom the decree has been pronounced - and those who believed." (11:40). The "oven overflowing" was the sign: water began to gush forth from the earth, and the sky began to pour rain. The flood had begun.',
                'The flood itself is described in terrifying terms. The Quran says: "And the heaven opened its gates, and the mountains erupted in springs. And the waters met for a matter already decreed." (54:11-12). The water rose above the mountains. The ark floated. Nuh\'s own son, who had not believed, was separated from his father. Nuh called to him: "O my son, come aboard with us and be not with the disbelievers." (11:42). The son replied: "I will take refuge on a mountain to protect me from the water." (11:43). Nuh said: "There is no protector today from the decree of Allah, except for whom He gives mercy." (11:43). The son drowned. Nuh wept. The Quran records his grief: "And Noah called to his Lord and said: My Lord, indeed my son is of my family, and indeed Your promise is true." (11:45). Allah replied: "Indeed, he is not of your family. Indeed, his work is unrighteous. Do not ask Me about that of which you have no knowledge. I admonish you, lest you be among the ignorant." (11:46).',
                'This exchange is one of the most heartbreaking in the entire Quran. Nuh, a prophet, was told that his own son was not of his family - meaning not of the believers. The bond of faith is stronger than the bond of blood. A prophet\'s son, if he disbelieves, is not saved by his father\'s prophethood. The lesson is a hard one, but it is true: each soul is responsible for itself. No parent can save a child who refuses to believe. No child can save a parent who refuses to believe. The relationship with Allah is individual.',
                'The flood ended. The ark came to rest on Mount Judi (the Quran says: "And it came to rest on Judi," 11:44). The water receded. Nuh and his followers disembarked. The Quran records the final word: "It was said: O Noah, disembark in security from Us and blessings upon you and upon nations [descending] from those with you." (11:48). A new humanity began. The world had been washed clean.',
                'The lessons of Nuh\'s story are many. The first is patience. Nuh preached for 950 years. The second is consistency. He did not change his message. The third is faith in action. He built an ark in the desert because Allah told him to. The fourth is the reality of divine justice. The corrupt are eventually removed. The fifth is the primacy of faith over blood. The sixth is hope. Even after the destruction, there is a new beginning. May Allah make us the inheritors of Nuh\'s patience and the beneficiaries of his du\'a.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Ibrahim: The Friend of Allah',
            excerpt: 'A young man who smashed the idols of his people and was thrown into a fire by his own father. Allah cooled the fire for him. He built the Kaaba with his son. He is the father of the prophets, the friend of Allah, the model of tawheed.',
            date: '2026-09-08',
            icon: 'fa-fire',
            body: [
                'Ibrahim (Abraham, peace be upon him) is called Khalilullah, the Friend of Allah. He is the second father of the prophets - every prophet after him, including the final prophet Muhammad (PBUH), is from his lineage. His story is told in several surahs, particularly Surah Ibrahim (14), Surah Maryam (19:41-50), Surah Al-Anbiya (21:51-70), and Surah As-Saffat (37:83-113).',
                'Ibrahim was born in a society of idolatry. His own father, Aazar, was a maker and seller of idols. The society worshipped statues of stone and wood. The king, Nimrod, claimed divinity for himself. The whole world Ibrahim knew was one of false worship.',
                'From an early age, Ibrahim questioned. He looked at the stars, the moon, and the sun, and recognised that they were created, not creators. The Quran records his reflections: "When night covered him, he saw a star. He said: This is my lord. But when it set, he said: I do not like those that set." (6:76). He looked at the moon: "When he saw the moon rising, he said: This is my lord. But when it set, he said: Unless my Lord guides me, I will surely be among the astray." (6:77). He looked at the sun: "When he saw the sun rising, he said: This is my lord; this is greater. But when it set, he said: O my people, indeed I am free from what you associate with Allah." (6:78).',
                'This is one of the most beautiful passages in the Quran. Ibrahim did not argue from doctrine. He argued from observation. He looked at the world, used his reason, and arrived at tawheed. The Quran calls this "the nature of Ibrahim" - the upright nature (hanif). Ibrahim was not a Jew, not a Christian, not a pagan. He was a Muslim, a submitter to Allah alone.',
                'Ibrahim confronted his people. He started with his own father, gently: "O my father, why do you worship that which does not hear and does not see and will not benefit you at all?" (19:42). His father rejected him and threatened to stone him. Ibrahim said: "Peace be upon you. I will ask forgiveness for you from my Lord. Indeed, He is ever gracious to me." (19:47). Even in rejection, Ibrahim was respectful to his father. He did not return harshness with harshness. He left his father, but kept his promise to pray for him.',
                'Ibrahim then confronted his society. The famous story of the idols is told in Surah Al-Anbiya: Ibrahim waited until the city was celebrating a festival outside the city, then entered the temple where the idols were kept. He broke all of them except the largest, and placed the axe in its hands. When the people returned and saw the destruction, they were furious. They brought Ibrahim to trial. They said: "Have you done this to our gods, O Ibrahim?" (21:62). Ibrahim replied: "Rather, this - the largest of them - did it. So ask them, if they can speak." (21:63). The people were stunned. The Quran records: "So they turned to themselves and said: Indeed, you are the wrongdoers." (21:64). They admitted, for a moment, the absurdity of worshipping statues that could not even defend themselves.',
                'But the moment passed. They said: "You have already known that these do not speak." (21:65). Ibrahim delivered the final line: "Then do you worship instead of Allah that which does not benefit you at all or harm you? Fie upon you and upon what you worship besides Allah. Will you not use reason?" (21:66-67). The people, unable to refute him, decided to burn him. The Quran records: "They said: Burn him and support your gods, if you are to act." (21:68).',
                'Nimrod ordered a huge fire to be built. The fire was so large that, according to a famous report, the heat alone killed those who threw wood into it. They built a catapult to throw Ibrahim into the fire from a distance, because no one could approach it. Ibrahim was shackled. The fire was lit. He was launched into it.',
                'In mid-air, Jibril (Gabriel) appeared to Ibrahim and said: "O Ibrahim, do you have any need?" Ibrahim said: "From you, no. From Allah, yes." This is the moment of the Prophet\'s complete reliance on Allah. He did not ask the angel. He asked Allah. Allah, in His mercy, revealed to the fire: "O fire, be cool and safe for Ibrahim." (21:69). The fire was cooled. It did not burn him. It did not harm him. The chains fell off. Ibrahim walked out of the fire unharmed, while the fire still burned around him.',
                'This story is one of the most powerful in the entire Quran. It is not just a story of a miracle. It is a story of complete submission. Ibrahim did not ask to be saved from the fire. He trusted Allah completely. Whatever Allah decided, that was good. Allah decided to save him, and the fire itself became a garden.',
                'After the fire, Ibrahim migrated. He left his people, his family, his homeland, and travelled to the Levant, then to Egypt, then to Makkah. With his son Ismail, he built the Kaaba. The Quran records: "And when Ibrahim was raising the foundations of the House and Ismail: Our Lord, accept it from us. Indeed, You are the Hearing, the Knowing." (2:127). Even as they built the first house of worship on earth, they were afraid it would not be accepted. Their humility was the basis of their acceptance.',
                'Ibrahim was tested many times. The greatest test was the command to sacrifice his son Ismail. The Quran records: "And when he reached the age of exertion with him, he said: O my son, indeed I have seen in a dream that I must sacrifice you. So see what you think." (37:102). Ismail, who was a child, replied: "O my father, do as you are commanded. You will find me, if Allah wills, of the steadfast." (37:102). Father and son submitted together. As Ibrahim prepared to do the sacrifice, Allah called to him: "O Ibrahim, you have fulfilled the vision." (37:104-105). A ram was provided in place of Ismail. The sacrifice was of the will, not of the body. The test was about submission, and Ibrahim and Ismail passed it.',
                'The lessons of Ibrahim\'s story are the foundation of Islam itself. The first lesson is tawheed: the worship of Allah alone, arrived at by reason and confirmed by revelation. The second lesson is courage: Ibrahim challenged his entire society, his father, and the king, with nothing but the truth. The third lesson is trust: he did not ask to be saved from the fire, he trusted Allah completely. The fourth lesson is migration: he left everything familiar for the sake of Allah. The fifth lesson is the building of the Kaaba: the visible centre of tawheed on earth. The sixth lesson is the test of sacrifice: the willingness to give up what you love most for the sake of Allah. May Allah make us the inheritors of Ibrahim\'s faith, his courage, and his trust.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Musa and the Parting of the Sea',
            excerpt: 'A prophet raised in the palace of the tyrant who killed his people. He returned to confront him, led his people out of slavery, and saw the sea split open. The story of Musa is the most frequently told story in the Quran.',
            date: '2026-09-09',
            icon: 'fa-water',
            body: [
                'Musa (Moses, peace be upon him) is the prophet whose story is told most often in the Quran. His name appears 136 times, and his story is recounted in dozens of surahs. Allah says to the Prophet Muhammad (PBUH): "And We relate to you the best of stories in what We have revealed to you of the Quran, even though before it you were among the unaware." (12:3). The story of Musa is one of those best stories.',
                'The story begins with the oppression of Banu Isra\'il in Egypt. Pharaoh (Fir\'awn), the tyrant king, had a dream that a child from Banu Isra\'il would overthrow him. In response, he ordered the killing of every male child born to Banu Isra\'il. The Quran records: "And We inspired to the mother of Musa: Suckle him. But when you fear for him, cast him into the river and do not fear and do not grieve. Indeed, We will return him to you and will make him one of the messengers." (28:7).',
                'Musa\'s mother, in a state of trust that defies imagination, placed her infant in a basket and set it in the river. The river carried the basket to the palace of Pharaoh. Pharaoh\'s wife, Asiya, found the baby and fell in love with him. She convinced Pharaoh to keep the child. The Quran records: "And the wife of Pharaoh said: A comfort of the eye for me and for you. Do not kill him. Perhaps he will benefit us, or we will adopt him as a son." (28:9). The very tyrant who ordered the killing of male children was now raising the very child who would defeat him.',
                'Musa grew up in the palace. He had the best education, the best food, the best clothes, the best status. But his heart was with his people. The Quran records an incident: "And he entered the city at a time of inattention by its people. He found there two men fighting, one from his faction and one from his enemy. The one from his faction called for help against the one from his enemy. So Musa struck him with his fist and killed him. He said: This is from the work of Satan. Indeed, he is a manifest, misleading enemy." (28:15). Musa had killed a man, by accident, in defence of his fellow Israelite.',
                'The next day, the man Musa had helped came to him again, asking for help in another fight. Musa, frightened, said: "Indeed, you are an evident, contentious person." (28:18). The Israelite, in fear, told the Egyptians what Musa had done. The Quran records: "And a man came from the farthest end of the city, running. He said: O Musa, indeed the eminent ones are consulting to kill you, so leave. Indeed, I am to you a sincere advisor." (28:20). Musa fled Egypt immediately.',
                'He travelled to Madyan, where he met his future wife, married, and lived for ten years as a shepherd. After ten years, he set out to return to Egypt with his family. On the way, he saw a fire on a mountain. He said: "I will bring you from there some information, or a burning brand, that you may warm yourselves." (28:29). When he approached, Allah called to him: "O Musa, indeed I am Allah, the Lord of the worlds." (28:30). Allah gave him two signs: his staff, which would turn into a snake, and his hand, which would become white when he drew it from his garment. Allah commanded him to go to Pharaoh and call him to Allah.',
                'Musa was afraid. He asked Allah to send his brother Harun (Aaron) with him. Allah agreed. Musa and Harun went to Pharaoh. The Quran records their conversation: "And We sent Musa with Our signs and a clear authority to Pharaoh and his establishment. They said, when they came to him: Indeed, we are the messengers of your Lord, so send with us the Children of Israel and do not torment them." (20:47). Pharaoh rejected them. He mocked Musa. He reminded Musa of his upbringing in the palace. He called Musa ungrateful.',
                'The contest escalated. Pharaoh summoned his magicians. The Quran records the day of the contest: the magicians threw their ropes and staffs, and they appeared to be snakes. Musa was afraid, but Allah said to him: "Do not fear. Indeed, you are higher." (20:68). Musa threw his staff, and it swallowed the magicians\' snakes. The magicians, realising they had seen a real miracle, fell down in prostration. They said: "We have believed in the Lord of the worlds, the Lord of Musa and Harun." (7:121-122). Pharaoh, furious, threatened to crucify them. They replied: "Indeed, we are returning to our Lord." (7:125). They accepted death rather than return to disbelief.',
                'Pharaoh refused to believe. He increased his persecution. Allah sent a series of signs: the flood, the locusts, the lice, the frogs, the blood. Each time Pharaoh promised to believe if the sign was removed, but each time he broke his promise after the sign was removed. Finally, Allah commanded Musa to lead Banu Isra\'il out of Egypt at night.',
                'Pharaoh, learning of their departure, led his army in pursuit. The Quran records the moment of crisis: "And when the two companies saw one another, the companions of Musa said: Indeed, we are to be overtaken. Musa said: No, indeed, my Lord is with me. He will guide me." (26:61-62). The Red Sea was in front of them, and Pharaoh\'s army was behind them. The companions of Musa panicked. Musa, however, was calm. He had been promised by Allah.',
                'Allah commanded Musa to strike the sea with his staff. The Quran records: "Then We inspired to Musa: Strike with your staff the sea, and it parted, and each portion was like a great towering mountain." (26:63). The sea split into two walls of water, with a dry path between them. Musa and his people crossed. Pharaoh and his army followed. When the last of Musa\'s people had crossed and Pharaoh\'s army was in the middle of the sea, Allah commanded the water to return. The water crashed down on Pharaoh and his army. They drowned.',
                'The Quran records Pharaoh\'s last moment: "Until when drowning overtook him, he said: I believe that there is no deity except that in whom the Children of Israel believe, and I am of the Muslims. Now? And you had disobeyed Him before and were of the corrupters." (10:90-91). Pharaoh\'s last-minute belief was not accepted - it was the belief of one who has seen the certainty with his own eyes. The Quran says: "So today We will save you in body, that you may be a sign for those who come after you." (10:92). Pharaoh\'s body was preserved as a sign. And indeed, the mummy of Pharaoh (likely Ramesses II or Merneptah, depending on the identification) was discovered in the 19th century and is now in a museum in Cairo - a sign, as the Quran said, for those who come after.',
                'The lessons of Musa\'s story are many. The first lesson is that Allah\'s plans are hidden. The tyrant who ordered the killing of male children ended up raising the very child who would defeat him. The second lesson is the power of trust. When Musa was caught between the sea and the army, he said: "No, indeed, my Lord is with me." That is the trust of a prophet. The third lesson is the fate of tyrants. Pharaoh, the most powerful man of his time, drowned in the very sea that he pursued Musa into. The fourth lesson is that the truth, when it comes, requires a response. The magicians, when they saw the truth, believed immediately, even though it meant their deaths. The fifth lesson is that Allah preserves His signs. The body of Pharaoh, preserved for over three thousand years, is a sign that the Quran said would exist. May Allah make us among those who see the signs and believe.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Maryam and the Birth of Isa',
            excerpt: 'A young woman who guarded her chastity, chosen by Allah above all women, who gave birth to a prophet without a father. Her story is one of purity, trust, and divine miracles. The Quran devotes an entire surah to her.',
            date: '2026-09-10',
            icon: 'fa-star',
            body: [
                'Maryam (Mary, may Allah be pleased with her) is one of the four greatest women in Islamic tradition, and the only woman mentioned by name in the Quran. An entire surah is named after her (Surah Maryam, 19), and she is mentioned in many other places. The Quran calls her "chosen above the women of the worlds" (3:42). She is the mother of Isa (Jesus, peace be upon him), one of the five greatest prophets.',
                'Maryam was born into a devout family. Her father was Imran, a scholar of Banu Isra\'il. Her mother, Hannah, had been unable to have children for years. When she finally became pregnant, she vowed to dedicate her child to the service of Allah. She expected a boy, but Allah gave her a girl. The Quran records: "Then when she delivered her, she said: My Lord, I have delivered a female. And Allah was most knowing of what she delivered. And the male is not like the female. And I have named her Maryam, and I seek refuge for her in You and for her descendants from Satan, the expelled." (3:36).',
                'Maryam was placed in the care of her uncle, Zakariya (Zechariah, peace be upon him), who was himself a prophet. Zakariya raised her in the masjid. She was devoted to worship from a young age. The Quran records a beautiful sign of her status: "Every time Zakariya entered upon her in the prayer chamber, he found with her provision. He said: O Maryam, from where is this coming to you? She said: It is from Allah. Indeed, Allah provides for whom He wills without account." (3:37). She was being fed miraculously, a sign of her special status with Allah.',
                'Years passed. Maryam grew up and remained devoted to worship. The Quran records the moment of the greatest miracle of her life: "And mention when the angels said: O Maryam, indeed Allah has chosen you and purified you and chosen you above the women of the worlds. O Maryam, devoutly submit to your Lord and prostrate and bow with those who bow." (3:42-43). She was chosen, purified, and elevated.',
                'The Quran continues: "And mention, O Muhammad, in the Book the story of Maryam, when she withdrew from her family to a place toward the east. And she took, in seclusion from them, a screen. Then We sent to her Our Spirit, and he represented himself to her as a well-proportioned man." (19:16-17). The "Spirit" here is the angel Jibril (Gabriel), who appeared to her in the form of a man. Maryam was frightened. The Quran records her words: "She said: Indeed, I seek refuge in the Most Merciful from you, if you should be fearing of Allah." (19:18). Her first response, even in fear, was to seek refuge in Allah. This is the response of a true believer.',
                'Jibril reassured her: "He said: I am only the messenger of your Lord to give you a pure boy." (19:19). Maryam, who had been a virgin and had guarded her chastity, was puzzled. The Quran records: "She said: How can I have a boy while no man has touched me and I have not been unchaste?" (19:20). Jibril replied: "He said: Thus it will be. Your Lord says: It is easy for Me, and We will make him a sign to the people and a mercy from Us. And it is a matter already decreed." (19:21).',
                'Maryam conceived Isa by the direct command of Allah. No father, no husband, no biological process. Just the word "Be" (kun), and he was. The Quran describes the pregnancy: "So she conceived him, and she withdrew with him to a remote place." (19:22). She left her family, went to a distant place (Bethlehem, according to tradition), and prepared to give birth alone.',
                'The Quran describes the labour in detail: "And the pains of childbirth drove her to the trunk of a palm tree. She said: Oh, I wish I had died before this and was in oblivion, forgotten." (19:23). The pain was so great that Maryam, the chosen one, wished for death. This is one of the most human moments in the Quran. Even the greatest of people have moments of despair. Even the chosen can feel abandoned. The Quran does not hide this - it shows us Maryam at her lowest, so that we know that Allah does not abandon His servants in their lowest moments.',
                'A voice called to her from beneath: "Do not grieve. Your Lord has provided beneath you a stream. And shake toward you the trunk of the palm tree. It will drop upon you ripe, fresh dates. So eat and drink and be contented." (19:24-26). The miracle continued: a stream appeared beneath her, and the dry palm tree suddenly bore ripe dates. She was not abandoned. She was provided for. The despair was the moment before the provision.',
                'Maryam returned to her people with the baby Isa. The Quran records their reaction: "Then she brought him to her people, carrying him. They said: O Maryam, you have certainly done a thing unprecedented. O sister of Harun, your father was not a man of evil, nor was your mother unchaste." (19:27-28). Her people, who knew her as a devout and pure woman, accused her of the worst thing they could imagine. Maryam, following the instruction she had received from Allah, did not speak. She pointed to the baby. They said, in mockery: "How can we speak to one who is in the cradle, a child?" (19:29).',
                'And then Isa, the infant, spoke. The Quran records: "Isa said: Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet. And He has made me blessed wherever I am, and has enjoined upon me prayer and zakah as long as I remain alive. And made me dutiful to my mother, and He has not made me a wretched tyrant. And peace is on me the day I was born and the day I will die and the day I will be raised alive." (19:30-33). A newborn baby, speaking from the cradle, defending his mother\'s honour and declaring his prophethood.',
                'The story of Maryam is, in many ways, the story of purity under pressure. She was chosen from before her birth. She was raised in devotion. She was tested with a miraculous pregnancy that exposed her to accusation and shame. She was supported by Allah at every moment of her trial. And she was vindicated by a miracle that her accusers could not deny.',
                'The lessons of her story are many. The first lesson is the dignity of women in Islam. Maryam is honoured in the Quran more than any other woman. Her story is a refutation of the claim that Islam does not honour women. The second lesson is the power of trust. Maryam trusted Allah completely, even when she did not understand what was happening to her. The third lesson is the value of purity. She guarded her chastity and was elevated. The fourth lesson is that Allah provides in the darkest moments. The dates and the stream appeared when she was at her lowest. The fifth lesson is that the truth will be revealed, even if the whole world accuses you. Isa spoke from the cradle, and the accusation ended.',
                'Maryam is a model for every Muslim, male and female. She is the model of devotion, trust, purity, patience, and dignity. The Quran calls her "chosen above the women of the worlds" - but the lessons of her life are universal. May Allah make us among those who follow her example, who trust Allah in our darkest moments, and who are vindicated by His mercy.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Abu Bakr: The First Caliph',
            excerpt: 'The first man to believe in the Prophet (PBUH). His wealth, his influence, his tears, and his wisdom sustained the early Muslim community. He was the Prophet\'s companion in the cave, his father-in-law, and his first successor. The Prophet said: "If I were to take a close friend, it would be Abu Bakr."',
            date: '2026-09-11',
            icon: 'fa-user-tie',
            body: [
                'Abu Bakr as-Siddiq (may Allah be pleased with him) was the first man to believe in the Prophet Muhammad (PBUH). He was the Prophet\'s closest companion, his companion in the cave on the night of the Hijrah, his father-in-law, and the first caliph after his death. The Prophet (PBUH) said: "If I were to take a close friend (khalil) from my nation, I would take Abu Bakr. But your companion (the Prophet himself) is the close friend of Allah." (Bukhari and Muslim).',
                'Abu Bakr was born in Makkah in 573 CE, two years before the Prophet (PBUH). His name before Islam was Abd al-Kaab, "servant of the Kaaba." The Prophet (PBUH) gave him the name Abdullah, "servant of Allah," after Islam. He was a wealthy merchant, well-respected in Makkah, known for his knowledge of genealogy, his generosity, and his gentle character. He was the kind of person everyone went to for advice.',
                'When the Prophet (PBUH) received the first revelation, Abu Bakr was the first man he told. Abu Bakr did not hesitate. He did not ask for proof. He did not doubt. He simply said: "I testify that you are the Messenger of Allah." For this immediate belief, he was given the title "as-Siddiq" - the truthful, the one who believes without hesitation. The Prophet (PBUH) said: "Allah sent me to you, and you said: \'You have lied.\' But Abu Bakr said: \'He has spoken the truth.\' He gave me his support and his wealth. So he is the brother of my Messenger-ship and my companion in the cave."',
                'Abu Bakr\'s acceptance of Islam had a ripple effect. He was the first of his circle to believe, and he immediately began to invite others. Through his invitation, some of the most prominent companions came to Islam: Uthman ibn Affan, Zubayr ibn al-Awwam, Abdur-Rahman ibn Awf, Sa\'d ibn Abi Waqqas, and Talha ibn Ubaydullah. These were the "Pious Predecessors" (as-sabiqun al-awwalun) mentioned in the Quran. Abu Bakr was their gateway.',
                'Abu Bakr used his wealth to free Muslim slaves. Bilal, the first muezzin, was a slave who had been tortured by his master for believing in Islam. Abu Bakr bought Bilal and freed him. He did the same for many others: Amir ibn Fuhayra, Abu Fakihah, Umm Ubays, and others. When his father asked him why he was spending his wealth on freeing weak slaves, Abu Bakr replied: "I do it for the sake of Allah." The Quran revealed a verse about him: "And among the people is he who spends his wealth for the sake of Allah." (2:262, in the context of those who give in His cause).',
                'When the persecution in Makkah intensified, Abu Bakr wept for the suffering of the Muslims. He tried to migrate to Abyssinia, but on the way, he met a tribal leader who convinced him to return to Makkah under his protection. He remained in Makkah, enduring the boycott, the social isolation, and the danger, alongside the Prophet (PBUH).',
                'The night of the Hijrah, when the Prophet (PBUH) prepared to leave Makkah for Madinah, Abu Bakr was his companion. The Quran records this journey: "When they were in the cave, he said to his companion: Do not grieve, indeed Allah is with us." (9:40). The "he" is the Prophet. The "companion" is Abu Bakr. Abu Bakr was terrified, not for himself, but for the Prophet. He used his body to shield the Prophet from a snake that emerged from a hole in the cave. He wept for fear that the Prophet would be harmed. The Prophet reassured him: "Do not grieve, indeed Allah is with us."',
                'In Madinah, Abu Bakr continued his service. He was paired with the Prophet in the brotherhood established between the Makkans and the Madinans. He was present at every major battle: Badr, Uhud, the Trench, Hudaybiyyah, Khaybar, the conquest of Makkah, Hunayn, and Tabuk. At Tabuk, when the army was preparing for the most difficult campaign, Abu Bakr brought all his wealth. The Prophet (PBUH) asked: "What have you left for your family?" Abu Bakr replied: "I have left for them Allah and His Messenger." (Abu Dawud). Umar, who had brought half his wealth, said: "I could never outdo Abu Bakr."',
                'When the Prophet (PBUH) was dying, he appointed Abu Bakr to lead the salah. Aisha (may Allah be pleased with her) said: "When the Prophet\'s illness became severe, he said: \'Tell Abu Bakr to lead the people in prayer.\' I said: \'O Messenger of Allah, Abu Bakr is a soft-hearted man, and he will weep if he stands in your place.\' He said: \'Tell him to lead them. You are like the companions of Yusuf.\'" (Bukhari). The Prophet insisted on Abu Bakr, even when Aisha suggested others. This was his way of indicating his successor.',
                'After the Prophet\'s death, the Muslims gathered at Saqifah Banu Sa\'idah. There was disagreement about who should lead the community. Some of the Ansar (Madinans) argued that they should lead, since they had hosted the Muslims. Umar ibn al-Khattab, in a famous speech, said: "Who among you would be satisfied to leave Abu Bakr, the second of two in the cave, the one whom Allah mentioned in His Book? Stretch forth your hand, Abu Bakr." The Muslims pledged their allegiance to Abu Bakr. He became the first caliph.',
                'Abu Bakr\'s first speech as caliph is one of the most famous in Islamic history. He said: "O people, I have been given authority over you, but I am not the best of you. If I do well, help me. If I do wrong, correct me. Truth is a trust, and falsehood is a betrayal. The weak among you is strong to me until I get his right for him, God willing. And the strong among you is weak to me until I take the right from him, God willing. No people abandon striving in the way of Allah except that Allah puts them to shame. No immorality appears among a people except that Allah puts them to trial. Obey me as long as I obey Allah and His Messenger. If I disobey Allah and His Messenger, then obedience to me is not incumbent upon you."',
                'Abu Bakr\'s caliphate lasted only two years (632-634 CE), but it was decisive. He faced the apostasy wars (Ridda Wars), in which many tribes that had accepted Islam during the Prophet\'s later years renounced it after his death, some following false prophets. Abu Bakr, against the advice of some companions, insisted on fighting them. He said: "By Allah, even if a single hair of a Muslim is harmed, I will fight." His military commander, Khalid ibn al-Walid, was sent to subdue the apostates. The wars were brutal but successful. Islam remained unified.',
                'Abu Bakr also began the compilation of the Quran. During his caliphate, many of the huffadh (those who had memorised the entire Quran) were killed in the apostasy wars. Umar advised Abu Bakr to compile the Quran into a single written volume. Abu Bakr was initially hesitant, since the Prophet had not done it. Umar convinced him. Abu Bakr appointed Zayd ibn Thabit, a young companion who had been one of the Prophet\'s scribes, to oversee the compilation. The result was the first written copy of the entire Quran, which became the basis for all later copies.',
                'Abu Bakr died in 634 CE, at the age of 63, the same age as the Prophet at his death. He was buried beside the Prophet in Aisha\'s house. His last words, according to reports, were: "O Allah, let me die a Muslim and join me with the righteous." He had spent his entire wealth on Islam, leaving nothing for his family except a small plot of land and a slave. He had served as caliph for two years, during which he had stabilised the community after the Prophet\'s death, suppressed the apostasy, and begun the compilation of the Quran.',
                'The Prophet (PBUH) said about Abu Bakr: "There is no one in whose debt I have a greater favour that I have not repaid, except Abu Bakr. He has done for me what no one else has done. Allah will repay him on the Day of Resurrection. No wealth has benefited me as much as the wealth of Abu Bakr." (Tirmidhi). The Prophet also said: "Abu Bakr will be the first of my nation to enter Paradise." (Tirmidhi). May Allah be pleased with Abu Bakr, the first of the caliphs, the truthful, the friend of the Messenger of Allah.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Umar ibn al-Khattab: The Just',
            excerpt: 'A powerful man who went from being the Prophet\'s fiercest enemy to his most steadfast companion. He ruled an empire stretching from Persia to Egypt, walking the streets at night to check on his people. The Prophet said: "If there were to be a prophet after me, it would be Umar."',
            date: '2026-09-11',
            icon: 'fa-scale-balanced',
            body: [
                'Umar ibn al-Khattab (may Allah be pleased with him) was the second caliph of Islam and one of the most powerful figures in Islamic history. His reign (634-644 CE) saw the rapid expansion of the Islamic state into Persia, Egypt, and the Levant. He was known for his justice, his piety, his courage, and his humility. The Prophet (PBUH) said: "If there were to be a prophet after me, it would be Umar ibn al-Khattab." (Tirmidhi).',
                'Before Islam, Umar was one of the fiercest enemies of the Muslims. He was a young man of great physical strength, a wrestler, a warrior, and a man of intense loyalty to the religion of his forefathers. When the Prophet (PBUH) began preaching, Umar was among those who wanted to kill him. He was known for his temper and his readiness to use violence.',
                'The story of Umar\'s conversion is one of the most famous in Islamic history. Umar set out one day with the intention of killing the Prophet (PBUH). On the way, he met a man who told him: "Why do you not look after your own family? Your sister and her husband have become Muslims." Umar was furious. He went to his sister Fatima\'s house. He could hear them reading the Quran. He burst in, struck his sister (drawing blood), and demanded the scripture they were reading. His sister, despite being struck, said: "You are unclean, and only the clean can touch it." Umar was stunned by her courage. He asked for the scripture. It was a copy of Surah Ta-Ha.',
                'Umar read the verses: "Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance." (20:14). As he read, his face changed. He wept. He said: "How beautiful is this!" He went immediately to the Prophet (PBUH), still carrying his sword, and accepted Islam. The Muslims, who had been hiding from him, came out. Their joy was so great that the sound of their takbir (saying "Allahu Akbar") was heard throughout Makkah. Umar\'s conversion gave the Muslims a strength they had not had before.',
                'After Islam, Umar\'s intensity was redirected. He became one of the Prophet\'s closest companions, his chief advisor, and one of his most trusted military leaders. He was present at every major battle: Badr, Uhud, the Trench, Hudaybiyyah, Khaybar, the conquest of Makkah, Hunayn, and Tabuk. The Prophet (PBUH) gave him the title "al-Faruq" - the one who distinguishes truth from falsehood.',
                'After Abu Bakr\'s death in 634 CE, Umar was appointed the second caliph. The appointment was made on Abu Bakr\'s deathbed, and the Muslims pledged their allegiance. Umar was hesitant at first, but he accepted. He said: "I am not the caliph. I am the caliph of the caliph of the Messenger of Allah." His humility was genuine, not staged.',
                'As caliph, Umar was a model of justice. He is said to have walked the streets of Madinah at night, in disguise, to check on his people. There is a famous story: Umar was walking at night with his servant Aslam. They saw a fire in the distance. They approached and found a woman cooking something in a pot, with children crying around her. Umar asked what was wrong. The woman said: "My children are hungry, and I am cooking water with stones to calm them until they fall asleep. Allah will judge between us and Umar." Umar, hearing this, was devastated. He went immediately to the treasury, loaded a sack of flour and other food on his own back, and carried it back to the woman. Aslam offered to carry it. Umar said: "Will you carry my burden for me on the Day of Judgement?" He stayed and cooked for them, watching until the children fell asleep.',
                'This story is not a single incident. Umar was known for many such acts. He would not let his family eat better than the poorest of his people. During a famine year, he refused to eat anything but the simplest food, saying: "How can I enjoy food when the people are hungry?" His face was gaunt, his clothes were patched, his walk was bent with the weight of his responsibility. He said: "If a goat trips on the road in Iraq, I fear that Allah will ask me: \'Why did you not pave the road for her, O Umar?\'"',
                'Umar\'s conquests are recorded in detail. During his caliphate, the Muslim armies defeated the Persian Sassanid Empire and took control of the Levant and Egypt from the Byzantine Empire. The battles of Qadisiyyah (636 CE) and Yarmouk (636 CE) were decisive. The Muslim armies, vastly outnumbered in both cases, won through a combination of faith, strategy, and courage. Umar, in Madinah, directed the campaigns through letters and through his commanders on the ground.',
                'Despite his vast empire, Umar did not live in a palace. He lived in a simple house, wore simple clothes, and ate simple food. He established the Islamic calendar (the Hijri calendar, dating from the year of the Hijrah). He established the system of qadis (judges) in the provinces. He established the diwan (register) for the distribution of stipends to soldiers and families. He expanded the Masjid al-Haram in Makkah and the Masjid an-Nabawi in Madinah. He was the first to be called "Amir al-Mu\'minin" (Commander of the Faithful).',
                'One of Umar\'s most famous rulings was the establishment of the Islamic judiciary. He appointed judges in every major city and gave them independence. He said: "Do not let the fear of anyone prevent you from judging by the Book of Allah." When a case came before him, he would not let his position affect the ruling. There is a famous story: a man came to Umar with a complaint against Umar\'s son, Ubaydullah. Ubaydullah had killed the man\'s father in a dispute during the conquest of Persia (believing the father had poisoned the Muslim commander). Umar ruled against his own son, ordering him to pay blood money and be executed if the family chose. The family ultimately chose to forgive, but the ruling stood.',
                'Umar was assassinated in 644 CE by a Persian slave named Abu Lu\'lu\'ah, who stabbed him six times while he was leading the Fajr prayer. Umar, despite his wounds, grabbed Abu Lu\'lu\'ah, then continued leading the prayer. He completed the salah, then collapsed. As he lay dying, he asked: "Did I die as a Muslim?" When told yes, he praised Allah. He asked who had killed him. When told it was a Persian slave, he said: "Praise be to Allah, who did not make my death at the hands of a man who had prostrated to Allah once." He was buried beside the Prophet and Abu Bakr.',
                'In his last moments, Umar appointed a council of six companions to choose the next caliph. He did not appoint his own son, knowing that his son was not suited. He said: "If I appoint a man, the one before me (Abu Bakr) appointed a man. If I do not appoint a man, the Messenger of Allah did not appoint a man. So consult, and let there be no disagreement." The council chose Uthman ibn Affan, the third caliph.',
                'The Prophet (PBUH) said about Umar: "While I was sleeping, I saw a cup of milk being given to me. I drank until I was satisfied, and I gave the rest to Umar. They said: What does this mean, O Messenger of Allah? He said: Knowledge." (Bukhari). The Prophet also said: "Ibn al-Khattab is like a strong fort for Islam against falsehood." (Tirmidhi). And: "Truth flows from the tongue of Umar and the heart of Umar." Umar was the gatekeeper of truth, the strong fort of Islam, the just ruler who walked at night so his people could sleep in peace.',
                'Umar\'s legacy is the standard by which every Muslim ruler has been measured since. His justice, his humility, his courage, his devotion to the Quran and the sunnah, his care for the poor, and his unflinching commitment to the truth have made him the model of the ideal Islamic leader for fourteen centuries. May Allah be pleased with Umar, the second of the Rightly-Guided Caliphs, the just ruler, the standard of Islam.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Pharaoh: The Tyrant Who Claimed Divinity',
            excerpt: 'The most powerful king of his time, who claimed to be God, who killed the male children of Banu Isra\'il, who was drowned by Allah in the very sea he pursued Musa into. His body was preserved as a sign for all generations. The Quran warns us about his arrogance.',
            date: '2026-09-12',
            icon: 'fa-crown',
            body: [
                'Pharaoh (Fir\'awn in Arabic) is the name given in the Quran to the king of Egypt at the time of Musa (peace be upon him). He is one of the most frequently mentioned figures in the Quran, and his story is one of the most detailed. He is the archetype of the tyrant, the one who claimed divinity, the one who persecuted his own people, and the one whose destruction was a sign for all of humanity.',
                'The Quran records Pharaoh\'s claim to divinity: "And Pharaoh said: O eminent ones, I have not known you to have a god other than me." (28:38). And again: "Pharaoh said: I am your most exalted lord." (79:24). This is the height of arrogance - a human being, made of flesh and bone, claiming to be the god of his people. The Quran records another famous line: "Pharaoh said: O Haman, build for me a tower that I may reach the pathways - the pathways of the heavens - and look at the god of Musa. I surely think he is a liar." (40:36-37). Even as he claimed divinity, he wanted to verify Musa\'s god. His claim was a pretence; his real state was confusion.',
                'Pharaoh\'s tyranny was not just religious. It was economic and physical. The Quran says: "Indeed, Pharaoh exalted himself in the land and made its people into factions, oppressing a group among them, slaughtering their sons and keeping their females alive. Indeed, he was of the corrupters." (28:4). The killing of the male children of Banu Isra\'il was a systematic policy, designed to prevent the rise of a saviour. It was genocide, directed at one ethnic group, sustained over decades.',
                'Pharaoh had a system. He had advisors (like Haman), he had magicians, he had a massive army, he had control of the economy. He used all of these to maintain his power. The Quran records his manipulation: "Pharaoh said: I will not show you except what I see, and I will not guide you except to the way of right conduct." (40:29). He presented his own will as the only truth. His people, who depended on him for survival, had little choice but to obey.',
                'Pharaoh\'s wife, Asiya, was a believer. The Quran records: "And Allah presents an example of those who believed: the wife of Pharaoh, when she said: My Lord, build for me near You a house in Paradise, and save me from Pharaoh and his deeds, and save me from the wrongdoing people." (66:11). Asiya, married to the worst tyrant, kept her faith secret. She was tortured to death by Pharaoh, but she held on. The Prophet (PBUH) said: "The best of the women of Paradise are Khadijah bint Khuwaylid, Fatima bint Muhammad, Maryam bint Imran, and Asiya bint Muzahim, the wife of Pharaoh." (Ahmad). She is one of the four greatest women, despite being married to one of the worst men.',
                'Musa was raised in Pharaoh\'s own house, by his own wife, without his knowledge. The Quran records the irony: "And Pharaoh said: Shall I kill a boy while we have killed before? Indeed, you are one who does wrong." (28:19, referring to Pharaoh\'s accidental killing of an Egyptian man). The man Pharaoh feared was in his own house. The child he ordered killed was being raised by his own wife. The very agents of his destruction were placed by Allah under his own roof.',
                'The confrontation between Musa and Pharaoh is one of the most dramatic in the Quran. Musa, a former prince of Egypt, returns from exile with the message of Allah. He stands before Pharaoh, the most powerful man in the world, and says: "Send with us the Children of Israel, and do not torment them." (20:47). Pharaoh mocks him. He reminds Musa of his upbringing. He calls Musa ungrateful. He threatens him. The Quran records the dialogue in detail, showing Pharaoh\'s arrogance and Musa\'s patience.',
                'The day of the contest. Pharaoh summoned his best magicians. The magicians threw their ropes and staffs, and they appeared to be snakes. The Quran records: "And he inspired within Moses: Throw your staff. And at once it devoured what they falsified." (7:117). The magicians, realising they had seen a real miracle, fell down in prostration. They said: "We have believed in the Lord of the worlds, the Lord of Musa and Harun." (7:121-122). Pharaoh, furious, threatened to crucify them. They replied: "Indeed, we are returning to our Lord." (7:125). The magicians, who had been Pharaoh\'s instruments, became his most eloquent opponents.',
                'Pharaoh refused to believe. Allah sent a series of signs: the flood (a year of excessive rain that destroyed crops), the locusts (that ate everything green), the lice (that infested people and animals), the frogs (that were everywhere), and the blood (the Nile turned to blood). Each time, Pharaoh promised to believe if the sign was removed. Each time, when the sign was removed, he broke his promise. The Quran records: "But when the punishment was lifted from them, they broke their word." (43:50). This is the pattern of the tyrant - promises in distress, betrayal in relief.',
                'Finally, Allah commanded Musa to lead Banu Isra\'il out of Egypt at night. The Quran records: "So We took them out of the sea, when the dawn was breaking." (44:24). They left, and Pharaoh, learning of their departure, led his army in pursuit. He said to his army: "Indeed, these are a small band. Indeed, they are enraging us. And we are a cautious assembly." (26:54-56). He did not know that this small band was protected by Allah.',
                'The scene at the Red Sea. The Quran records: "And when the two companies saw one another, the companions of Musa said: Indeed, we are to be overtaken." (26:61). Musa\'s people panicked. They were caught between the sea and the army. Musa, however, was calm. He said: "No, indeed, my Lord is with me. He will guide me." (26:62). Allah commanded Musa to strike the sea with his staff. The sea split. The Quran describes: "And We inspired to Moses: Strike with your staff the sea, and it parted, and each portion was like a great towering mountain." (26:63). The Israelites crossed. Pharaoh, in his arrogance, followed. When his army was in the middle of the sea, Allah commanded the water to return. The water crashed down. The army drowned.',
                'The Quran records Pharaoh\'s last moment: "Until when drowning overtook him, he said: I believe that there is no deity except that in whom the Children of Israel believe, and I am of the Muslims. Now? And you had disobeyed Him before and were of the corrupters. So today We will save you in body, that you may be a sign for those who come after you. And indeed, many among the people are heedless of Our signs." (10:90-92). Pharaoh\'s last-minute belief was not accepted - it was the belief of desperation, not of sincerity. But his body was preserved, as the Quran said, as a sign.',
                'And indeed, the mummy of Pharaoh (likely Ramesses II or his successor Merneptah) was discovered in the 19th century in a tomb in the Valley of the Kings. It was examined by Egyptologists, including Maurice Bucaille, a French physician who later converted to Islam. He found that the mummy showed signs of death by drowning. The body, preserved for over three thousand years, is now in the Royal Mummies Room of the Egyptian Museum in Cairo. It is, as the Quran said, a sign for those who come after. The very tyrant who claimed divinity is now a corpse in a glass case, viewed by tourists - the ultimate humiliation.',
                'The lessons of Pharaoh\'s story are many. The first is the danger of arrogance. Pharaoh, the most powerful man of his time, was destroyed by his own arrogance. The second is the limit of power. Power, no matter how vast, cannot stand against Allah. The third is the fate of tyrants. They are all, eventually, destroyed - by Allah, by history, by their own people. The fourth is the preservation of signs. Pharaoh\'s body, preserved for over three thousand years, is a physical proof of the truth of the Quran. The fifth is the lesson of the believer in a tyrant\'s house. Asiya believed, despite being married to Pharaoh. The truth can be held even in the most corrupt of environments. The sixth is the lesson of patience. Musa was patient for years, and Allah gave him victory. The seventh is the warning: do not be like Pharaoh. Do not let power, wealth, or status make you arrogant. The tyrant\'s end is always the same - drowning in the very thing he pursued.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'Bilal: The First Muezzin',
            excerpt: 'An Abyssinian slave who refused to renounce Islam, tortured in the desert sun, bought and freed by Abu Bakr, chosen by the Prophet to give the first call to prayer. His voice, the Prophet said, "overtakes the voices of the muezzins."',
            date: '2026-09-12',
            icon: 'fa-microphone',
            body: [
                'Bilal ibn Rabah (may Allah be pleased with him) was an Abyssinian slave in Makkah who became one of the most beloved companions of the Prophet (PBUH). He was the first muezzin in Islam, the one whose voice first called the Muslims to prayer. His story is one of the most moving in Islamic history, a story of suffering, faith, and the dignity that Allah gives to those the world considers worthless.',
                'Bilal was owned by Umayyah ibn Khalaf, one of the fiercest enemies of the Prophet (PBUH). When Bilal accepted Islam, his master was furious. He tortured Bilal relentlessly. The most famous torture was in the heat of the day: Umayyah would have Bilal dragged to the desert outside Makkah, laid on his back in the blazing sun, and a heavy stone placed on his chest. He would say: "You will stay here until you die, or until you reject Muhammad and worship al-Lat and al-Uzza." Bilal, in his agony, would say only one word: "Ahad, Ahad" - One, One.',
                'Imagine the scene. The hottest part of the day. The sand so hot it would burn the skin. A heavy stone on the chest. The torturers standing over, demanding a single word of polytheism. And the slave, in unspeakable pain, refusing to give them the word. Not arguing. Not debating. Just repeating: Ahad. Ahad. One. One. This went on, day after day. Bilal would not break.',
                'News of Bilal\'s torture reached Abu Bakr. Abu Bakr went to Umayyah and offered to buy Bilal. Umayyah, who had been trying to break Bilal and failed, agreed to sell him. Abu Bakr paid a high price. Umayyah said: "I would have sold him for even one dirham." Abu Bakr replied: "I would have paid even a hundred." He freed Bilal immediately. The Prophet (PBUH) said about this: "Abu Bakr freed seven of the people who were tortured for the sake of Allah. Among them were Bilal and Amir ibn Fuhayrah." (Bukhari).',
                'After his freedom, Bilal attached himself to the Prophet (PBUH). He was one of the closest companions, present at every major event. He was with the Prophet in the cave on the night of the Hijrah (along with Abu Bakr and Amir ibn Fuhayrah, who acted as a decoy). He was at every battle. He was appointed as the first muezzin.',
                'The story of how Bilal became the muezzin is one of the most beautiful in the seerah. After the Muslims arrived in Madinah, the question arose of how to call the people to prayer. The Jews used a horn. The Christians used a bell. The Muslims wanted something distinct. Abdullah ibn Zayd, one of the companions, had a dream in which he saw a man carrying a bell. He asked the man to sell him the bell. The man said: "Shall I not teach you something better than this?" He then taught Abdullah the words of the adhan. Abdullah went to the Prophet (PBUH) and reported the dream. The Prophet (PBUH) said: "It is a true dream. Teach it to Bilal, for he has a more beautiful voice than you." (Abu Dawud). Bilal learned the words, climbed to the highest roof in Madinah, and gave the first adhan.',
                'The people of Madinah had never heard anything like it. The words, the rhythm, the voice - it was unlike anything they had known. The Christians and Jews who heard it were struck by its beauty. Umar ibn al-Khattab, who had not yet accepted Islam (or had just accepted), came out of his house with his clothes pulled up, saying: "I testify that there is no god but Allah, and that Muhammad is His Messenger." (Reported in various sources). The adhan itself was a form of da\'wah.',
                'The Prophet (PBUH) said about Bilal\'s voice: "The dwellers of the seven heavens have heard the voice of Bilal." (Ahmad). And in another narration: "Bilal\'s adhan in his lifetime overtook the voices of the muezzins." (Ahmad). The voice of a freed slave, calling out the oneness of Allah, was heard in the heavens. This is the dignity that Islam gives to those whom the world despised.',
                'Bilal was the muezzin of the Prophet (PBUH) throughout his life. He gave the adhan for every salah. He gave the adhan on the day of the conquest of Makkah, when the Prophet (PBUH) entered the city and the Muslims purified the Kaaba of its 360 idols. Bilal climbed on top of the Kaaba and gave the adhan. The Quraysh, who had tortured him years before, watched. Some of them said: "Allah and His Messenger have honoured this slave by allowing him to climb on the Kaaba." Others, more bitter, said: "Did you see this black crow?" Their racism could not be hidden. But Bilal\'s voice rang out over Makkah, the same voice that had said "Ahad, Ahad" under torture, now saying "Allahu Akbar" from the top of the House of Allah.',
                'After the Prophet\'s death, Bilal was devastated. He could not bring himself to give the adhan anymore. He asked Abu Bakr for permission to leave Madinah and go to the Levant to participate in the jihad there. Abu Bakr was reluctant, but Bilal insisted. He left. He returned only once, during the time of Umar, when the Muslims were praying in the Prophet\'s masjid and Bilal was asked to give the adhan. He gave it, and the entire congregation wept - Umar most loudly. They remembered the Prophet, the days of Bilal\'s adhan, and the years that had passed.',
                'Bilal died in Damascus, in the year 20 or 21 AH (around 640-641 CE), during the caliphate of Umar. He was around 60 years old. His last words, according to his wife, were: "Tomorrow, tomorrow. They will meet their loved ones, Muhammad and his group." He was looking forward to death, to meeting the Prophet again. He died as he had lived - faithful, devoted, longing for the Hereafter.',
                'The lessons of Bilal\'s story are many. The first is the dignity that Islam gives to the marginalised. Bilal was a slave, a black man, a foreigner. In the society of his time, he was at the bottom. Islam elevated him to one of the highest ranks. The second is the power of "Ahad." One word, repeated under torture, was stronger than the entire apparatus of the tyrant. The third is the importance of beautiful recitation. The Prophet (PBUH) chose Bilal for the adhan because of his voice. The voice that calls people to Allah should be beautiful, because beauty calls to beauty. The fourth is the lesson of patience in suffering. Bilal did not break under torture. He held on. The fifth is the lesson of devotion. After the Prophet\'s death, Bilal could not stay in Madinah - the absence was too painful. He spent the rest of his life in the path of Allah, longing for the day he would see the Prophet again.',
                'May Allah be pleased with Bilal, the first muezzin of Islam, the one whose voice reached the heavens, the slave who became one of the most beloved companions of the Messenger of Allah.'
            ]
        },

        // === OCTOBER 2026 (5 posts) ===
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Reward of Congregation',
            excerpt: 'The Prophet (PBUH) said: "Prayer in congregation is twenty-seven times better than prayer alone." A single number that changed how Muslims think about community worship forever.',
            date: '2026-10-05',
            icon: 'fa-users',
            body: [
                'The Prophet Muhammad (peace and blessings be upon him) said: "Prayer in congregation is twenty-seven times better than prayer offered alone." (Sahih al-Bukhari and Muslim). This single hadith has shaped the Islamic understanding of community worship for over fourteen centuries. The number twenty-seven is not arbitrary. It represents a multiplier so significant that it transforms the calculation of reward from linear to exponential.',
                'The companions of the Prophet understood this immediately. They would walk long distances in darkness to reach the masjid, knowing that each step was rewarded. Uthman ibn Affan, the third caliph, was known for never missing a congregational prayer, even in his final years. When asked why he risked his health to attend, he simply quoted this hadith.',
                'The wisdom behind the multiplier is profound. Congregational prayer builds community, creates bonds of brotherhood, establishes discipline, and makes the worship visible. When Muslims pray together, they demonstrate to the world that their faith is not a private matter but a public commitment. The rows (saf) of the congregation are a physical manifestation of unity, equality, and submission.',
                'The Prophet (PBUH) also said: "Whoever goes to the masjid in the morning and evening, Allah prepares for him a place in Paradise." (Bukhari and Muslim). The phrase "morning and evening" refers to the daily habit of attending congregational prayers. It is not about occasional attendance but about building a rhythm of worship that structures the entire day around the masjid.',
                'Practical steps: make a commitment to attend at least one congregational prayer per day at the masjid. If you cannot attend all five, choose the one that fits your schedule best. Fajr and Maghrib are often the easiest for working people. The key is consistency, not perfection. The reward of twenty-seven times applies to every single congregational prayer, so even one per day is a significant increase in your reward.'
            ]
        },
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'The Month of Muharram',
            excerpt: 'The first month of the Islamic calendar. A sacred month. A time for new beginnings, reflection, and the day of Ashura.',
            date: '2026-10-12',
            icon: 'fa-calendar',
            body: [
                'Muharram is the first month of the Islamic Hijri calendar. It is one of the four sacred months mentioned in the Quran: "Indeed, the number of months with Allah is twelve months in the register of Allah from the day He created the heavens and the earth; of these, four are sacred." (9:36). The sacred months are Muharram, Rajab, Dhul-Qadah, and Dhul-Hijjah.',
                'The word Muharram itself means "forbidden" or "sacred." During this month, fighting was traditionally prohibited in pre-Islamic Arabia, and Islam continued this practice. The sanctity of the month is not just about the absence of war but about the presence of heightened spiritual awareness. Good deeds are multiplied, and bad deeds are more heavily weighed.',
                'The tenth day of Muharram, known as Ashura, is one of the most significant days in the Islamic calendar. The Prophet (PBUH) said: "Fasting the day of Ashura, I hope, will expiate the sins of the previous year." (Muslim). This is a day of fasting, reflection, and gratitude.',
                'The historical significance of Ashura is layered. On this day, Allah saved Musa (Moses) and the Children of Israel from Pharaoh. The Prophet (PBUH) said: "I am closer to Musa than anyone else on this day." When the Prophet arrived in Madinah, he found the Jews fasting on Ashura in remembrance of Musa. He affirmed this practice and encouraged Muslims to fast as well, preferably on the 9th and 10th (or 10th and 11th) to distinguish the Muslim practice.',
                'Muharram is also a time for new beginnings. As the first month of the Islamic year, it is an opportunity to set spiritual goals, renew commitments, and start fresh. Unlike the Gregorian new year, which is often marked by parties and resolutions that fade by February, the Islamic new year is marked by fasting, reflection, and increased worship. The quietness of the beginning reflects the quietness of the Hijrah itself, a migration undertaken not with fanfare but with trust in Allah.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'The Revelation of Surah Al-Mulk',
            excerpt: 'The surah that intercedes for its reciter. The Prophet (PBUH) said it protects from the punishment of the grave. A surah of thirty verses that defends its companion.',
            date: '2026-10-18',
            icon: 'fa-shield-heart',
            body: [
                'Surah Al-Mulk, the 67th surah, is also known as Tabarak. It consists of thirty verses and is one of the most recited surahs in the daily practice of Muslims. The Prophet (PBUH) said: "A surah of the Quran containing thirty verses will intercede for its reciter until he is forgiven: Blessed is He in whose hand is the dominion (Surah Al-Mulk)." (Abu Dawud and Tirmidhi).',
                'The Prophet (PBUH) also said: "Surah Al-Mulk is a protector and a rescuer from the punishment of the grave." (Tirmidhi). This hadith highlights the grave-specific protection of the surah. According to several narrations, the punishment of the grave is a real trial that every soul passes through, and Surah Al-Mulk serves as a defender for those who recite it regularly.',
                'The companions of the Prophet made it a habit to recite Surah Al-Mulk every night before sleeping. Abdullah ibn Masud reported that the Prophet said: "Whoever recites Surah Al-Mulk every night, Allah will protect him from the punishment of the grave." When Abdullah heard this, he made sure never to sleep without reciting it.',
                'The surah itself is a powerful meditation on the power of Allah, the perfection of creation, and the certainty of accountability. It opens: "Blessed is He in whose hand is the dominion, and He is over all things competent." The surah then invites the reader to reflect on the perfection of creation: "He who created death and life to test you, which of you is best in deed." The phrase "best in deed" is key. It is not about quantity of worship but about quality, sincerity, and excellence.',
                'Practical step: make Surah Al-Mulk part of your nightly routine. It takes about five minutes to recite. Read the Arabic, then read the translation. Reflect on at least one verse each night. The protection promised by the Prophet (PBUH) is real, but it comes to those who make the surah their consistent companion, not those who recite it occasionally.'
            ]
        },
        {
            category: 'fasting',
            categoryLabel: 'Fasting',
            title: 'Fasting the Day of Ashura',
            excerpt: 'The 10th of Muharram. The Prophet (PBUH) said fasting it expiates the sins of the previous year. A single day of fasting with an enormous reward.',
            date: '2026-10-25',
            icon: 'fa-moon',
            body: [
                'The Prophet (PBUH) was asked about fasting on the day of Ashura (the 10th of Muharram). He said: "It expiates the sins of the previous year." (Sahih Muslim). This is one of the most generous rewards in the entire religion for a single day of fasting. One day of voluntary fasting, and an entire year of minor sins is wiped clean.',
                'The word Ashura comes from Ashara, meaning ten. It refers to the 10th day of Muharram. When the Prophet (PBUH) migrated to Madinah, he found the Jews fasting on this day. He asked them why, and they said: "This is the day on which Allah saved Musa and the Children of Israel from Pharaoh. So Musa fasted it in gratitude." The Prophet said: "I have more right to Musa than you." So he fasted it and commanded others to fast. (Bukhari).',
                'The Prophet (PBUH) later said: "If I live until next year, I will fast the 9th as well." (Muslim). This was to distinguish the Muslim practice from the Jewish practice. The recommendation, therefore, is to fast on the 9th and 10th of Muharram, or the 10th and 11th, or at minimum just the 10th. The key is the 10th, and adding a day before or after is preferred.',
                'Fasting Ashura is a voluntary fast (nafl), not obligatory. But the reward is so great that the companions would not miss it. Ibn Abbas said: "I never saw the Prophet so keen to fast any day and give it priority over others as this day, the day of Ashura, and this month, Ramadan." (Bukhari).',
                'The wisdom of fasting Ashura is connected to gratitude. Musa fasted in gratitude for being saved. The Prophet (PBUH) fasted in gratitude and in affirmation of the prophetic lineage. When we fast, we join a chain of gratitude that stretches back through the prophets. We are not just abstaining from food. We are saying: thank You, Allah, for saving Musa. Thank You for sending Muhammad. Thank You for Islam.'
            ]
        },
        {
            category: 'features',
            categoryLabel: 'Feature',
            title: 'Reading Streaks and Daily Goals',
            excerpt: 'How Baca tracks your reading streak, daily page goals, and achievements. All stored locally on your device. No server, no account, no tracking.',
            date: '2026-10-28',
            icon: 'fa-fire',
            body: [
                'Baca includes a gamification system designed to help you build a daily Quran reading habit. The system tracks three things: your reading streak (consecutive days you have read), your daily page goal (default 5 pages), and your achievements (12 badges you unlock as you progress). All of this data is stored in your browser localStorage, not on a server.',
                'The streak counter works simply: if you read at least one page of the Mushaf today, your streak continues. If you miss a day, the streak resets to zero. The Prophet (PBUH) said: "The most beloved deeds to Allah are those done consistently, even if they are small." (Bukhari). The streak system is designed to encourage exactly this kind of consistency.',
                'The daily goal tracker shows your progress toward reading 5 pages today. As you read pages in the Mushaf, the progress bar fills. When you complete 5 pages, the goal is marked as complete and you earn XP. On Fridays, all XP rewards are doubled.',
                'The achievements system includes 12 badges: First Steps (first page), Surah Complete (complete a surah), On Fire (3-day streak), Week Warrior (7-day streak), Monthly Master (30-day streak), Half Century (50 pages), Century Club (100 pages), Juz Explorer (first juz), Dedicated Reader (10 surahs), Hour Power (1 hour total reading), Challenge Chaser (5 daily challenges), and Verse Voyager (100 verses).',
                'The daily challenge system rotates through five challenge types: read 3 pages, read 5 pages, complete a surah, read for 10 minutes, or read 10 verses. Each challenge has a specific XP reward. The challenges reset every day, giving you a fresh goal each morning. The combination of streaks, goals, challenges, and achievements creates a multi-layered motivation system that makes daily Quran reading feel rewarding and engaging.'
            ]
        },

        // === NOVEMBER 2026 (7 posts) ===
        {
            category: 'dua',
            categoryLabel: 'Dua',
            title: 'Dua for Gratitude',
            excerpt: 'Rabbi zidni ilma is for knowledge, but what about gratitude? The Quran teaches us to say Alhamdulillah in every state. A reflection on the dua of thankfulness.',
            date: '2026-11-03',
            icon: 'fa-heart',
            body: [
                'The most fundamental dua in Islam is not a request for anything. It is a statement of gratitude: Alhamdulillahi Rabbil Alamin. "All praise is for Allah, Lord of the worlds." This phrase opens the Quran (in Surah Al-Fatihah) and opens every act of worship. It is the first thing a Muslim says in prayer, and it should be the first thing a Muslim says upon waking.',
                'The Prophet (PBUH) said: "Gratitude for the blessing is itself a blessing." (Bayhaqi). This means that when you say Alhamdulillah for a blessing, Allah gives you another blessing: the ability to be grateful. And when you are grateful for that, He gives you more. It is a spiral of increase, not decrease. The Quran confirms this: "If you are grateful, I will surely increase you." (14:7).',
                'The dua of gratitude is simple. When you receive a blessing, say: Alhamdulillah alladhi bi-nimatihi tatimmus-salihat. "Praise be to Allah, by whose bounty good deeds are completed." (Abu Dawud). When you see something beautiful, say: Allahumma lakal-hamd, anta noorus-samawati wal-ard. "O Allah, to You is all praise. You are the light of the heavens and the earth." (Bukhari).',
                'The Prophet (PBUH) himself was the most grateful person. Aisha reported: "The family of Muhammad did not eat their fill of wheat bread for three consecutive nights from the time he arrived in Madinah until he died." (Bukhari). Despite this poverty, he would stand in prayer at night until his feet swelled. When Aisha asked him why, he said: "Shall I not be a grateful servant?" (Bukhari).',
                'Gratitude is not just a feeling. It is a practice. The Prophet (PBUH) practiced it with his tongue (saying Alhamdulillah), with his heart (recognizing the blessing comes from Allah), and with his limbs (using the blessing in ways that please Allah). When you eat, say Bismillah and Alhamdulillah. When you wake, say the morning dua. When you receive good news, prostrate in gratitude. When you receive bad news, say Inna lillahi wa inna ilayhi rajiun. Every state is an opportunity for gratitude.'
            ]
        },
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Believer and Hardship',
            excerpt: 'The Prophet (PBUH) said: "Wondrous is the affair of the believer, for there is good for him in every matter." A hadith that reframes how Muslims understand difficulty.',
            date: '2026-11-07',
            icon: 'fa-person-walking',
            body: [
                'The Prophet (PBUH) said: "Wondrous is the affair of the believer, for there is good for him in every matter. If he is happy, he thanks Allah, and that is good for him. If he is harmed, he is patient, and that is good for him." (Sahih Muslim). This hadith is one of the most revolutionary statements about the human condition in the entire Islamic tradition.',
                'The word "wondrous" (ajab) conveys wonder, amazement, and beauty. The Prophet (PBUH) is expressing amazement at the believer\'s situation. No matter what happens, the believer wins. This is not a naive optimism. It is a structural advantage built into the believer\'s relationship with Allah.',
                'When the believer receives a blessing, the response is gratitude (shukr). Gratitude is not just saying Alhamdulillah. It is using the blessing in a way that pleases the Giver. If you receive wealth, you give charity. If you receive knowledge, you teach. If you receive health, you worship. Gratitude transforms the blessing from a test into a bridge to Allah.',
                'When the believer receives a hardship, the response is patience (sabr). Patience is not passive endurance. It is active, beautiful restraint. The Prophet (PBUH) said: "Patience is at the first stroke." (Bukhari). This means the real patience is in the moment of impact, not in the retrospective acceptance. When the news hits, when the loss occurs, when the diagnosis comes, that first moment is where patience is forged.',
                'The practical implication is that the believer never loses. Every situation, whether blessing or hardship, is a pathway to Allah. The believer does not need to wait for "good times" to worship. The good times are already here, disguised as tests or gifts. The challenge is not to change circumstances but to change the response to them. Gratitude in blessing, patience in hardship, and either way, you win.'
            ]
        },
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'Preparing for Ramadan Early',
            excerpt: 'Ramadan is months away, but the companions prepared for it year-round. A reflection on how to build Ramadan-ready habits before the month arrives.',
            date: '2026-11-12',
            icon: 'fa-calendar-day',
            body: [
                'Ramadan is the most blessed month of the Islamic calendar, but many Muslims arrive at it unprepared. The companions of the Prophet (PBUH) used to pray six months in advance for Ramadan to arrive, and six months afterwards that Allah would accept their worship. Their relationship with Ramadan was not a thirty-day sprint but a year-round marathon.',
                'The preparation for Ramadan is not about buying dates and decorating the house. It is about building the habits that will sustain you through the month: regular Quran reading, consistent salah, dhikr throughout the day, and control over the tongue. If you do not have these habits before Ramadan, you will struggle to maintain them during it.',
                'Start with the Quran. If you are not reading Quran daily now, start with one page per day. Not a juz, not a surah, just one page. Do this consistently for thirty days, and by the time Ramadan arrives, the daily reading habit will be established. Then in Ramadan, increase to two pages, then three. The goal is not to read the entire Quran in Ramadan if you have never read it regularly before. The goal is to build a sustainable habit.',
                'Next, work on your salah. If you are missing prayers, start by establishing the most difficult one (usually Fajr). Once Fajr is consistent, add the next most difficult. The Prophet (PBUH) said: "The most difficult prayer for the hypocrites is the Isha prayer and the Fajr prayer." (Bukhari). If you can consistently pray Fajr on time, the rest will follow.',
                'Finally, work on your tongue. Ramadan is not just about abstaining from food and drink. The Prophet (PBUH) said: "Whoever does not give up false speech and evil actions, Allah is not in need of his leaving his food and drink." (Bukhari). Start practicing this now. If you backbite, stop. If you lie, stop. If you argue, stop. Build the habit of silence and truthfulness now, so that when Ramadan comes, your fasting is not just physical but spiritual.'
            ]
        },
        {
            category: 'stories',
            categoryLabel: 'Story',
            title: 'The Story of Dhul-Qarnayn',
            excerpt: 'A righteous king who travelled to the ends of the earth. He built a wall to protect the weak from Gog and Magog. A story of power used for justice, mentioned in Surah Al-Kahf.',
            date: '2026-11-15',
            icon: 'fa-mountain',
            body: [
                'Dhul-Qarnayn is a figure mentioned in Surah Al-Kahf (18:83-101). His name means "the one with two horns" or "the one of the two epochs," and he is described as a powerful, righteous king who travelled to the east and the west. The Quran does not identify him with certainty, but he is widely understood to be a just ruler who used his power to benefit humanity.',
                'The Quran describes three journeys of Dhul-Qarnayn. First, he travelled to the westernmost point, where the sun appeared to set in a muddy spring. There he found a people, and Allah gave him the choice to punish or reward them. He chose justice: he punished the wrongdoers and rewarded the righteous. This shows that power, when guided by Allah, produces balanced governance.',
                'Second, he travelled to the easternmost point, where the sun rose over a people who had no shelter from its heat. He left them as they were, recognizing that not every situation requires intervention. Sometimes the best leadership is knowing when to act and when to leave alone. The Quran praises him not for changing everything but for knowing when to change and when to accept.',
                'Third, he travelled to a place between two mountains, where he found a people who could barely understand his speech. They said: "O Dhul-Qarnayn, Gog and Magog are causing corruption in the land. Shall we pay you a tribute so that you build a barrier between us and them?" (18:94). This is where the famous story of the wall begins.',
                'Dhul-Qarnayn did not just take their money and leave. He said: "That in which my Lord has established me is better, but I will help you with strength. Bring me blocks of iron." (18:95-96). He used his engineering knowledge and the labor of the people to build a massive barrier of iron and copper. The barrier was so effective that Gog and Magog could neither scale it nor tunnel through it.',
                'The story ends with Dhul-Qarnayn attributing the success to Allah: "This is a mercy from my Lord. But when the promise of my Lord comes, He will level it to the ground." (18:98). This is the hallmark of the believer in power: gratitude, humility, and awareness that all success comes from Allah. The wall will not last forever. Only Allah\'s promise endures.',
                'The lessons of Dhul-Qarnayn are many. Power should be used for justice, not oppression. Leadership requires knowing when to act and when to leave alone. Collaboration with the weak is better than doing everything for them. And all success, no matter how impressive, belongs to Allah.'
            ]
        },
        {
            category: 'dua',
            categoryLabel: 'Dua',
            title: 'Dua for Parents',
            excerpt: 'Rabbi irhamhuma kama rabbayani saghira. "My Lord, have mercy on them as they raised me when I was small." A beautiful dua from the Quran for the people who raised you.',
            date: '2026-11-20',
            icon: 'fa-hands-praying',
            body: [
                'In Surah Al-Isra (17:24), Allah teaches us a specific dua for our parents: "My Lord, have mercy on them as they raised me when I was small." (Rabbi irhamhuma kama rabbayani saghira). This is one of the few duas in the Quran that Allah Himself prescribes, placing it immediately after the command to lower the wing of humility to parents.',
                'The dua is profound in its simplicity. It does not ask for wealth, status, or long life for the parents. It asks for mercy (rahmah). And the justification is not their sacrifice, their sleepless nights, or their financial support. It is their raising of you when you were small. The word saghira (small) is key. It evokes helplessness, dependence, vulnerability. The parent cared for you when you could not care for yourself.',
                'Allah pairs the command to be good to parents with the command to worship Him alone: "Your Lord has decreed that you worship none but Him, and be good to parents." (17:23). This pairing is not accidental. In the Islamic framework, gratitude to parents is second only to gratitude to Allah. The two are inseparable. A person who is ungrateful to their parents is likely ungrateful to Allah, and a person who is grateful to Allah will naturally be grateful to the parents He gave them.',
                'The dua should be made daily. The Prophet (PBUH) said: "When a person dies, their deeds end except three: ongoing charity, beneficial knowledge, or a righteous child who prays for them." (Muslim). Your parents, if they have passed, are waiting for your duas. Your parents, if they are alive, are sustained by your duas. Every time you say Rabbi irhamhuma, you are fulfilling a Quranic command and building a bridge of mercy between yourself and the people who raised you.',
                'If your relationship with your parents is complicated, this dua is still for you. The Quran does not say "if your parents were good to you." It says "be good to parents" unconditionally. The dua asks Allah to have mercy on them as they raised you. Whatever their faults, they raised you. Whatever their shortcomings, they brought you into the world. The mercy you ask for them is the mercy you will need yourself.'
            ]
        },
        {
            category: 'sabab-nuzul',
            categoryLabel: 'Sabab Nuzul',
            title: 'The Revelation of Surah Al-Fatihah',
            excerpt: 'The Opening. The first surah. The mother of the Book. Seven verses recited in every unit of every prayer. A surah that is a conversation between Allah and His servant.',
            date: '2026-11-25',
            icon: 'fa-scroll',
            body: [
                'Surah Al-Fatihah is the most recited surah in the Quran. Every Muslim, in every rak\'ah of every prayer, recites it. A person who prays the five daily prayers recites Al-Fatihah at least 17 times per day, over 6,000 times per year, and tens of thousands of times in a lifetime. Yet its depth is inexhaustible.',
                'The Prophet (PBUH) said: "No prayer is valid for the one who does not recite the Opening of the Book." (Bukhari and Muslim). This makes Al-Fatihah a pillar (rukn) of salah. Without it, the prayer is invalid. This is the only surah that holds this status. Every other recitation in prayer is optional in comparison.',
                'The most beautiful description of Al-Fatihah comes from a hadith Qudsi. The Prophet (PBUH) said that Allah said: "I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asks for. When the servant says: Al-hamdu lillahi Rabbil-alamin, Allah says: My servant has praised Me. When he says: Ar-Rahmanir-Rahim, Allah says: My servant has extolled Me. When he says: Maliki yawmid-din, Allah says: My servant has glorified Me. When he says: Iyyaka nabudu wa iyyaka nastain, Allah says: This is between Me and My servant, and My servant shall have what he asks for. When he says: Ihdinas-siratal-mustaqim... Allah says: This is for My servant, and My servant shall have what he asks for." (Muslim).',
                'This hadith reveals that Al-Fatihah is not just a recitation. It is a live conversation. Every verse is a statement from the servant, and Allah responds in real time. When you say Alhamdulillah, Allah says "My servant has praised Me." When you say Iyyaka nabudu, Allah says "This is between Me and My servant." The prayer is not a monologue. It is a dialogue.',
                'The structure of Al-Fatihah follows a clear logic. The first three verses praise Allah (His lordship, His mercy, His sovereignty). The fourth verse is the pivot: "You alone we worship, and You alone we ask for help." The last three verses are the requests: guidance, the path of the righteous, and protection from the paths of deviation. The transition from praise to request mirrors the etiquette of dua: acknowledge the One you are asking before you ask.',
                'Practical reflection: the next time you pray, slow down on Al-Fatihah. Pause after each verse. Imagine Allah responding. When you say Alhamdulillah, hear Him say "My servant has praised Me." When you say Ihdinas-siratal-mustaqim, feel the weight of the request: you are asking the Lord of the worlds to guide you. This is not a formality. This is the most important conversation of your day.'
            ]
        },
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'The Power of Istighfar',
            excerpt: 'The Prophet (PBUH) sought forgiveness a hundred times a day. The Quran promises that istighfar brings rain, wealth, and children. A reflection on the most underrated act of worship.',
            date: '2026-11-28',
            icon: 'fa-hand-holding-heart',
            body: [
                'Istighfar (seeking forgiveness) is the most accessible and most underrated act of worship in Islam. It requires no wudu, no specific time, no facing the Qibla, no congregation. It can be done walking, sitting, lying down, driving, cooking. It is a single phrase: Astaghfirullah. "I seek the forgiveness of Allah." Yet its effects are so powerful that the Quran attributes tangible worldly blessings to it.',
                'Allah says in Surah Nuh (71:10-12): "Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky in showers, and give you increase in wealth and children, and provide for you gardens and provide for you rivers." This is one of the most explicit cause-and-effect verses in the Quran. Istighfar leads to rain, wealth, children, gardens, and rivers. The chain is direct: ask forgiveness, receive blessing.',
                'The Prophet (PBUH) said: "Whoever holds firmly to istighfar, Allah will make for him a way out of every difficulty, relieve him of every worry, and provide for him from where he does not expect." (Abu Dawud). This hadith adds three more benefits: relief from difficulties, relief from worries, and unexpected provision. The person who makes istighfar a habit does not need to chase provision. Provision chases them.',
                'The Prophet (PBUH) himself, the best of creation, the one whose sins were forgiven, used to seek forgiveness a hundred times in a single sitting. Ibn Umar reported: "We counted the Messenger of Allah saying in one gathering: Rabbi-ghfir li wa tub alayya innaka antat-Tawwabur-Rahim, one hundred times." (Abu Dawud, Tirmidhi). If the Prophet needed istighfar, how much more do we?',
                'The wisdom of istighfar is that it keeps the heart soft. Sins harden the heart. Each sin adds a layer. Istighfar scrapes the layer away. The Prophet (PBUH) said: "Indeed, when the believer commits a sin, a black spot appears on his heart. If he repents and seeks forgiveness, his heart is polished." (Tirmidhi). The heart is like a mirror. Sins fog it. Istighfar wipes it clean.',
                'Practical challenge: say Astaghfirullah one hundred times today. You can do it in about three minutes. Say it while walking, while driving, while waiting in line. Do not just say it with your tongue. Mean it. Feel the weight of the word. You are asking the Creator of the universe to forgive you. And He, in His infinite mercy, has promised to do so. Every single time.'
            ]
        },

        // === DECEMBER 2026 (3 posts) ===
        {
            category: 'hadith',
            categoryLabel: 'Hadith',
            title: 'The Virtues of Dhul-Hijjah',
            excerpt: 'The first ten days of Dhul-Hijjah are the best days of the year. The Prophet (PBUH) said good deeds in these days are more beloved to Allah than jihad.',
            date: '2026-12-01',
            icon: 'fa-mountain-sun',
            body: [
                'The Prophet (PBUH) said: "There are no days on which righteous deeds are more beloved to Allah than these ten days." Someone asked: "Not even jihad for the sake of Allah?" He said: "Not even jihad for the sake of Allah, except a man who goes out with his life and his wealth and does not return with either." (Bukhari). The "ten days" referred to are the first ten days of Dhul-Hijjah, the twelfth month of the Islamic calendar.',
                'These ten days include the Day of Arafah (the 9th), which is the greatest day of the year. The Prophet (PBUH) said: "There is no day on which Allah frees more people from the Fire than the Day of Arafah." (Muslim). For those not performing Hajj, fasting on the Day of Arafah expiates the sins of the previous year and the coming year. (Muslim).',
                'The first ten days of Dhul-Hijjah are so sacred that Allah swears by them in the Quran: "By the dawn, and by the ten nights." (89:1-2). The majority of mufassirun agree that the "ten nights" refer to the first ten nights of Dhul-Hijjah. When Allah swears by something, it is to elevate its status and draw attention to its significance.',
                'During these ten days, increase four things: dhikr (remembrance), takbir (saying Allahu Akbar), fasting, and Quran reading. The Prophet (PBUH) said: "So say the tahleel (La ilaha illallah), takbir (Allahu Akbar), and tahmeed (Alhamdulillah) frequently during these days." (Ahmad). The takbir of Dhul-Hijjah should be said after every obligatory prayer from the 9th to the 13th.',
                'If you cannot perform Hajj, do not feel left out. The Prophet (PBUH) said that fasting on the Day of Arafah is a compensation for the sins of two years. And the good deeds you do in these ten days, whether prayer, charity, Quran, or dhikr, are more beloved to Allah than the same deeds done at any other time of the year. Use these ten days. They come once a year. They are a gift.'
            ]
        },
        {
            category: 'fasting',
            categoryLabel: 'Fasting',
            title: 'Fasting the Day of Arafah',
            excerpt: 'The 9th of Dhul-Hijjah. For non-pilgrims, fasting this day expiates the sins of the past year and the coming year. The most rewarding voluntary fast of the year.',
            date: '2026-12-03',
            icon: 'fa-sun',
            body: [
                'The Prophet (PBUH) was asked about fasting on the Day of Arafah (the 9th of Dhul-Hijjah). He said: "It expiates the sins of the previous year and the coming year." (Sahih Muslim). This is an extraordinary reward. One day of fasting, and two years of sins are wiped clean: the year that is ending and the year that is beginning.',
                'However, the Prophet (PBUH) also said: "The Day of Arafah, fasting it, I hope Allah will expiate the year before it and the year after it." The phrase "I hope" shows the humility of the Prophet. He did not guarantee it absolutely, because forgiveness depends on Allah\'s acceptance. But the hope itself, coming from the Prophet, is as close to a guarantee as a believer can get.',
                'For those performing Hajj, fasting on the Day of Arafah is not recommended. The Prophet (PBUH) did not fast on the Day of Arafah when he was performing Hajj. The pilgrim should focus on the dua and the worship of the day, and fasting would weaken them. But for non-pilgrims, fasting is highly recommended.',
                'The Day of Arafah is the day when the pilgrims stand on the plain of Arafah, the most essential rite of Hajj. The Prophet (PBUH) said: "Hajj is Arafah." (Tirmidhi). For those not at Arafah, the connection is maintained through fasting and dua. The Prophet (PBUH) said: "The best dua is the dua on the Day of Arafah." (Tirmidhi). So even if you are not fasting, make extra dua on this day.',
                'The practical approach: fast on the 9th of Dhul-Hijjah if you are able. If you cannot fast the whole day, try to fast at least part of it. And whether you fast or not, make abundant dua. This is the day when Allah is closest to His servants, when He boasts about the people of Arafah to the angels, and when He frees more people from the Fire than on any other day of the year. Do not let this day pass without worship.'
            ]
        },
        {
            category: 'reflection',
            categoryLabel: 'Reflection',
            title: 'Saying Goodbye to the Year',
            excerpt: 'As the Islamic year comes to an end with Dhul-Hijjah, a reflection on what we did, what we missed, and how to start the new year better.',
            date: '2026-12-05',
            icon: 'fa-hourglass',
            body: [
                'The Islamic year ends with Dhul-Hijjah, the twelfth month. As the year closes, it is a time for reflection, not celebration. Unlike the Gregorian new year, which is marked by parties and countdowns, the Islamic year-end is marked by worship, fasting, and introspection. The first ten days of Dhul-Hijjah are the best days of the year, and the entire month is one of the four sacred months.',
                'Take a moment to review your year. How many times did you read the Quran from cover to cover? How many days did you fast voluntarily? How many times did you miss a prayer? How many people did you help? How many times did you backbite, lie, or hurt someone? This is not about guilt. It is about awareness. You cannot improve what you do not measure.',
                'The companions of the Prophet (PBUH) were in the habit of taking regular inventory of their deeds. Umar ibn al-Khattab said: "Take account of yourselves before you are taken to account. Weigh your deeds before they are weighed for you. And prepare yourselves for the greatest presentation." This presentation is on the Day of Judgement, but the preparation begins now, in this life, with honest self-reflection.',
                'For the new year, set realistic goals. Not a list of twenty things you will forget by Muharram. Three things, maximum. (1) A daily Quran habit: one page per day, no exceptions. (2) A salah habit: never miss Fajr. (3) A character habit: stop one bad habit of the tongue, whether it is backbiting, arguing, or complaining. Three goals. Sustain them for a year, and you will be a different person by the next Dhul-Hijjah.',
                'The beauty of the Islamic calendar is that it resets with worship, not with confetti. The year begins with Muharram (sacred month) and ends with Dhul-Hijjah (sacred month). The entire year is bookended by holiness. Let this structure shape your life. Start with worship, end with worship, and fill the middle with as much worship as you can. The years will pass. The deeds will remain. And what you send forward will be waiting for you.'
            ]
        }
    ];

    // === State for filtering + pagination ===
    var POSTS_PER_PAGE = 8;
    var currentPage = 1;
    var activeCategory = 'all';

    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatDate(dateStr) {
        try {
            var d = new Date(dateStr);
            return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        } catch (e) {
            return dateStr;
        }
    }

    function getFilteredPosts() {
        if (activeCategory === 'all') return POSTS;
        return POSTS.filter(function (p) { return p.category === activeCategory; });
    }

    function renderBlog() {
        var grid = document.getElementById('blog-grid');
        var empty = document.getElementById('blog-empty');
        if (!grid) return;

        var filtered = getFilteredPosts();
        if (!filtered || filtered.length === 0) {
            grid.innerHTML = '';
            if (empty) empty.hidden = false;
            renderPagination(0);
            return;
        }

        var sorted = filtered.slice().sort(function (a, b) {
            return new Date(b.date) - new Date(a.date);
        });

        var start = (currentPage - 1) * POSTS_PER_PAGE;
        var end = start + POSTS_PER_PAGE;
        var pagePosts = sorted.slice(start, end);

        grid.innerHTML = pagePosts.map(function (post, idx) {
            var dateStr = formatDate(post.date);
            var bodyHint = (post.body && post.body.length)
                ? '<button class="blog-card-readmore" data-post-index="' + (POSTS.indexOf(post)) + '">Read more <i class="fa-solid fa-arrow-right"></i></button>'
                : '';
            return '' +
                '<article class="blog-card" data-post-index="' + POSTS.indexOf(post) + '">' +
                    '<div class="blog-card-body">' +
                        '<span class="blog-card-category ' + post.category + '">' +
                            '<i class="fa-solid ' + post.icon + '"></i> ' + post.categoryLabel +
                        '</span>' +
                        '<h3 class="blog-card-title">' + escapeHtml(post.title) + '</h3>' +
                        '<p class="blog-card-excerpt">' + escapeHtml(post.excerpt) + '</p>' +
                        '<div class="blog-card-meta">' +
                            '<i class="fa-regular fa-calendar"></i> ' + dateStr +
                        '</div>' +
                        bodyHint +
                    '</div>' +
                '</article>';
        }).join('');

        if (empty) empty.hidden = true;

        renderPagination(sorted.length);
        // Re-bind card clicks (delegated click handler is wired separately, see below)
    }

    function renderPagination(totalPosts) {
        var container = document.getElementById('blog-pagination');
        if (!container) return;
        var totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        var html = '';
        // Prev button
        html += '<button class="blog-page-btn" data-page="' + (currentPage - 1) + '" ' + (currentPage === 1 ? 'disabled' : '') + '><i class="fa-solid fa-chevron-left"></i></button>';
        // Page numbers
        for (var i = 1; i <= totalPages; i++) {
            html += '<button class="blog-page-btn' + (i === currentPage ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
        }
        // Next button
        html += '<button class="blog-page-btn" data-page="' + (currentPage + 1) + '" ' + (currentPage === totalPages ? 'disabled' : '') + '><i class="fa-solid fa-chevron-right"></i></button>';
        container.innerHTML = html;
    }

    // === Modal ===
    function openPostModal(post) {
        var modal = document.getElementById('blog-modal');
        var overlay = document.getElementById('blog-modal-overlay');
        var titleEl = document.getElementById('blog-modal-title');
        var catEl = document.getElementById('blog-modal-category');
        var dateEl = document.getElementById('blog-modal-date');
        var bodyEl = document.getElementById('blog-modal-body');
        if (!modal || !titleEl || !bodyEl) return;

        catEl.className = 'blog-card-category ' + post.category;
        catEl.innerHTML = '<i class="fa-solid ' + post.icon + '"></i> ' + post.categoryLabel;
        titleEl.textContent = post.title;
        dateEl.textContent = formatDate(post.date);

        var bodyHtml = (post.body || []).map(function (para) {
            return '<p>' + escapeHtml(para) + '</p>';
        }).join('');
        bodyEl.innerHTML = bodyHtml;

        modal.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        // Scroll modal body to top
        bodyEl.scrollTop = 0;
    }

    function closePostModal() {
        var modal = document.getElementById('blog-modal');
        var overlay = document.getElementById('blog-modal-overlay');
        if (!modal) return;
        modal.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // === Filter buttons (category) ===
    function renderCategoryFilters() {
        var container = document.getElementById('blog-filters');
        if (!container) return;
        var cats = [{ key: 'all', label: 'All' }];
        var seen = {};
        POSTS.forEach(function (p) {
            if (!seen[p.category]) {
                cats.push({ key: p.category, label: p.categoryLabel });
                seen[p.category] = true;
            }
        });
        container.innerHTML = cats.map(function (c) {
            return '<button class="blog-filter-btn' + (c.key === activeCategory ? ' active' : '') + '" data-cat="' + c.key + '">' + c.label + '</button>';
        }).join('');
    }

    function wireEvents() {
        // Filter buttons
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.blog-filter-btn');
            if (!btn) return;
            activeCategory = btn.dataset.cat;
            currentPage = 1;
            renderCategoryFilters();
            renderBlog();
        });

        // Pagination
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.blog-page-btn');
            if (!btn || btn.disabled) return;
            var page = Number(btn.dataset.page);
            var totalPages = Math.ceil(getFilteredPosts().length / POSTS_PER_PAGE);
            if (page < 1 || page > totalPages) return;
            currentPage = page;
            renderBlog();
            // Scroll to top of blog grid
            var grid = document.getElementById('blog-grid');
            if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        // Open post modal
        document.addEventListener('click', function (e) {
            var card = e.target.closest('.blog-card');
            var readmore = e.target.closest('.blog-card-readmore');
            if (!card && !readmore) return;
            var target = card || readmore.closest('.blog-card');
            var idx = Number(target.dataset.postIndex);
            if (isNaN(idx) || !POSTS[idx]) return;
            openPostModal(POSTS[idx]);
        });

        // Close modal
        document.getElementById('blog-modal-close')?.addEventListener('click', closePostModal);
        document.getElementById('blog-modal-overlay')?.addEventListener('click', closePostModal);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closePostModal();
        });
    }

    function init() {
        renderCategoryFilters();
        renderBlog();
        wireEvents();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
