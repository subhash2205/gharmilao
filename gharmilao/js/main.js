// घर मिलाओ — मुख्य जावास्क्रिप्ट

// मेनू टॉगल
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  if (links) links.classList.toggle('open');
}

// फ़िल्टर टैब
function filterTab(btn, type) {
  document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.card').forEach(card => {
    if (type === 'all' || card.dataset.type === type) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// खोज
function searchListings() {
  const query = document.getElementById('searchInput')?.value.toLowerCase();
  const bhk = document.getElementById('bhkSelect')?.value;
  if (query || bhk) {
    window.location.href = `pages/listings.html?q=${encodeURIComponent(query)}&bhk=${encodeURIComponent(bhk)}`;
  }
}

// OTP भेजें
function sendOTP(inputId, btnId) {
  const phone = document.getElementById(inputId)?.value;
  if (!phone || phone.length < 10) {
    alert('कृपया सही मोबाइल नंबर डालें');
    return;
  }
  const btn = document.getElementById(btnId);
  if (btn) {
    btn.textContent = 'भेजा...';
    btn.disabled = true;
    setTimeout(() => {
      alert(`OTP ${phone} पर भेजा गया!`);
      btn.textContent = 'दोबारा भेजें';
      btn.disabled = false;
    }, 1500);
  }
}

// OTP जाँचें
function verifyOTP() {
  const otp = document.getElementById('otpInput')?.value;
  if (otp === '1234') {
    document.getElementById('mobileStatus').textContent = '✅ सत्यापित';
    document.getElementById('mobileStatus').style.color = '#059669';
    alert('मोबाइल सत्यापित हो गया!');
  } else {
    alert('गलत OTP। कृपया दोबारा कोशिश करें।');
  }
}

// फॉर्म जमा करें
function submitForm(formId, nextPage) {
  const form = document.getElementById(formId);
  if (form && !form.checkValidity()) {
    form.reportValidity();
    return;
  }
  alert('जानकारी सहेजी गई! अगले कदम पर जाएं।');
  if (nextPage) window.location.href = nextPage;
}

// Enter से खोज
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') searchListings();
    });
  }
});
