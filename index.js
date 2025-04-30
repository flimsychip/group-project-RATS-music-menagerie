document.getElementById('search-input').addEventListener('input', function()
{
  const userSearch = this.value;
});

// Sign up Modal stuff may or may not work I sorry
  const signUpLink = document.getElementById('toggle-link');
  const modal = document.getElementById('signUp-modal');
  const closeModal = document.getElementById('close-modal');
  const modalToggleLogin = document.getElementById('modal-toggle-login');

  signUpLink.addEventListener('click', function(e) {
    e.preventDefault();
    modal.style.display = 'block';
  });

  closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
  });

  window.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  modalToggleLogin.addEventListener('click', function(e) {
    e.preventDefault();
    modal.style.display = 'none';
  });
