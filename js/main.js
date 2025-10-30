/**
 * RAKETA DIGITAL - ЯНДЕКС.ДЗЕН LANDING PAGE
 * Main JavaScript File
 */

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// ============================================================================
// HEADER SCROLL
// ============================================================================

const header = document.getElementById('header');
let lastScrollTop = 0;

window.addEventListener('scroll', debounce(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
}, 10));

// ============================================================================
// MOBILE MENU
// ============================================================================

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
    });
}

// ============================================================================
// SMOOTH SCROLL
// ============================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (nav.classList.contains('active')) {
                burger.classList.remove('active');
                nav.classList.remove('active');
            }
        }
    });
});

// ============================================================================
// ANIMATED COUNTERS
// ============================================================================

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target % 1 === 0 ? target : target.toFixed(1);
        }
    };
    
    updateCounter();
}

const counters = document.querySelectorAll('.stat-card__value[data-target]');
let countersAnimated = false;

window.addEventListener('scroll', debounce(() => {
    if (!countersAnimated && counters.length > 0) {
        const firstCounter = counters[0].closest('.stat-card');
        if (isInViewport(firstCounter)) {
            counters.forEach(counter => animateCounter(counter));
            countersAnimated = true;
        }
    }
}, 100));

// ============================================================================
// ACCORDION
// ============================================================================

const accordionHeaders = document.querySelectorAll('.accordion-header, .faq-question');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.closest('.accordion-item, .faq-item');
        const isActive = item.classList.contains('active');
        
        // Close all other accordions in the same container
        const container = item.closest('.accordion, .faq-grid, .faq-column');
        if (container) {
            container.querySelectorAll('.accordion-item.active, .faq-item.active').forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove('active');
                }
            });
        }
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ============================================================================
// TABS (CASES)
// ============================================================================

const caseTabs = document.querySelectorAll('.case-tab');

caseTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const caseCard = tab.closest('.case-card');
        const tabName = tab.getAttribute('data-tab');
        
        // Remove active class from all tabs
        caseCard.querySelectorAll('.case-tab').forEach(t => t.classList.remove('case-tab--active'));
        
        // Add active class to clicked tab
        tab.classList.add('case-tab--active');
        
        // Hide all tab contents
        caseCard.querySelectorAll('.case-tab-content').forEach(content => {
            content.classList.remove('case-tab-content--active');
        });
        
        // Show selected tab content
        const activeContent = caseCard.querySelector(`#${tabName}`);
        if (activeContent) {
            activeContent.classList.add('case-tab-content--active');
        }
    });
});

// ============================================================================
// PRICING COMPARISON
// ============================================================================

const showComparison = document.getElementById('showComparison');
const comparisonTable = document.getElementById('comparisonTable');

if (showComparison && comparisonTable) {
    showComparison.addEventListener('click', () => {
        const isVisible = comparisonTable.style.display === 'block';
        comparisonTable.style.display = isVisible ? 'none' : 'block';
        showComparison.innerHTML = isVisible 
            ? 'Сравнить все тарифы <i class="fas fa-chevron-down"></i>'
            : 'Скрыть сравнение <i class="fas fa-chevron-up"></i>';
    });
}

// ============================================================================
// QUIZ
// ============================================================================

const quizIntro = document.getElementById('quizIntro');
const quizContent = document.getElementById('quizContent');
const quizStart = document.getElementById('quizStart');
const quizStep = document.getElementById('quizStep');
const quizProgressFill = document.getElementById('quizProgressFill');
const quizCurrentStep = document.getElementById('quizCurrentStep');
const quizTotalSteps = document.getElementById('quizTotalSteps');

let currentQuizStep = 0;
const quizAnswers = {};

