const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const subjectInput = document.querySelector('#subject');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const submitBtn = document.querySelector('#contact-form button[type="submit"]');
const formStatus = document.querySelector('#form-status');

const serviceID = 'service_uy0z3zg';
const templateID = 'template_00sd3b5';
const publicKey = 'mpARmth6m_-fb-9fH';

emailjs.init(publicKey);

function setStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = 'form-status ' + type;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputData = {
        from_name: nameInput.value,
        subject:subjectInput.value,
        user_email: emailInput.value,
        message: messageInput.value,
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Gönderiliyor...';
    setStatus('', '');

    emailjs.send(serviceID, templateID, inputData).then(() => {
        console.log("Email sent successfully!");
        setStatus('Mesajınız başarıyla gönderildi. Teşekkürler!', 'success');
        nameInput.value = '';
        subjectInput.value = '';
        emailInput.value = '';
        messageInput.value = '';
    }, (error) => {
        console.error("Error sending email:", error);
        setStatus('Mesajınız gönderilemedi. Lütfen daha sonra tekrar deneyin.', 'error');
    }).finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Gönder';
    });
});
