const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const backToTop = document.getElementById('backToTop');
const header = document.getElementById('header');
const modeToggle = document.getElementById('modeToggle');
const typingTarget = document.getElementById('typing');
const sections = document.querySelectorAll('section');
const rippleElements = document.querySelectorAll('[data-ripple]');
const yearSpan = document.getElementById('year');

const typingTexts = [
    'AI & Machine Learning Enthusiast',
    'Web Developer',
    'Data-Driven Problem Solver'
];
let typingIndex = 0;
let charIndex = 0;
let typingDirection = 1;
let typingTimer = null;

yearSpan.textContent = new Date().getFullYear();

navLinks.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
        if (nav.classList.contains('open')) {
            nav.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });
});

hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    hamburger.classList.toggle('active');
});

function handleScroll() {
    const scrolled = window.scrollY;
    if (scrolled > 320) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

window.addEventListener('scroll', handleScroll);

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function setActiveNav() {
    const offset = header.offsetHeight + 24;
    let currentId = '#home';
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top - offset <= 0) {
            currentId = `#${section.id}`;
        }
    });

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', setActiveNav);

function typeText() {
    const currentText = typingTexts[typingIndex];
    typingTarget.textContent = currentText.slice(0, charIndex);

    if (typingDirection === 1) {
        if (charIndex < currentText.length) {
            charIndex += 1;
            typingTimer = setTimeout(typeText, 80);
        } else {
            typingDirection = -1;
            typingTimer = setTimeout(typeText, 1500);
        }
    } else if (typingDirection === -1) {
        if (charIndex > 0) {
            charIndex -= 1;
            typingTimer = setTimeout(typeText, 40);
        } else {
            typingDirection = 1;
            typingIndex = (typingIndex + 1) % typingTexts.length;
            typingTimer = setTimeout(typeText, 400);
        }
    }
}

typeText();

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -80px 0px'
});

document.querySelectorAll('[data-reveal]').forEach(element => {
    revealObserver.observe(element);
});

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.45,
    rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('.skill').forEach(skill => {
    skillObserver.observe(skill);
});

rippleElements.forEach(element => {
    element.addEventListener('click', event => {
        const rect = element.getBoundingClientRect();
        const relativeX = event.clientX - rect.left;
        const relativeY = event.clientY - rect.top;
        element.style.setProperty('--ripple-x', `${relativeX}px`);
        element.style.setProperty('--ripple-y', `${relativeY}px`);
        element.classList.remove('animating');
        void element.offsetWidth;
        element.classList.add('animating');
    });
});

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
        nameError.textContent = 'Please enter your name.';
        return false;
    }
    nameError.textContent = '';
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/;
    if (!value) {
        emailError.textContent = 'Email is required.';
        return false;
    }
    if (!emailPattern.test(value)) {
        emailError.textContent = 'Enter a valid email address.';
        return false;
    }
    emailError.textContent = '';
    return true;
}

function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
        messageError.textContent = 'Message cannot be empty.';
        return false;
    }
    if (value.length < 10) {
        messageError.textContent = 'Tell me a little more (10+ characters).';
        return false;
    }
    messageError.textContent = '';
    return true;
}

nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
messageInput.addEventListener('blur', validateMessage);

form.addEventListener('submit', event => {
    event.preventDefault();
    const validName = validateName();
    const validEmail = validateEmail();
    const validMessage = validateMessage();

    if (!validName || !validEmail || !validMessage) {
        formSuccess.textContent = '';
        return;
    }

    formSuccess.textContent = 'Message Sent Successfully!';
    form.reset();
    setTimeout(() => {
        formSuccess.textContent = '';
    }, 3200);
});

const storedTheme = localStorage.getItem('nikhil-theme');

if (storedTheme === 'light') {
    document.body.classList.add('light-theme');
} else if (storedTheme === 'dark') {
    document.body.classList.remove('light-theme');
}

modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('nikhil-theme', theme);
});

handleScroll();

window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && nav.classList.contains('open')) {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
    }
});