const quizQuestions = [
    {
        question: 'В какой нише планируете канал?',
        options: [
            'Бизнес и финансы',
            'Недвижимость и ремонт',
            'Семья и дети',
            'Кулинария и рецепты',
            'Здоровье и фитнес',
            'Авто и мото',
            'Путешествия',
            'Красота и уход',
            'Образование и саморазвитие',
            'Другое'
        ]
    },
    {
        question: 'Есть ли уже канал в Дзене?',
        options: [
            { text: 'Да, более 1000 подписчиков', score: 2 },
            { text: 'Да, менее 1000 подписчиков', score: 1 },
            { text: 'Нет, запускаем с нуля', score: 0 }
        ]
    },
    {
        question: 'Какая главная цель?',
        options: [
            { text: 'Монетизация контента', score: 3 },
            { text: 'Трафик на сайт/бизнес', score: 2 },
            { text: 'Личный бренд', score: 1 },
            { text: 'Продажа инфопродуктов', score: 3 }
        ]
    },
    {
        question: 'Кто будет создавать контент?',
        options: [
            { text: 'Нужна полная помощь (дизайн, тексты, видео)', score: 3 },
            { text: 'Есть фото/видео, нужна адаптация', score: 1 },
            { text: 'Справляемся сами, нужна только стратегия', score: 0 }
        ]
    },
    {
        question: 'Как часто готовы публиковаться?',
        options: [
            { text: 'Ежедневно', score: 3 },
            { text: '3-4 раза в неделю', score: 2 },
            { text: '1-2 раза в неделю', score: 1 }
        ]
    },
    {
        question: 'Бюджет на контент-продакшн?',
        options: [
            { text: 'До 40 000 ₽/мес', tariff: 'start' },
            { text: '40 000 - 80 000 ₽/мес', tariff: 'standard' },
            { text: '80 000 - 150 000 ₽/мес', tariff: 'premium' },
            { text: 'Более 150 000 ₽/мес', tariff: 'custom' }
        ]
    },
    {
        question: 'Когда хотите выйти на монетизацию?',
        options: [
            { text: 'Уже есть монетизация', score: 0 },
            { text: 'Через 1-2 месяца', score: 2 },
            { text: 'Через 3-6 месяцев', score: 1 }
        ]
    }
];

