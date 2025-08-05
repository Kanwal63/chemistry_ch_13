document.addEventListener('DOMContentLoaded', () => {
    // --- Questions Data (Chapter 13: Biochemistry) ---
    const questions_data = [
        // Carbohydrates (1-20)
        { question: "Carbohydrates are macromolecules defined as:", urdu_question: "کاربوہائیڈریٹس کو میکرو مالیکیولز کے طور پر کیسے بیان کیا جاتا ہے؟", options: ["Polyhydroxy aldehydes or ketones", "Esters of fatty acids", "Polymers of amino acids", "Chains of nucleotides"], answer: "Polyhydroxy aldehydes or ketones" },
        { question: "The general formula for carbohydrates is:", urdu_question: "کاربوہائیڈریٹس کا عمومی فارمولا کیا ہے؟", options: ["CnH2nO", "Cn(H2O)n", "CnHnO2n", "CnH2n+2"], answer: "Cn(H2O)n" },
        { question: "Which process do plants use to synthesize carbohydrates?", urdu_question: "پودے کاربوہائیڈریٹس کی ترکیب کے لیے کون سا عمل استعمال کرتے ہیں؟", options: ["Respiration", "Transpiration", "Photosynthesis", "Decomposition"], answer: "Photosynthesis" },
        { question: "The simplest sugars which cannot be hydrolyzed are called:", urdu_question: "سب سے سادہ شکر جن کو ہائیڈرولائز نہیں کیا جا سکتا، کیا کہلاتی ہیں؟", options: ["Monosaccharides", "Disaccharides", "Oligosaccharides", "Polysaccharides"], answer: "Monosaccharides" },
        { question: "Glucose and fructose are examples of:", urdu_question: "گلوکوز اور فرکٹوز کس کی مثالیں ہیں؟", options: ["Disaccharides", "Hexoses (Monosaccharides)", "Polysaccharides", "Lipids"], answer: "Hexoses (Monosaccharides)" },
        { question: "Which type of carbohydrate gives 2 to 9 units of monosaccharides on hydrolysis?", urdu_question: "کون سی قسم کا کاربوہائیڈریٹ ہائیڈرولیسس پر مونوسیکرائیڈز کے 2 سے 9 یونٹ دیتا ہے؟", options: ["Monosaccharides", "Oligosaccharides", "Polysaccharides", "Macromolecules"], answer: "Oligosaccharides" },
        { question: "Sucrose, upon hydrolysis, produces:", urdu_question: "سوکرور، ہائیڈرولیسس پر، کیا پیدا کرتا ہے؟", options: ["Two units of glucose", "Two units of fructose", "One unit of glucose and one unit of fructose", "One unit of glucose and one unit of galactose"], answer: "One unit of glucose and one unit of fructose" },
        { question: "Which of the following is an example of a polysaccharide?", urdu_question: "مندرجہ ذیل میں سے کون سا پولی سیکرائیڈ کی مثال ہے؟", options: ["Glucose", "Sucrose", "Lactose", "Starch"], answer: "Starch" },
        { question: "Which statement is true for monosaccharides?", urdu_question: "مونوسیکرائیڈز کے لیے کون سا بیان درست ہے؟", options: ["They are tasteless", "They are insoluble in water", "They are white crystalline solids", "They can be hydrolyzed"], answer: "They are white crystalline solids" },
        { question: "Polysaccharides are typically:", urdu_question: "پولی سیکرائیڈز عام طور پر ہوتے ہیں:", options: ["Sweet and soluble", "Tasteless and insoluble", "Crystalline and sweet", "Simple sugars"], answer: "Tasteless and insoluble" },
        { question: "Lactose, the main sugar in milk, is a disaccharide consisting of:", urdu_question: "لیکٹوز، دودھ میں اہم شکر، ایک ڈائی سیکرائیڈ ہے جو مشتمل ہے:", options: ["Two glucose units", "Glucose and fructose", "Glucose and galactose", "Two fructose units"], answer: "Glucose and galactose" },
        { question: "Which form of carbohydrate is used directly by muscles for energy?", urdu_question: "کاربوہائیڈریٹ کی کون سی شکل پٹھوں کے ذریعے توانائی کے لیے براہ راست استعمال ہوتی ہے؟", options: ["Starch", "Sucrose", "Glucose", "Cellulose"], answer: "Glucose" },
        { question: "Cotton is an example of pure:", urdu_question: "کپاس خالص کس کی مثال ہے؟", options: ["Starch", "Protein", "Lipid", "Cellulose"], answer: "Cellulose" },
        { question: "Dietary fiber, which helps in bowel function, is a type of:", urdu_question: "غذائی ریشہ، جو آنتوں کے کام میں مدد کرتا ہے، کس کی ایک قسم ہے؟", options: ["Protein", "Carbohydrate", "Fat", "Vitamin"], answer: "Carbohydrate" },
        { question: "Carbohydrates provide approximately how many kilojoules of energy per gram?", urdu_question: "کاربوہائیڈریٹس فی گرام تقریباً کتنے کلو جول توانائی فراہم کرتے ہیں؟", options: ["10 kJ", "17 kJ", "25 kJ", "37 kJ"], answer: "17 kJ" },
        { question: "The brain requires which molecule as its primary energy source?", urdu_question: "دماغ کو اپنی بنیادی توانائی کے ذریعہ کے طور پر کون سے مالیکیول کی ضرورت ہوتی ہے؟", options: ["Fatty acids", "Glucose", "Amino acids", "Ketones"], answer: "Glucose" },
        { question: "Where is starch commonly found?", urdu_question: "نشاستہ عام طور پر کہاں پایا جاتا ہے؟", options: ["Fruits and honey", "Milk and dairy", "Cereal crops like wheat and rice", "Animal tissues"], answer: "Cereal crops like wheat and rice" },
        { question: "Dextrose, used in IV drips, is another name for crystallized:", urdu_question: "ڈیکسٹروز، جو IV ڈرپس میں استعمال ہوتا ہے، کرسٹلائزڈ کس کا دوسرا نام ہے؟", options: ["Fructose", "Sucrose", "Glucose", "Lactose"], answer: "Glucose" },
        { question: "Which of the following is a function of carbohydrates in the body?", urdu_question: "مندرجہ ذیل میں سے کون سا جسم میں کاربوہائیڈریٹس کا ایک کام ہے؟", options: ["Building muscle tissue", "Regulating blood sugar levels", "Storing genetic information", "Acting as enzymes"], answer: "Regulating blood sugar levels" },
        { question: "Maltose is a disaccharide found in cereals, made of:", urdu_question: "مالٹوز اناج میں پایا جانے والا ایک ڈائی سیکرائیڈ ہے، جو بنا ہوتا ہے:", options: ["Two glucose molecules", "Glucose and fructose", "Two galactose molecules", "Glucose and galactose"], answer: "Two glucose molecules" },

        // Proteins (21-35)
        { question: "Proteins are highly complicated nitrogenous compounds made up of:", urdu_question: "پروٹین کس سے بنے ہوئے انتہائی پیچیدہ نائٹروجنی مرکبات ہیں؟", options: ["Fatty acids", "Monosaccharides", "Amino acids", "Nucleotides"], answer: "Amino acids" },
        { question: "The bond that links amino acids together in a protein is called a:", urdu_question: "پروٹین میں امینو ایسڈ کو ایک ساتھ جوڑنے والے بانڈ کو کیا کہتے ہیں؟", options: ["Glycosidic bond", "Ester linkage", "Peptide linkage", "Hydrogen bond"], answer: "Peptide linkage" },
        { question: "How many different amino acids are commonly found in proteins?", urdu_question: "پروٹین میں عام طور پر کتنے مختلف امینو ایسڈ پائے جاتے ہیں؟", options: ["10", "20", "30", "50"], answer: "20" },
        { question: "Amino acids that cannot be synthesized by the human body and must be supplied through diet are called:", urdu_question: "وہ امینو ایسڈ جو انسانی جسم میں ترکیب نہیں کیے جا سکتے اور خوراک کے ذریعے فراہم کیے جانے چاہئیں، کیا کہلاتے ہیں؟", options: ["Non-essential amino acids", "Essential amino acids", "Basic amino acids", "Acidic amino acids"], answer: "Essential amino acids" },
        { question: "About 50% of the dry weight of a cell is made up of:", urdu_question: "ایک خلیے کا تقریباً 50% خشک وزن کس سے بنا ہوتا ہے؟", options: ["Carbohydrates", "Lipids", "Proteins", "Nucleic acids"], answer: "Proteins" },
        { question: "Enzymes, which catalyze chemical reactions in the body, are a type of:", urdu_question: "اینزائمز، جو جسم میں کیمیائی تعاملات کو کیٹالائز کرتے ہیں، کس کی ایک قسم ہیں؟", options: ["Lipid", "Carbohydrate", "Protein", "Nucleic acid"], answer: "Protein" },
        { question: "Which of the following is a source of animal protein?", urdu_question: "مندرجہ ذیل میں سے کون سا حیوانی پروٹین کا ذریعہ ہے؟", options: ["Pulses and beans", "Meat, fish, and eggs", "Fruits and vegetables", "Cereals"], answer: "Meat, fish, and eggs" },
        { question: "Hides are proteins that are used to make leather through a process called:", urdu_question: "کھالیں پروٹین ہوتی ہیں جنہیں چمڑا بنانے کے لیے استعمال کیا جاتا ہے، اس عمل کو کیا کہتے ہیں؟", options: ["Hydrolysis", "Tanning", "Fermentation", "Polymerization"], answer: "Tanning" },
        { question: "Gelatin, used in bakery items, is obtained from which protein source?", urdu_question: "جیلیٹن، جو بیکری کی اشیاء میں استعمال ہوتا ہے، کس پروٹین کے ذریعہ سے حاصل کیا جاتا ہے؟", options: ["Plants", "Hides", "Bones", "Milk"], answer: "Bones" },
        { question: "Which elements are always found in proteins?", urdu_question: "پروٹین میں ہمیشہ کون سے عناصر پائے جاتے ہیں؟", options: ["Carbon, Hydrogen, Phosphorus", "Carbon, Hydrogen, Oxygen, Nitrogen", "Carbon, Oxygen, Sulphur", "Carbon, Nitrogen, Phosphorus"], answer: "Carbon, Hydrogen, Oxygen, Nitrogen" },
        { question: "The general structure of an amino acid contains which two functional groups?", urdu_question: "ایک امینو ایسڈ کی عمومی ساخت میں کون سے دو فنکشنل گروپس ہوتے ہیں؟", options: ["An amino group and an ether group", "An amino group and a carboxyl group", "A carboxyl group and an alcohol group", "An aldehyde group and a ketone group"], answer: "An amino group and a carboxyl group" },
        { question: "What is the building block of proteins?", urdu_question: "پروٹین کا بنیادی جزو کیا ہے؟", options: ["Glucose", "Fatty Acid", "Amino Acid", "Nucleotide"], answer: "Amino Acid" },
        { question: "Which of the following is a source of plant protein?", urdu_question: "مندرجہ ذیل میں سے کون سا پودے سے حاصل کردہ پروٹین کا ذریعہ ہے؟", options: ["Eggs", "Fish", "Pulses", "Milk"], answer: "Pulses" },
        { question: "The peptide linkage is formed by the elimination of what molecule?", urdu_question: "پیپٹائیڈ بانڈ کس مالیکیول کے اخراج سے بنتا ہے؟", options: ["Ammonia", "Water", "Carbon dioxide", "Hydrogen"], answer: "Water" },
        { question: "Proteins are essential for the formation of:", urdu_question: "پروٹین کس کی تشکیل کے لیے ضروری ہیں؟", options: ["Protoplasm", "Starch", "Oils", "Sugars"], answer: "Protoplasm" },

        // Lipids (36-45)
        { question: "Lipids are macromolecules made up of:", urdu_question: "لپڈز کس سے بنے میکرو مالیکیولز ہیں؟", options: ["Amino acids", "Fatty acids", "Monosaccharides", "Glycerol only"], answer: "Fatty acids" },
        { question: "Oils and fats are esters of fatty acids with:", urdu_question: "تیل اور چربی فیٹی ایسڈ کے ایسٹرز ہیں، کس کے ساتھ؟", options: ["Ethanol", "Methanol", "Glycerol", "Glucose"], answer: "Glycerol" },
        { question: "Fats and oils are also known as:", urdu_question: "چربی اور تیل کو اور کس نام سے جانا جاتا ہے؟", options: ["Polypeptides", "Polysaccharides", "Triglycerides", "Dinucleotides"], answer: "Triglycerides" },
        { question: "What is the physical state of fats at room temperature?", urdu_question: "کمرے کے درجہ حرارت پر چربی کی طبعی حالت کیا ہوتی ہے؟", options: ["Liquid", "Solid", "Gas", "Plasma"], answer: "Solid" },
        { question: "Oils are triglycerides of which type of fatty acids?", urdu_question: "تیل کس قسم کے فیٹی ایسڈز کے ٹرائی گلیسرائیڈز ہیں؟", options: ["Saturated fatty acids", "Unsaturated fatty acids", "Short-chain fatty acids", "Aromatic fatty acids"], answer: "Unsaturated fatty acids" },
        { question: "Which of the following vitamins are fat-soluble?", urdu_question: "مندرجہ ذیل میں سے کون سے وٹامنز چربی میں حل پذیر ہیں؟", options: ["Vitamins B and C", "Vitamins A, D, and E", "Only Vitamin C", "Only Vitamin B12"], answer: "Vitamins A, D, and E" },
        { question: "The hydrogenation of vegetable oils in the presence of a nickel catalyst produces:", urdu_question: "نکل کیٹالسٹ کی موجودگی میں نباتاتی تیل کی ہائیڈروجنیشن سے کیا بنتا ہے؟", options: ["Vegetable ghee (solid fat)", "Animal fat", "Soap", "Margarine"], answer: "Vegetable ghee (solid fat)" },
        { question: "Which of these is a major source of lipids?", urdu_question: "ان میں سے کون سا لپڈز کا ایک بڑا ذریعہ ہے؟", options: ["Cereals", "Pulses", "Adipose tissue and plant seeds", "Fruits"], answer: "Adipose tissue and plant seeds" },
        { question: "Lipids stored in the body act as:", urdu_question: "جسم میں ذخیرہ شدہ لپڈز کس طور پر کام کرتے ہیں؟", options: ["Enzymes", "Genetic material", "Insulators and energy reserves", "Oxygen carriers"], answer: "Insulators and energy reserves" },
        { question: "Animal fats are commonly used in which industry?", urdu_question: "حیوانی چربی عام طور پر کس صنعت میں استعمال ہوتی ہے؟", options: ["Fertilizer industry", "Soap industry", "Plastics industry", "Pharmaceutical industry"], answer: "Soap industry" },

        // Nucleic Acids & Vitamins (46-60)
        { question: "The two types of nucleic acids are:", urdu_question: "نیوکلک ایسڈ کی دو اقسام ہیں:", options: ["RNA and Proteins", "DNA and Proteins", "DNA and RNA", "DNA and Lipids"], answer: "DNA and RNA" },
        { question: "The building blocks of nucleic acids are called:", urdu_question: "نیوکلک ایسڈ کے بنیادی اجزاء کیا کہلاتے ہیں؟", options: ["Amino acids", "Fatty acids", "Monosaccharides", "Nucleotides"], answer: "Nucleotides" },
        { question: "Which of the following is NOT a component of a nucleotide?", urdu_question: "مندرجہ ذیل میں سے کون سا نیوکلیوٹائیڈ کا جزو نہیں ہے؟", options: ["A nitrogenous base", "A pentose sugar", "A phosphate group", "An amino acid"], answer: "An amino acid" },
        { question: "What is the primary function of DNA?", urdu_question: "ڈی این اے کا بنیادی کام کیا ہے؟", options: ["To catalyze reactions", "To store and transmit genetic information", "To provide immediate energy", "To form cell membranes"], answer: "To store and transmit genetic information" },
        { question: "The structure of DNA is described as a:", urdu_question: "ڈی این اے کی ساخت کو کس طرح بیان کیا جاتا ہے؟", options: ["Single strand", "Double helix", "Beta-pleated sheet", "Alpha helix"], answer: "Double helix" },
        { question: "What is the role of RNA in the cell?", urdu_question: "خلیے میں آر این اے کا کیا کردار ہے؟", options: ["Permanent storage of genetic code", "Acting as a messenger to build proteins", "Forming the cell wall", "Storing energy"], answer: "Acting as a messenger to build proteins" },
        { question: "Which sugar is found in DNA?", urdu_question: "ڈی این اے میں کون سی شکر پائی جاتی ہے؟", options: ["Ribose", "Deoxyribose", "Glucose", "Fructose"], answer: "Deoxyribose" },
        { question: "Vitamins are essential organic substances needed for:", urdu_question: "وٹامنز کس کے لیے ضروری نامیاتی مادے ہیں؟", options: ["Providing bulk energy", "Normal growth and metabolism", "Building large muscles", "Storing genetic information"], answer: "Normal growth and metabolism" },
        { question: "Vitamins are broadly classified into which two categories?", urdu_question: "وٹامنز کو وسیع طور پر کن دو اقسام میں تقسیم کیا جاتا ہے؟", options: ["Acidic and Basic", "Essential and Non-essential", "Fat-soluble and Water-soluble", "Natural and Synthetic"], answer: "Fat-soluble and Water-soluble" },
        { question: "Which of the following is a water-soluble vitamin?", urdu_question: "مندرجہ ذیل میں سے کون سا پانی میں حل پذیر وٹامن ہے؟", options: ["Vitamin A", "Vitamin D", "Vitamin C", "Vitamin K"], answer: "Vitamin C" },
        { question: "A deficiency of Vitamin A can lead to:", urdu_question: "وٹامن اے کی کمی سے کیا ہو سکتا ہے؟", options: ["Rickets", "Scurvy", "Night blindness", "Beri-beri"], answer: "Night blindness" },
        { question: "Rickets, a disease affecting bones, is caused by a deficiency of:", urdu_question: "رکٹس، ہڈیوں کو متاثر کرنے والی ایک بیماری، کس کی کمی کی وجہ سے ہوتی ہے؟", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], answer: "Vitamin D" },
        { question: "Water-soluble vitamins, if taken in excess, are:", urdu_question: "پانی میں حل پذیر وٹامنز، اگر زیادہ مقدار میں لیے جائیں، تو وہ:", options: ["Stored in the liver", "Toxic and cause diseases", "Rapidly excreted from the body", "Converted to fat"], answer: "Rapidly excreted from the body" },
        { question: "The 'genetic code of life' is stored in which molecule?", urdu_question: "'زندگی کا جینیاتی کوڈ' کس مالیکیول میں ذخیرہ ہوتا ہے؟", options: ["Protein", "RNA", "DNA", "Carbohydrate"], answer: "DNA" },
        { question: "Enzymes used in detergents to break down stains are a type of:", urdu_question: "صابن میں داغ دھبے توڑنے کے لیے استعمال ہونے والے اینزائمز کس کی ایک قسم ہیں؟", options: ["Lipase", "Amylase", "Protease", "All of the above"], answer: "All of the above" },
    ];


    // DOM Elements
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const startBtn = document.getElementById('start-btn');
    const nameEntry = document.getElementById('name_entry');
    const phoneEntry = document.getElementById('phone_entry');
    const welcomeMessage = document.getElementById('welcome-message');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = optionsContainer.getElementsByClassName('option-btn');
    const feedbackLabel = document.getElementById('feedback-label');

    // Modal elements
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    // Quiz State
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let shuffledQuestions = [];
    let questionTimer;

    // --- Functions ---

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (userName === "" || phoneNumber === "") {
            alert("Please enter both your name and phone number.");
            return;
        }

        loginScreen.style.display = 'none';
        quizScreen.style.display = 'flex';
        welcomeMessage.textContent = `Welcome, ${userName}!`;
        
        // Reset and start quiz
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        scoreLabel.textContent = `Score: 0`;
        shuffledQuestions = [...questions_data].sort(() => Math.random() - 0.5);
        
        displayQuestion();
    }

    function displayQuestion() {
        // Clear previous feedback and styles
        feedbackLabel.textContent = '';
        feedbackLabel.className = '';
        Array.from(optionButtons).forEach(btn => {
            btn.disabled = false;
            btn.className = 'option-btn';
        });

        if (currentQuestionIndex >= shuffledQuestions.length) {
            showFinalResults();
            return;
        }

        progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
        const qData = shuffledQuestions[currentQuestionIndex];
        
        questionEng.textContent = qData.question;
        questionUrdu.textContent = qData.urdu_question;

        const options = [...qData.options].sort(() => Math.random() - 0.5);
        for (let i = 0; i < optionButtons.length; i++) {
            optionButtons[i].textContent = options[i];
            optionButtons[i].onclick = () => checkAnswer(options[i]);
        }
    }

    function checkAnswer(selectedOption) {
        clearTimeout(questionTimer);
        Array.from(optionButtons).forEach(btn => btn.disabled = true);

        const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedOption === correctAnswer) {
            score += 5;
            correctAnswersCount++;
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.className = 'correct';
        } else {
            incorrectAnswersCount++;
            feedbackLabel.textContent = `Wrong! Correct answer: ${correctAnswer}`;
            feedbackLabel.className = 'wrong';
        }
        
        // Highlight answers
        Array.from(optionButtons).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedOption) {
                btn.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        questionTimer = setTimeout(nextQuestion, 3000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQuestions = shuffledQuestions.length;
        const totalPossibleScore = totalQuestions * 5;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalPossibleScore}\n` +
                        `تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔`;
        alert(message);
        
        // Go back to login screen
        quizScreen.style.display = 'none';
        loginScreen.style.display = 'block';
    }

    function showRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${attempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Current Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage Score: ${percentage.toFixed(2)}%`;
        
        recordModal.style.display = 'block';
    }

    function printRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;
        
        const fileContent = `--- Player Quiz Record ---\n` +
            `Player Name: ${userName}\n` +
            `Phone Number: ${phoneNumber}\n` +
            `--------------------------\n` +
            `Chapter: Biochemistry\n` +
            `Questions Attempted: ${attempted}\n` +
            `Correct Answers: ${correctAnswersCount}\n` +
            `Incorrect Answers: ${incorrectAnswersCount}\n` +
            `Final Score: ${score}\n` +
            `Percentage: ${percentage.toFixed(2)}%\n` +
            `--------------------------\n`;
            
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${userName}_Biochemistry_Record.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    }


    // --- Event Listeners ---
    startBtn.addEventListener('click', startQuiz);
    viewRecordBtn.addEventListener('click', showRecord);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});