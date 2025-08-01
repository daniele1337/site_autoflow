// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(120, 119, 198, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(120, 119, 198, 0.3)';
    } else {
        navbar.style.background = 'rgba(120, 119, 198, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// Киберпанк анимации для кнопок
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
        this.style.boxShadow = '0 15px 40px rgba(120, 119, 198, 0.4), 0 0 30px rgba(120, 119, 198, 0.8)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
    });
    
    // Добавляем эффект клика
    button.addEventListener('click', function() {
        this.style.transform = 'translateY(1px) scale(0.98)';
        setTimeout(() => {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        }, 100);
    });
});

// Анимация для текста
document.querySelectorAll('.cyber-text, .neon-text, .gradient-text').forEach(text => {
    text.addEventListener('mouseenter', function() {
        this.style.animationPlayState = 'paused';
    });
    
    text.addEventListener('mouseleave', function() {
        this.style.animationPlayState = 'running';
    });
});

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Modal functionality for buttons
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            modal.remove();
        }
    });
}

// Add modal functionality to buttons
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const buttonText = button.textContent.trim();
        
        if (buttonText.includes('консультация') || buttonText.includes('звонок')) {
            createModal('Заказать консультацию', `
                <form class="contact-form">
                    <div class="form-group">
                        <label>Имя</label>
                        <input type="text" name="name" required>
                    </div>
                    <div class="form-group">
                        <label>Телефон</label>
                        <input type="tel" name="phone" required>
                    </div>
                    <div class="form-group">
                        <label>Компания</label>
                        <input type="text" name="company">
                    </div>
                    <button type="submit" class="btn btn-primary">Отправить</button>
                </form>
            `);
        } else if (buttonText.includes('демо')) {
            createModal('Записаться на демо', `
                <form class="contact-form">
                    <div class="form-group">
                        <label>Имя</label>
                        <input type="text" name="name" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label>Компания</label>
                        <input type="text" name="company">
                    </div>
                    <div class="form-group">
                        <label>Удобное время</label>
                        <select name="preferredTime">
                            <option value="Утром (9:00-12:00)">Утром (9:00-12:00)</option>
                            <option value="Днем (12:00-18:00)">Днем (12:00-18:00)</option>
                            <option value="Вечером (18:00-21:00)">Вечером (18:00-21:00)</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Записаться</button>
                </form>
            `);
        }
    });
});

// Add CSS for modal
const modalStyles = `
<style>
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
}

.modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.modal-content {
    background: white;
    border-radius: 20px;
    max-width: 500px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
    from {
        opacity: 0;
        transform: translateY(-50px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid #e2e8f0;
}

.modal-header h3 {
    margin: 0;
    color: #1e293b;
}

.modal-close {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: #64748b;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.3s ease;
}

.modal-close:hover {
    background: #f1f5f9;
    color: #1e293b;
}

.modal-body {
    padding: 1.5rem;
}

.contact-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.form-group label {
    font-weight: 600;
    color: #374151;
}

.form-group input,
.form-group select {
    padding: 0.75rem;
    border: 2px solid #e2e8f0;
    border-radius: 10px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: #2563eb;
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(100%);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', modalStyles);

// Contact data storage
class ContactManager {
    constructor() {
        this.storageKey = 'contact_leads';
        this.contacts = this.loadContacts();
    }
    
    loadContacts() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [];
    }
    
    saveContact(contactData) {
        const contact = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            ...contactData
        };
        
        this.contacts.push(contact);
        localStorage.setItem(this.storageKey, JSON.stringify(this.contacts));
        
        // Log to console for managers to see
        console.log('📞 НОВАЯ ЗАЯВКА:', contact);
        console.log('📊 Всего заявок:', this.contacts.length);
        
        return contact;
    }
    
    getAllContacts() {
        return this.contacts;
    }
    
    exportContacts() {
        const csv = this.contactsToCSV();
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `contacts_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    }
    
    contactsToCSV() {
        if (this.contacts.length === 0) return '';
        
        const headers = ['ID', 'Дата', 'Имя', 'Телефон', 'Email', 'Компания', 'Удобное время', 'Тип заявки'];
        const rows = this.contacts.map(contact => [
            contact.id,
            new Date(contact.timestamp).toLocaleString('ru-RU'),
            contact.name || '',
            contact.phone || '',
            contact.email || '',
            contact.company || '',
            contact.preferredTime || '',
            contact.type || ''
        ]);
        
        return [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    }
}

// Initialize contact manager
const contactManager = new ContactManager();