function renderQuizStep(stepIndex) {
    if (stepIndex >= quizQuestions.length) {
        showQuizContact();
        return;
    }
    
    const question = quizQuestions[stepIndex];
    const progress = ((stepIndex + 1) / quizQuestions.length) * 100;
    
    quizProgressFill.style.width = `${progress}%`;
    quizCurrentStep.textContent = stepIndex + 1;
    
    let html = `
        <div class="quiz__question">
            <h3 class="quiz__question-title">${question.question}</h3>
            <div class="quiz__options">
    `;
    
    question.options.forEach((option, index) => {
        const optionText = typeof option === 'string' ? option : option.text;
        html += `
            <button class="quiz__option" data-index="${index}">
                ${optionText}
            </button>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    quizStep.innerHTML = html;
    
    // Add event listeners to options
    document.querySelectorAll('.quiz__option').forEach(button => {
        button.addEventListener('click', (e) => {
            const optionIndex = parseInt(e.target.getAttribute('data-index'));
            const selectedOption = question.options[optionIndex];
            
            quizAnswers[`question_${stepIndex}`] = typeof selectedOption === 'string' 
                ? selectedOption 
                : selectedOption.text;
            
            if (typeof selectedOption === 'object' && selectedOption.score !== undefined) {
                quizAnswers.score = (quizAnswers.score || 0) + selectedOption.score;
            }
            
            if (typeof selectedOption === 'object' && selectedOption.tariff) {
                quizAnswers.recommendedTariff = selectedOption.tariff;
            }
            
            currentQuizStep++;
            setTimeout(() => renderQuizStep(currentQuizStep), 300);
        });
    });
}

function showQuizContact() {
    quizProgressFill.style.width = '100%';
    quizCurrentStep.textContent = quizQuestions.length;
    
    quizStep.innerHTML = `
        <div class="quiz__contact">
            <h3 class="quiz__contact-title">Осталось совсем чуть-чуть! 🎉</h3>
            <p class="quiz__contact-subtitle">
                Куда отправить персональный расчёт дохода<br>
                и стратегию продвижения?
            </p>
            
            <form class="quiz__form" id="quizForm">
                <div class="form-group">
                    <label for="quizName">Ваше имя *</label>
                    <input type="text" id="quizName" required>
                </div>
                
                <div class="form-group">
                    <label for="quizPhone">Телефон *</label>
                    <input type="tel" id="quizPhone" placeholder="+7 (___) ___-__-__" required>
                </div>
                
                <div class="form-group">
                    <label>Удобный мессенджер:</label>
                    <div class="quiz__messengers">
                        <label class="radio">
                            <input type="radio" name="messenger" value="telegram" checked>
                            <span>Telegram</span>
                        </label>
                        <label class="radio">
                            <input type="radio" name="messenger" value="whatsapp">
                            <span>WhatsApp</span>
                        </label>
                        <label class="radio">
                            <input type="radio" name="messenger" value="viber">
                            <span>Viber</span>
                        </label>
                    </div>
                </div>
                
                <div class="form-group form-group--checkbox">
                    <label class="checkbox">
                        <input type="checkbox" required>
                        <span class="checkbox-custom"></span>
                        <span class="checkbox-text">Согласен на обработку персональных данных</span>
                    </label>
                </div>
                
                <button type="submit" class="btn btn--primary btn--xl btn--full">
                    Получить расчёт и стратегию
                </button>
                
                <p class="quiz__note">
                    ⚡ Ответим в течение 15 минут в рабочее время
                </p>
            </form>
        </div>
    `;
    
    const quizForm = document.getElementById('quizForm');
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        quizAnswers.name = document.getElementById('quizName').value;
        quizAnswers.phone = document.getElementById('quizPhone').value;
        quizAnswers.messenger = document.querySelector('input[name="messenger"]:checked').value;
        
        showQuizResult();
        
        console.log('Quiz answers:', quizAnswers);
        // Here you would send data to your backend/CRM
    });
    
    // Phone mask
    const phoneInput = document.getElementById('quizPhone');
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value[0] === '7' || value[0] === '8') {
                value = '7' + value.substring(1);
            }
            value = value.substring(0, 11);
            
            let formatted = '+7';
            if (value.length > 1) {
                formatted += ' (' + value.substring(1, 4);
            }
            if (value.length >= 4) {
                formatted += ') ' + value.substring(4, 7);
            }
            if (value.length >= 7) {
                formatted += '-' + value.substring(7, 9);
            }
            if (value.length >= 9) {
                formatted += '-' + value.substring(9, 11);
            }
            
            e.target.value = formatted;
        }
    });
}

function showQuizResult() {
    // Calculate recommended tariff
    let tariff = 'Стандарт';
    let budget = '60 000 - 85 000';
    let timeline = '2-3 месяца';
    let estimatedIncome = '75 000 - 120 000';
    
    const score = quizAnswers.score || 0;
    
    if (quizAnswers.recommendedTariff === 'start' || score <= 5) {
        tariff = 'Старт';
        budget = '40 000 - 60 000';
        timeline = '3-4 месяца';
        estimatedIncome = '50 000 - 80 000';
    } else if (quizAnswers.recommendedTariff === 'premium' || score >= 10) {
        tariff = 'Премиум';
        budget = '130 000+';
        timeline = '1-2 месяца';
        estimatedIncome = '120 000 - 200 000';
    } else if (quizAnswers.recommendedTariff === 'custom') {
        tariff = 'Индивидуальный';
        budget = '150 000+';
        timeline = '1-2 месяца';
        estimatedIncome = '150 000 - 250 000';
    }
    
    quizStep.innerHTML = `
        <div class="quiz__result">
            <div class="quiz__result-icon">🎉</div>
            <h3 class="quiz__result-title">Спасибо! Ваш расчёт готов</h3>
            <p class="quiz__result-subtitle">
                Мы отправим персональную стратегию и прогноз дохода<br>
                в <strong>${quizAnswers.messenger.toUpperCase()}</strong> в течение 15 минут
            </p>
            
            <div class="quiz__result-box">
                <h4>Предварительный расчёт:</h4>
                <div class="quiz__result-item">
                    <div class="quiz__result-label">Рекомендуемый тариф:</div>
                    <div class="quiz__result-value">${tariff}</div>
                </div>
                <div class="quiz__result-item">
                    <div class="quiz__result-label">Примерный бюджет:</div>
                    <div class="quiz__result-value">${budget} ₽/мес</div>
                </div>
                <div class="quiz__result-item">
                    <div class="quiz__result-label">Срок выхода на монетизацию:</div>
                    <div class="quiz__result-value">${timeline}</div>
                </div>
                <div class="quiz__result-item">
                    <div class="quiz__result-label">Прогноз дохода:</div>
                    <div class="quiz__result-value">${estimatedIncome} ₽/мес</div>
                </div>
            </div>
            
            <div class="quiz__result-bonus">
                <h4>А пока вы ждёте — заберите бонус:</h4>
                <a href="#" class="btn btn--outline">
                    Скачать гайд "Как запустить канал в Дзене"
                </a>
            </div>
            
            <p class="quiz__result-footer">
                Или сразу запишитесь на бесплатную консультацию:<br>
                <a href="#form" class="btn btn--primary">Забронировать созвон</a>
            </p>
        </div>
    `;
}

if (quizStart) {
    quizStart.addEventListener('click', () => {
        quizIntro.style.display = 'none';
        quizContent.style.display = 'block';
        quizTotalSteps.textContent = quizQuestions.length;
        renderQuizStep(0);
    });
}

// ============================================================================
// FORM VALIDATION & SUBMISSION
// ============================================================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const phoneInput = contactForm.querySelector('#phone');
    
    // Phone mask
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = '7' + value.substring(1);
                }
                value = value.substring(0, 11);
                
                let formatted = '+7';
                if (value.length > 1) {
                    formatted += ' (' + value.substring(1, 4);
                }
                if (value.length >= 4) {
                    formatted += ') ' + value.substring(4, 7);
                }
                if (value.length >= 7) {
                    formatted += '-' + value.substring(7, 9);
                }
                if (value.length >= 9) {
                    formatted += '-' + value.substring(9, 11);
                }
                
                e.target.value = formatted;
            }
        });
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Спасибо за заявку! Мы свяжемся с вами в течение 2 часов.');
        
        contactForm.reset();
        
        // Here you would send data to your backend/CRM
        // Example: fetch('/api/submit', { method: 'POST', body: JSON.stringify(data) })
    });
}

// ============================================================================
// STICKY CTA & SCROLL TO TOP
// ============================================================================

const stickyCta = document.getElementById('stickyCta');
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', debounce(() => {
    const scrollPosition = window.pageYOffset;
    
    if (scrollPosition > 500) {
        stickyCta.classList.add('visible');
        scrollTop.classList.add('visible');
    } else {
        stickyCta.classList.remove('visible');
        scrollTop.classList.remove('visible');
    }
}, 100));

if (scrollTop) {
    scrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================================================
// EXIT POPUP
// ============================================================================

const exitPopup = document.getElementById('exitPopup');
const exitPopupClose = document.getElementById('exitPopupClose');
const exitPopupSkip = document.getElementById('exitPopupSkip');
let exitPopupShown = false;

function showExitPopup() {
    if (!exitPopupShown) {
        exitPopup.classList.add('active');
        exitPopupShown = true;
        
        // Set cookie to not show again for 7 days
        document.cookie = 'exitPopupShown=true; max-age=' + (60 * 60 * 24 * 7) + '; path=/';
    }
}

function hideExitPopup() {
    exitPopup.classList.remove('active');
}

// Check if popup was already shown
if (document.cookie.indexOf('exitPopupShown=true') === -1) {
    // Show popup on exit intent
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY <= 0 && !exitPopupShown) {
            showExitPopup();
        }
    });
}

if (exitPopupClose) {
    exitPopupClose.addEventListener('click', hideExitPopup);
}

if (exitPopupSkip) {
    exitPopupSkip.addEventListener('click', (e) => {
        e.preventDefault();
        hideExitPopup();
    });
}

exitPopup.querySelector('.exit-popup__overlay').addEventListener('click', hideExitPopup);

// Exit popup form
const exitPopupForm = exitPopup.querySelector('.exit-popup__form');
if (exitPopupForm) {
    exitPopupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = exitPopupForm.querySelector('input[type="email"]').value;
        
        console.log('Exit popup email:', email);
        
        alert('Спасибо! Гайд отправлен на ваш email.');
        hideExitPopup();
        
        // Here you would send email to your backend
    });
}

// ============================================================================
// MOBILE MESSENGER SELECTOR
// ============================================================================

const mobileMessenger = document.getElementById('mobileMessenger');

if (mobileMessenger) {
    mobileMessenger.addEventListener('click', (e) => {
        e.preventDefault();
        
        const messengers = [
            { name: 'Telegram', url: 'https://t.me/raketadigital' },
            { name: 'WhatsApp', url: 'https://wa.me/79XXXXXXXXX' },
            { name: 'Viber', url: 'viber://chat?number=79XXXXXXXXX' }
        ];
        
        const choice = confirm('Выберите мессенджер:\n\n1. Telegram\n2. WhatsApp\n3. Viber\n\nНажмите OK для Telegram, Cancel для других');
        
        if (choice) {
            window.location.href = messengers[0].url;
        } else {
            const whatsappChoice = confirm('WhatsApp (OK) или Viber (Cancel)?');
            window.location.href = whatsappChoice ? messengers[1].url : messengers[2].url;
        }
    });
}

// ============================================================================
// FADE IN ANIMATIONS
// ============================================================================

const fadeElements = document.querySelectorAll('.stat-card, .feature-card, .advantage-card, .niche-card, .review-card');

window.addEventListener('scroll', debounce(() => {
    fadeElements.forEach(element => {
        if (isInViewport(element) && !element.classList.contains('visible')) {
            element.classList.add('fade-in');
            setTimeout(() => {
                element.classList.add('visible');
            }, 100);
        }
    });
}, 100));

// ============================================================================
// CONSOLE LOG
// ============================================================================

console.log('%c🚀 Raketa Digital - Яндекс.Дзен Landing Page', 'color: #FFCC00; font-size: 20px; font-weight: bold;');
console.log('%cПроект готов к запуску!', 'color: #FF6600; font-size: 14px;');
console.log('Все интерактивные элементы загружены и работают.');

// ============================================================================
// NEWSLETTER FORM
// ============================================================================

const newsletterForm = document.querySelector('.newsletter__form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        console.log('Newsletter subscription:', email);
        
        alert('Спасибо за подписку! Первое письмо придёт в течение 24 часов.');
        newsletterForm.reset();
        
        // Here you would send email to your backend/newsletter service
    });
}