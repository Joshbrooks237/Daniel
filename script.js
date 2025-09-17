// Daniel Bible Study - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const headerOffset = 80;
            const elementPosition = targetSection.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });

    // Interactive factoids
    const factoids = document.querySelectorAll('.factoid');
    factoids.forEach(factoid => {
        factoid.addEventListener('click', function() {
            this.classList.toggle('expanded');
            const icon = this.querySelector('strong::before');
            // Add some animation
            this.style.transform = this.classList.contains('expanded') ? 'scale(1.02)' : 'scale(1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Quiz functionality
    const quizQuestions = [
        {
            question: "What was Daniel's Babylonian name?",
            options: ["Belteshazzar", "Hananiah", "Mishael", "Azariah"],
            answer: 0
        },
        {
            question: "Which king had the famous dream about the statue?",
            options: ["Nebuchadnezzar", "Darius", "Belshazzar", "Cyrus"],
            answer: 0
        },
        {
            question: "What miraculous event happened to Daniel in the lion's den?",
            options: ["He was eaten", "He tamed the lions", "God shut the lions' mouths", "The lions became friendly"],
            answer: 2
        },
        {
            question: "How many years did Daniel serve in government?",
            options: ["10 years", "25 years", "50 years", "Over 70 years"],
            answer: 3
        }
    ];

    let currentQuestion = 0;
    let score = 0;

    function createQuiz() {
        const quizSection = document.createElement('section');
        quizSection.id = 'quiz';
        quizSection.innerHTML = `
            <h2>Bible Study Quiz</h2>
            <div id="quiz-container">
                <div id="question"></div>
                <div id="options"></div>
                <div id="result"></div>
                <button id="next-btn" style="display: none;">Next Question</button>
                <div id="score" style="display: none;"></div>
            </div>
        `;

        document.querySelector('main').appendChild(quizSection);

        // Add start quiz button to navigation
        const nav = document.querySelector('nav ul');
        const quizLink = document.createElement('li');
        quizLink.innerHTML = '<a href="#quiz">Take Quiz</a>';
        nav.appendChild(quizLink);

        quizLink.querySelector('a').addEventListener('click', function(e) {
            e.preventDefault();
            showQuestion();
            document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
        });

        document.getElementById('next-btn').addEventListener('click', nextQuestion);
    }

    function showQuestion() {
        if (currentQuestion >= quizQuestions.length) {
            showFinalScore();
            return;
        }

        const question = quizQuestions[currentQuestion];
        document.getElementById('question').textContent = question.question;
        document.getElementById('result').textContent = '';

        const optionsContainer = document.getElementById('options');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.className = 'quiz-option';
            button.addEventListener('click', () => checkAnswer(index));
            optionsContainer.appendChild(button);
        });

        document.getElementById('next-btn').style.display = 'none';
    }

    function checkAnswer(selectedIndex) {
        const question = quizQuestions[currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        const resultDiv = document.getElementById('result');

        options.forEach((option, index) => {
            option.disabled = true;
            if (index === question.answer) {
                option.style.background = '#d4edda';
                option.style.borderColor = '#c3e6cb';
            } else if (index === selectedIndex) {
                option.style.background = '#f8d7da';
                option.style.borderColor = '#f5c6cb';
            }
        });

        if (selectedIndex === question.answer) {
            score++;
            resultDiv.innerHTML = '<p style="color: #155724; font-weight: bold;">✅ Correct! Well done!</p>';
        } else {
            resultDiv.innerHTML = '<p style="color: #721c24; font-weight: bold;">❌ Not quite. The correct answer is: ' + question.options[question.answer] + '</p>';
        }

        document.getElementById('next-btn').style.display = 'block';
    }

    function nextQuestion() {
        currentQuestion++;
        showQuestion();
    }

    function showFinalScore() {
        const percentage = Math.round((score / quizQuestions.length) * 100);
        const scoreDiv = document.getElementById('score');
        scoreDiv.innerHTML = `
            <h3>Quiz Complete!</h3>
            <p>You scored ${score} out of ${quizQuestions.length} (${percentage}%)</p>
            <p>${percentage >= 80 ? 'Excellent work! 🎉' : percentage >= 60 ? 'Good job! 👍' : 'Keep studying! 📚'}</p>
            <button onclick="location.reload()">Take Quiz Again</button>
        `;
        scoreDiv.style.display = 'block';
        document.getElementById('question').style.display = 'none';
        document.getElementById('options').style.display = 'none';
        document.getElementById('next-btn').style.display = 'none';
    }

    // Add hover effects for factoid cards
    const factoidCards = document.querySelectorAll('.factoid-card');
    factoidCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(1deg)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Initialize quiz
    createQuiz();

    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            const currentSection = getCurrentVisibleSection();
            const nextSection = currentSection.nextElementSibling;
            if (nextSection && nextSection.tagName === 'SECTION') {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const currentSection = getCurrentVisibleSection();
            const prevSection = currentSection.previousElementSibling;
            if (prevSection && prevSection.tagName === 'SECTION') {
                prevSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });

    function getCurrentVisibleSection() {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 100;

        for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (section.offsetTop <= scrollPosition) {
                return section;
            }
        }
        return sections[0];
    }

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });

    // Add print functionality
    const printBtn = document.createElement('button');
    printBtn.textContent = '🖨️ Print Study Guide';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
        box-shadow: var(--shadow);
        z-index: 1000;
    `;
    printBtn.addEventListener('click', () => window.print());
    document.body.appendChild(printBtn);

    // Add progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--accent-color);
        z-index: 1000;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = progress + '%';
    });
});
