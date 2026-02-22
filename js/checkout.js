/**
 * checkout.js — Modal de Checkout Plano Único
 * 1 plano · R$ 19,90 · Redireciona para Mercado Pago
 */

/* ============================================================
   ⚙️ CONFIGURAÇÃO — edite aqui
   ============================================================ */
const PLANO = {
  icone:      '🛡️',
  nome:       'Plano Básico',
  descricao:  'Tudo que você precisa para regularizar seu CPF',
  preco:      'R$ 19,90',
  garantia:   '7 dias de garantia ou seu dinheiro de volta',
  paymentUrl: 'https://mpago.la/2HxJeme', // ← seu link do Mercado Pago
  itens: [
    '✅ Liminar Serasa',
    '✅ Liminar SPC Brasil',
    '✅ Liminar Boa Vista',
    '✅ Score de crédito completo',
    '✅ Relatório em PDF',
    '✅ Acesso ao curso completo',
  ],
};


/* ============================================================
   ESTILOS DO MODAL
   ============================================================ */
const checkoutStyles = document.createElement('style');
checkoutStyles.textContent = `
  body.modal-open { overflow: hidden; }

  #checkout-modal .modal {
    max-width: 460px;
  }

  @media (max-width: 480px) {
    #checkout-modal .modal  { border-radius: 20px 20px 0 0; }
    #checkout-modal         { align-items: flex-end; }
  }

  /* Card do plano */
  .single-plan-card {
    background: var(--color-gray-50);
    border: 2px solid var(--color-primary);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
    position: relative;
    box-shadow: 0 0 0 4px rgba(0,102,204,.08);
  }

  .single-plan-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  .single-plan-card__info {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .single-plan-card__icon {
    width: 44px; height: 44px;
    border-radius: 10px;
    background: var(--color-primary-bg);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.3rem;
    flex-shrink: 0;
  }

  .single-plan-card__nome {
    font-family: var(--font-heading);
    font-weight: 900;
    font-size: 1rem;
    color: var(--color-gray-900);
    margin-bottom: 2px;
  }

  .single-plan-card__desc {
    font-size: 0.72rem;
    color: var(--color-gray-500);
  }

  .single-plan-card__preco {
    font-family: var(--font-heading);
    font-weight: 900;
    font-size: 1.7rem;
    color: var(--color-primary);
    line-height: 1;
  }

  .single-plan-card__preco sup {
    font-size: 0.85rem;
    vertical-align: super;
    font-weight: 700;
  }

  .single-plan-card__itens {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    list-style: none;
    padding: 0;
    border-top: 1px solid var(--color-gray-200);
    padding-top: 14px;
  }

  .single-plan-card__item {
    font-size: 0.75rem;
    color: var(--color-gray-700);
    display: flex;
    align-items: center;
    gap: 5px;
  }

  @media (max-width: 400px) {
    .single-plan-card__itens { grid-template-columns: 1fr; }
    .single-plan-card__top   { flex-direction: column; align-items: flex-start; gap: 10px; }
  }

  /* Garantia */
  .guarantee-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: var(--color-success-bg, #F0FDF4);
    border: 1px solid rgba(34,197,94,.25);
    border-radius: 10px;
    padding: 10px 16px;
    font-size: 0.78rem;
    color: #16A34A;
    font-weight: 700;
    font-family: var(--font-heading);
    margin-bottom: 20px;
  }

  .payment-icon {
    font-size: 0.78rem;
    color: var(--color-gray-500);
    background: var(--color-gray-100);
    padding: 5px 12px;
    border-radius: 999px;
    font-weight: 600;
    font-family: var(--font-heading);
  }

  #js-pay-btn.loading { opacity: .8; pointer-events: none; }
`;
document.head.appendChild(checkoutStyles);


/* ============================================================
   CRIA O MODAL
   ============================================================ */
