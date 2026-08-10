const fields = (form) => Object.fromEntries(new FormData(form).entries());
const authenticated = (result) => { localStorage.setItem('aurelia_token', result.token); localStorage.setItem('aurelia_user', JSON.stringify(result.user)); location.href = '/index.html'; };
document.addEventListener('DOMContentLoaded', () => {
  $('#login-form')?.addEventListener('submit', async (e) => { e.preventDefault(); try { authenticated(await api.post('/auth/login', fields(e.target))); } catch (error) { toast(error.message); } });
  $('#register-form')?.addEventListener('submit', async (e) => { e.preventDefault(); try { authenticated(await api.post('/auth/register', fields(e.target))); } catch (error) { toast(error.message); } });
  $('#forgot-form')?.addEventListener('submit', async (e) => { e.preventDefault(); try { const result = await api.post('/auth/forgot-password', fields(e.target)); toast(result.message); } catch (error) { toast(error.message); } });
  $('#profile-form')?.addEventListener('submit', async (e) => { e.preventDefault(); try { await api.patch('/auth/me', fields(e.target)); toast('Profile saved'); } catch (error) { toast(error.message); } });
  $('#checkout-form')?.addEventListener('submit', async (e) => { 
    e.preventDefault(); 
    try { 
      
      const data = fields(e.target); 
      
    
      await sendOrderToN8N(data);
      
    } catch (err) {
      console.error(err);
    }
  });
  });
async function sendOrderToN8N(orderData) {
  const webhookUrl = 'http://localhost:5678/webhook-test/5caca8f4-7fd5-4402-88e5-35141c92a3a5'; 
  
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData) 
    });

    if (response.ok) {
      console.log('Success: Order sent to n8n!');
      // A nice popup to show your professors the order went through
      alert('Order Placed Successfully! Check Google Sheets.'); 
    }
  } catch (error) {
    console.error('Failed to send to n8n:', error);
  }
}