// Admin panel for managers (Ctrl+Shift+A to open)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        showAdminPanel();
    }
});

function showAdminPanel() {
    const contacts = contactManager.getAllContacts();
    
    const adminModal = document.createElement('div');
    adminModal.className = 'modal';
    adminModal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content" style="max-width: 800px; max-height: 80vh;">
                <div class="modal-header">
                    <h3>📊 Панель управления заявками</h3>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div style="margin-bottom: 20px; display: flex; gap: 10px;">
                        <button onclick="contactManager.exportContacts()" class="btn btn-primary">
                            <i class="fas fa-download"></i> Экспорт в CSV
                        </button>
                        <button onclick="clearAllContacts()" class="btn btn-secondary">
                            <i class="fas fa-trash"></i> Очистить все
                        </button>
                    </div>
                    <div style="max-height: 400px; overflow-y: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                            <thead>
                                <tr style="background: #f8f9fa;">
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">ID</th>
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Дата</th>
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Имя</th>
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Телефон</th>
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Email</th>
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Компания</th>
                                    <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Тип</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${contacts.map(contact => `
                                    <tr style="border-bottom: 1px solid #dee2e6;">
                                        <td style="padding: 10px;">${contact.id}</td>
                                        <td style="padding: 10px;">${new Date(contact.timestamp).toLocaleString('ru-RU')}</td>
                                        <td style="padding: 10px;">${contact.name || '-'}</td>
                                        <td style="padding: 10px;">${contact.phone || '-'}</td>
                                        <td style="padding: 10px;">${contact.email || '-'}</td>
                                        <td style="padding: 10px;">${contact.company || '-'}</td>
                                        <td style="padding: 10px;">${contact.type || '-'}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                        ${contacts.length === 0 ? '<p style="text-align: center; color: #6c757d; padding: 20px;">Заявок пока нет</p>' : ''}
                    </div>
                    <div style="margin-top: 15px; padding: 10px; background: #e9ecef; border-radius: 5px;">
                        <strong>Всего заявок:</strong> ${contacts.length}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(adminModal);
    
    // Close on overlay click
    adminModal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            adminModal.remove();
        }
    });
}

function clearAllContacts() {
    if (confirm('Вы уверены, что хотите удалить все заявки?')) {
        localStorage.removeItem('contact_leads');
        contactManager.contacts = [];
        alert('Все заявки удалены!');
        document.querySelector('.modal').remove();
    }
}

// Form submission handling
document.addEventListener('submit', (e) => {
    if (e.target.classList.contains('contact-form')) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(e.target);
        const inputs = e.target.querySelectorAll('input, select');
        const contactData = {};
        
        inputs.forEach(input => {
            if (input.name || input.id) {
                const key = input.name || input.id;
                contactData[key] = input.value;
            }
        });
        
        // Determine form type based on button text
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const modalTitle = document.querySelector('.modal-header h3')?.textContent || '';
        
        if (modalTitle.includes('консультация') || modalTitle.includes('звонок')) {
            contactData.type = 'Бесплатная консультация';
        } else if (modalTitle.includes('демо')) {
            contactData.type = 'Запись на демо';
        }
        
        // Save contact data
        const savedContact = contactManager.saveContact(contactData);
        
        // Simulate form submission
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправляется...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Отправлено!';
            submitBtn.style.background = '#10b981';
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
                z-index: 10003;
                font-family: 'Orbitron', monospace;
                animation: slideInRight 0.5s ease;
            `;
            successMessage.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-check-circle"></i>
                    <span>Заявка сохранена! ID: ${savedContact.id}</span>
                </div>
            `;
            document.body.appendChild(successMessage);
            
            setTimeout(() => {
                successMessage.remove();
            }, 3000);
            
            setTimeout(() => {
                const modal = document.querySelector('.modal');
                if (modal) {
                    modal.remove();
                }
            }, 1500);
        }, 2000);
    }
});

// Chat Widget Functionality
class ChatWidget {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        
        this.chatWidget = document.getElementById('chatWidget');
        this.chatToggle = document.getElementById('chatToggle');
        this.chatContainer = document.getElementById('chatContainer');
        this.chatClose = document.getElementById('chatClose');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.chatSend = document.getElementById('chatSend');
        this.chatTyping = document.getElementById('chatTyping');
        
        this.init();
    }
    
    init() {
        this.chatToggle.addEventListener('click', () => this.toggleChat());
        this.chatClose.addEventListener('click', () => this.closeChat());
        this.chatSend.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // Auto-scroll to bottom when new messages are added
        this.chatMessages.addEventListener('DOMNodeInserted', () => {
            this.scrollToBottom();
        });
    }
    
    toggleChat() {
        this.isOpen = !this.isOpen;
        if (this.isOpen) {
            this.chatContainer.classList.add('active');
            this.chatInput.focus();
        } else {
            this.chatContainer.classList.remove('active');
        }
    }
    
    closeChat() {
        this.isOpen = false;
        this.chatContainer.classList.remove('active');
    }
    
    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        
        // Show typing indicator
        this.showTyping();
        
        // Simulate AI response
        await this.simulateAIResponse(message);
        
        // Hide typing indicator
        this.hideTyping();
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        const icon = document.createElement('i');
        icon.className = sender === 'user' ? 'fas fa-user' : 'fas fa-robot';
        avatar.appendChild(icon);
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.textContent = text;
        
        const messageTime = document.createElement('div');
        messageTime.className = 'message-time';
        messageTime.textContent = this.getCurrentTime();
        
        content.appendChild(messageText);
        content.appendChild(messageTime);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        this.chatMessages.appendChild(messageDiv);
        this.messages.push({ text, sender, time: new Date() });
    }
    
    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('ru-RU', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }
    
    showTyping() {
        this.isTyping = true;
        this.chatTyping.style.display = 'flex';
        this.scrollToBottom();
    }
    
    hideTyping() {
        this.isTyping = false;
        this.chatTyping.style.display = 'none';
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    async simulateAIResponse(userMessage) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        
        // Generate AI response based on user message
        const response = this.generateAIResponse(userMessage);
        this.addMessage(response, 'bot');
    }
    
    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Predefined responses based on keywords
        if (message.includes('бот') || message.includes('telegram') || message.includes('автоматизация')) {
            return 'Отличный выбор! Наши Telegram-боты могут автоматизировать заказы, бронирование, консультации и многое другое. Какой тип автоматизации вас интересует?';
        }
        
        if (message.includes('цена') || message.includes('стоимость') || message.includes('тариф')) {
            return 'У нас есть несколько тарифов: Базовый бот от 50,000₽, Продвинутый от 150,000₽, и Mini App от 300,000₽. Хотите узнать подробности конкретного тарифа?';
        }
        
        if (message.includes('время') || message.includes('срок') || message.includes('долго')) {
            return 'Срок разработки зависит от сложности: простой бот - 1-2 недели, сложный - 3-4 недели, Mini App - 4-6 недель. Готовы обсудить ваш проект?';
        }
        
        if (message.includes('пример') || message.includes('кейс') || message.includes('работ')) {
            return 'У нас есть успешные кейсы: ресторан увеличил заказы на 40%, салон красоты автоматизировал запись, магазин создал каталог с заказом. Хотите узнать больше?';
        }
        
        if (message.includes('контакт') || message.includes('связаться') || message.includes('звонить')) {
            return 'Свяжитесь с нами: +7 (999) 123-45-67 или info@autobiz.ru. Также можете оставить заявку на сайте для бесплатной консультации!';
        }
        
        if (message.includes('привет') || message.includes('здравствуйте') || message.includes('добрый')) {
            return 'Привет! Я кибер-помощник. Могу рассказать о наших Telegram-ботах, ценах, сроках разработки и показать примеры работ. Что вас интересует?';
        }
        
        if (message.includes('спасибо') || message.includes('благодарю')) {
            return 'Рад был помочь! Если у вас появятся еще вопросы о наших услугах, обращайтесь. Удачного дня! 🤖';
        }
        
        // Default response
        const responses = [
            'Интересный вопрос! Наши специалисты могут подробно рассказать о возможностях Telegram-ботов для вашего бизнеса.',
            'Отличная идея! Давайте обсудим, как мы можем автоматизировать ваш бизнес-процесс.',
            'Хороший вопрос! У нас есть опыт в создании ботов для разных сфер бизнеса.',
            'Понимаю ваш интерес! Наши Telegram-решения могут значительно упростить работу с клиентами.',
            'Отличная мысль! Давайте обсудим детали вашего проекта и подберем оптимальное решение.'
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Initialize chat widget when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatWidget();
});

// Плавные переходы между секциями при скролле
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Параллакс эффект для hero секции
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    // Определение активного пункта меню при скролле
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrolled >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Плавное появление секций при скролле
const sectionObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, sectionObserverOptions);

// Наблюдаем за всеми секциями
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        sectionObserver.observe(section);
    });
});