function createCheckoutModal() {
  const modal = document.createElement('div');
  modal.id = 'checkout-modal';
  modal.className = 'modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'modal-title');

  // Monta o HTML dos itens incluídos
  const itensHtml = PLANO.itens.map(item =>
    `<li class="single-plan-card__item">${item}</li>`
  ).join('');

  // Extrai só o valor numérico para exibir no <sup>R$</sup> XX,XX
  const precoFormatado = PLANO.preco.replace('R$ ', '');

  modal.innerHTML = `
    <div class="modal" role="document">

      <!-- HEADER -->
      <div class="modal__header">
        <button class="modal__close js-close-modal" aria-label="Fechar">✕</button>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px">
          <div style="width:42px;height:42px;border-radius:10px;background:rgba(255,255,255,.2);
                      display:flex;align-items:center;justify-content:center;font-size:1.4rem">
            🛡️
          </div>
          <div>
            <p style="font-size:.66rem;opacity:.7;text-transform:uppercase;letter-spacing:.08em;font-weight:600;margin-bottom:2px">
              Adquirir agora
            </p>
            <h2 id="modal-title" style="font-family:var(--font-heading);font-weight:900;font-size:1.1rem;line-height:1.2">
              ${PLANO.nome}
            </h2>
          </div>
        </div>
        <p style="font-size:.77rem;opacity:.8">${PLANO.descricao}</p>
      </div>

      <!-- BODY -->
      <div class="modal__body">

        <!-- Card do plano -->
        <div class="single-plan-card">
          <div class="single-plan-card__top">
            <div class="single-plan-card__info">
              <div class="single-plan-card__icon">🛡️</div>
              <div>
                <p class="single-plan-card__nome">${PLANO.nome}</p>
                <p class="single-plan-card__desc">Acesso completo e imediato</p>
              </div>
            </div>
            <div class="single-plan-card__preco">
              <sup>R$</sup>${precoFormatado}
            </div>
          </div>

          <ul class="single-plan-card__itens">
            ${itensHtml}
          </ul>
        </div>

        <!-- Formulário -->
        <div class="form-group">
          <label class="form-label" for="checkout-name">
            Seu nome
            <span style="color:var(--color-gray-400);font-weight:400"></span>
          </label>
          <input type="text" id="checkout-name" class="form-input"
                 placeholder="Como prefere ser chamado?" autocomplete="given-name"/>
        </div>

        <div class="form-group">
          <label class="form-label" for="checkout-email">
            Seu e-mail
            <span style="color:var(--color-gray-400);font-weight:400"></span>
          </label>
          <input type="email" id="checkout-email" class="form-input"
                 placeholder="para receber seu relatório" autocomplete="email"/>
        </div>

        <!-- Botão pagar -->
        <button id="js-pay-btn" class="btn btn-primary"
                style="width:100%;font-size:1.08rem;margin-bottom:14px;">
          <span class="btn-text">🔒 Pagar R$ ${precoFormatado} agora →</span>
        </button>

        <!-- Selos -->
        <div class="security-info">
          <span>🔐 SSL Seguro</span>
          <span>💳 Mercado Pago</span>
        </div>

        <div class="divider"><span>métodos aceitos</span></div>

        <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">
          <span class="payment-icon">💳 Cartão</span>
          <span class="payment-icon">📱 Pix</span>
          <span class="payment-icon">🏦 Boleto</span>
        </div>

      </div>
    </div>
  `;

  document.body.appendChild(modal);
  return modal;
}


/* ============================================================
   OPEN / CLOSE
   ============================================================ */
let checkoutModal = null;

function openCheckout() {
  if (!checkoutModal) {
    checkoutModal = createCheckoutModal();
    bindCheckoutEvents();
  }
  checkoutModal.classList.add('active');
  document.body.classList.add('modal-open');
  setTimeout(() => checkoutModal.querySelector('#checkout-name')?.focus(), 320);
}

function closeCheckout() {
  if (!checkoutModal) return;
  checkoutModal.classList.remove('active');
  document.body.classList.remove('modal-open');
  const payBtn  = checkoutModal.querySelector('#js-pay-btn');
  const btnText = payBtn?.querySelector('.btn-text');
  if (payBtn && btnText) {
    payBtn.classList.remove('loading');
    const preco = PLANO.preco.replace('R$ ', '');
    btnText.innerHTML = `🔒 Pagar R$ ${preco} agora →`;
  }
}


/* ============================================================
   EVENTOS
   ============================================================ */
function bindCheckoutEvents() {
  checkoutModal.querySelector('.js-close-modal')
    .addEventListener('click', closeCheckout);

  checkoutModal.addEventListener('click', e => {
    if (e.target === checkoutModal) closeCheckout();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCheckout();
  });

  checkoutModal.querySelector('#js-pay-btn')
    .addEventListener('click', handlePayment);
}


/* ============================================================
   PAGAMENTO
   ============================================================ */
function handlePayment() {
  const payBtn  = checkoutModal.querySelector('#js-pay-btn');
  const btnText = payBtn.querySelector('.btn-text');
  payBtn.classList.add('loading');
  btnText.innerHTML = '<span class="spinner"></span> Redirecionando...';
  setTimeout(() => { window.location.href = PLANO.paymentUrl; }, 800);
}


/* ============================================================
   INIT — vincula todos os botões da página
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.js-open-checkout').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      openCheckout();
    });
  });
});
