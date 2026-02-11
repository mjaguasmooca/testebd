// Dados dos produtos
const produtos = [
    {
        id: 1,
        nome: "Galão Lindoya 6L",
        preco: 12.00,
        descricao: "Hidratação equilibrada e refrescante a qualquer hora do dia.",
        imagem: "images/lindoya6l.png",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: true
    },
    {
        id: 2,
        nome: "Galão de Água 10L",
        preco: 13.00,
        descricao: "Água mineral natural, pura e cristalina.",
        imagem: "images/galao10l.jpeg",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: true
    },
    {
        id: 3,
        nome: "Galão Crystal 20L",
        preco: 14.00,
        descricao: "Sabor suave e refrescante, natural, leve e purificada.",
        imagem: "images/crystal.png",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: false
    },
    {
        id: 4,
        nome: "Galão Cantareira 20L",
        preco: 15.00,
        descricao: "Perfeita para acompanhar sua rotina com saúde e frescor.",
        imagem: "images/cantareira.png",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: true
    },
    {
        id: 5,
        nome: "Galão Mogiana 20L",
        preco: 16.00,
        descricao: "Hidratação saudável e de qualidade todos os dias.",
        imagem: "images/mogiana.png",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: true
    },
    {
        id: 6,
        nome: "Acquamix Refil",
        preco: 16.00,
        descricao: "Água leve, com baixíssimo teor de sódio (0,05 mg/copo).",
        imagem: "images/acquamix.png",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: true
    },
    {
        id: 7,
        nome: "Galão Lindoya 20L",
        preco: 17.00,
        descricao: "Hidratação equilibrada e refrescante a qualquer hora do dia.",
        imagem: "images/lindoya.png",
        categoria: "Água Mineral",
        destaque: true,
        disponivel: true
    },
    {
        id: 8,
        nome: "Galão Completo 10L",
        preco: 40.00,
        descricao: "10L (Crystal, Cantareira).",
        imagem: "images/galao10l.jpeg",
        categoria: "Galão Completo",
    },
    {
        id: 9,
        nome: "Galão Completo 20L",
        preco: 40.00,
        descricao: "20L (Crystal, Cantareira e Lindoya).",
        imagem: "images/galaocompleto40.jpeg",
        categoria: "Galão Completo",
    },
    {
        id: 10,
        nome: "Galão Completo Ibirá 20L",
        preco: 50.00,
        descricao: "Galão completo 20 litros Ibirá.",
        imagem: "images/galaocompleto50.jpeg",
        categoria: "Galão Completo",
    },
    {
        id: 11,
        nome: "Acquamix Completo",
        preco: 42.00,
        descricao: "Água leve, com baixíssimo teor de sódio (0,05 mg/copo).",
        imagem: "images/acquamix.png",
        categoria: "Galão Completo",
    },
    {
        id: 12,
        nome: "Fardo de Água 510ml Sem Gás",
        preco: 16.00,
        descricao: "Pack com 12 unidades.",
        imagem: "images/garrafa510ml.png",
        categoria: "Fardos",
    },
    {
        id: 13,
        nome: "Fardo de Água 510ml Com Gás",
        preco: 23.00,
        descricao: "Pack com 12 unidades.",
        imagem: "images/comgas510ml.png",
        categoria: "Fardos",
    },
    {
        id: 14,
        nome: "Fardo de Água 1,5l Sem Gás",
        preco: 25.00,
        descricao: "Pack com 6 unidades.",
        imagem: "images/garrafa15l.png",
        categoria: "Fardos",
    },
    {
        id: 15,
        nome: "Caixa de Copos",
        preco: 39.00,
        descricao: "Caixa com 48 unidades de 200ml cada.",
        imagem: "images/caixadecopos.jpg",
        categoria: "Fardos",
    },
    {
        id: 16,
        nome: "Xarope Para Soda Italiana (Sabores)",
        preco: 45.00,
        descricao: "O segredo para uma soda italiana perfeita está na qualidade do xarope.",
        imagem: "images/xaropes.webp",
        categoria: "Fardos",
    },
    {
        id: 17,
        nome: "Bomba Elétrica",
        preco: 45.00,
        descricao: "Bomba Elétrica Para Galão de Água.",
        imagem: "images/bombaeletrica.jpeg",
        categoria: "Fardos",
    },
    {
        id: 18,
        nome: "Bomba Manual",
        preco: 25.00,
        descricao: "Bomba Manual Para Galão de Água.",
        imagem: "images/bombamanual.jpeg",
        categoria: "Fardos",
    },
    {
        id: 19,
        nome: "Água sem Gás 510ml",
        preco: 2.50,
        descricao: "Água Mineral Natural Puraqua 510ml.",
        imagem: "images/garrafa510ml.png",
        categoria: "Água Gelada",
    },
    {
        id: 20,
        nome: "Água com Gás 510ml",
        preco: 3.00,
        descricao: "Água Mineral Natural Puraqua Com Gás 510ml.",
        imagem: "images/comgas510ml.png",
        categoria: "Água Gelada",
    },
    {
        id: 21,
        nome: "Água sem Gás 1,5L",
        preco: 3.50,
        descricao: "Água Mineral Natural Puraqua Sem Gás 1,5l.",
        imagem: "images/garrafa15l.png",
        categoria: "Água Gelada",
    }
];

// Variáveis globais
let cart = [];
let cupomAplicado = null;
let deliveryFee = 0;
let cepValidado = false;

// CEPs com taxa de entrega (EDITE AQUI)
const cepsComTaxa = {
    "03112080": 5.00,
    "03178000": 5.00,
    "03178001": 7.50,
    "12345678": 15.00,
    "87654321": 10.00
};

// Cupons válidos
const cuponsValidos = {
    "MJAGUA10": { desconto: 10, tipo: "percentual" },
    "FRETEGRATIS": { desconto: 0, tipo: "fretegratis" }
};

// ========== FUNÇÃO SIMPLES PARA CALCULAR TAXA ========== //
function calculateDeliveryFee() {
    const cepInput = document.getElementById("deliveryCep");
    const cep = cepInput.value.replace(/\D/g, ""); // Só números
    
    if (cep.length !== 8) {
        showCoolNotification("❌ Digite os 8 números do CEP");
        cepValidado = false;
        deliveryFee = 0;
        updateCartPage();
        return;
    }
    
    // Formata o CEP apenas para exibição
    cepInput.value = cep.substring(0, 5) + '-' + cep.substring(5);
    
    let fee = cepsComTaxa[cep] || 0;
    cepValidado = true;
    
    if (fee > 0) {
        showCoolNotification(`🚚 Taxa de entrega: R$ ${fee.toFixed(2)}`);
    } else {
        showCoolNotification(`✅ Frete grátis!`);
    }
    
    deliveryFee = fee;
    updateCartPage();
}

// ========== FUNÇÃO ATUALIZADA PARA updateCartPage ========== //
function updateCartPage() {
    const container = document.getElementById('cartItemsContainer');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartDelivery = document.getElementById('cartDelivery');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    
    container.innerHTML = '';
    let subtotal = 0;
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart">Seu carrinho está vazio</div>';
        cartSubtotal.textContent = 'R$ 0.00';
        cartDelivery.textContent = 'Grátis';
        cartTotalPrice.textContent = 'R$ 0.00';
        updateCartIcon();
        return;
    }
    
    cart.forEach(item => {
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <div class="item-info">
                <div class="item-name">${item.nome}</div>
                <div class="item-price">R$ ${item.preco.toFixed(2)}</div>
            </div>
            <div class="item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantidade - 1})">-</button>
                <span>${item.quantidade}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantidade + 1})">+</button>
            </div>
            <div class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </div>
        `;
        container.appendChild(itemDiv);
    });
    
    // Aplicar desconto do cupom
    let total = subtotal;
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "percentual") {
        total *= (1 - cuponsValidos[cupomAplicado].desconto / 100);
    }
    
    // Verificar se há frete grátis por cupom
    let finalDeliveryFee = deliveryFee;
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "fretegratis") {
        finalDeliveryFee = 0;
    }
    
    // Adicionar taxa de entrega ao total
    total += finalDeliveryFee;
    
    // Atualizar totais
    cartSubtotal.textContent = `R$ ${subtotal.toFixed(2)}`;
    
    if (finalDeliveryFee > 0) {
        cartDelivery.textContent = `R$ ${finalDeliveryFee.toFixed(2)}`;
        cartDelivery.style.color = '#e74c3c';
    } else {
        cartDelivery.textContent = 'Grátis';
        cartDelivery.style.color = '#27ae60';
    }
    
    cartTotalPrice.textContent = `R$ ${total.toFixed(2)}`;
    
    // Atualizar cupom
    updateCouponDisplay();
    
    // Atualizar contador do ícone do carrinho
    updateCartIcon();
}

// ========== FUNCAO ATUALIZADA PARA proceedToCheckout (CEP OPCIONAL) ========== //
function proceedToCheckout() {
    if (cart.length === 0) {
        showCoolNotification("❌ Seu carrinho está vazio");
        return;
    }
    
    // CEP agora é opcional - não precisa validar
    
    document.getElementById('cartPage').style.display = 'none';
    document.getElementById('checkoutPage').style.display = 'block';
    
    document.getElementById('infoSection').style.display = 'block';
    document.getElementById('paymentSection').style.display = 'none';
    document.getElementById('confirmSection').style.display = 'none';
    document.getElementById('step1').classList.add('active');
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.remove('active');
}

// ========== INICIALIZAÇÃO SIMPLES ========== //
document.addEventListener('DOMContentLoaded', function() {
    updateStatus();
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Exibir a capa inicialmente
    document.getElementById('header').style.display = 'block';
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('cartPage').style.display = 'none';
    document.getElementById('checkoutPage').style.display = 'none';
    document.getElementById('orderConfirmation').style.display = 'none';
    document.getElementById('btnAbrirAssistente').style.display = 'none';
    document.getElementById('assistente').style.display = 'none';
    
    // MÁSCARA SIMPLES - SEM FORMATAÇÃO AUTOMÁTICA DURANTE DIGITAÇÃO
    const cepInput = document.getElementById('deliveryCep');
    if (cepInput) {
        // Apenas formata quando calcular o frete
        cepInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateDeliveryFee();
            }
        });
    }
});

// ========== RESTANTE DAS FUNÇÕES (PERMANECEM IGUAIS) ========== //

function updateStatus() {
    const agora = new Date();
    const horaAtual = agora.getHours();
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.querySelector('.status-text');
    
    if (horaAtual >= 8 && horaAtual < 18) {
        statusText.textContent = 'Aberto';
        statusDot.style.backgroundColor = 'green';
    } else {
        statusText.textContent = 'Fechado';
        statusDot.style.backgroundColor = 'red';
    }
}

function showInicio() {
    document.getElementById('header').style.display = 'none';
    document.getElementById('inicio').style.display = 'block';
    document.getElementById('cartPage').style.display = 'none';
    document.getElementById('checkoutPage').style.display = 'none';
    document.getElementById('orderConfirmation').style.display = 'none';
    document.getElementById('btnAbrirAssistente').style.display = 'block';
    loadDestaqueProducts();
}

function loadDestaqueProducts() {
    const container = document.getElementById('produtos-destaque');
    const categoriaHeader = document.getElementById('categoria-header');
    const tituloBemVindas = document.getElementById('titulo-boas-vindas');
    
    container.innerHTML = '';
    
    categoriaHeader.style.display = 'none';
    tituloBemVindas.style.display = 'block';
    
    produtos.forEach(produto => {
        if (produto.destaque) {
            container.appendChild(createProductCard(produto));
        }
    });
}

function filterProducts(categoria) {
    const container = document.getElementById("produtos-destaque");
    const categoriaHeader = document.getElementById("categoria-header");
    const categoriaTitulo = document.getElementById("categoria-titulo");
    const tituloBemVindas = document.getElementById("titulo-boas-vindas");
    
    container.innerHTML = "";
    
    categoriaHeader.style.display = "block";
    tituloBemVindas.style.display = "none";
    categoriaTitulo.textContent = categoria;
    
    const produtosFiltrados = produtos.filter(produto => produto.categoria === categoria);
    
    if (produtosFiltrados.length === 0) {
        container.innerHTML = "<p>Nenhum produto encontrado nesta categoria.</p>";
        return;
    }
    
    produtosFiltrados.forEach(produto => {
        container.appendChild(createProductCard(produto));
    });
    document.getElementById("btnAbrirAssistente").style.display = "block";
}

function createProductCard(produto) {
    const produtoDiv = document.createElement('div');
    produtoDiv.classList.add('produto');
    if (!produto.disponivel) {
        produtoDiv.classList.add('indisponivel');
    }
    const botao = produto.disponivel 
        ? `<button onclick="adicionarAoCarrinho(${produto.id})"><i class="fas fa-cart-plus"></i> Pedir Agora</button>`
        : `<button class="avise-me-btn" onclick="avisarMeWhatsapp('${produto.nome}')"><i class="fas fa-bell"></i> Avise-me</button>`;
    produtoDiv.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">
        <div class="produto-content">
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <span class="produto-price">R$ ${produto.preco.toFixed(2)}</span>
            ${botao}
        </div>
    `;
    return produtoDiv;
}

function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    const itemExistente = cart.find(item => item.id === id);
    
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        cart.push({
            ...produto,
            quantidade: 1
        });
    }
    
    updateCartPage();
    showCoolNotification(`✔️ ${produto.nome} adicionado`);
}

function showCartPage() {
    document.getElementById("header").style.display = "none";
    document.getElementById("inicio").style.display = "none";
    document.getElementById("cartPage").style.display = "block";
    document.getElementById("checkoutPage").style.display = "none";
    document.getElementById("orderConfirmation").style.display = "none";
    document.getElementById("btnAbrirAssistente").style.display = "none";
    document.getElementById("assistente").style.display = "none";
    updateCartPage();
}

function backToCatalog() {
    document.getElementById("cartPage").style.display = "none";
    document.getElementById("inicio").style.display = "block";
    document.getElementById("btnAbrirAssistente").style.display = "block";
}

function updateCouponDisplay() {
    const couponApplied = document.getElementById('couponApplied');
    const appliedCouponText = document.getElementById('appliedCouponText');
    
    if (cupomAplicado) {
        couponApplied.style.display = 'flex';
        appliedCouponText.textContent = `Cupom: ${cupomAplicado}`;
        
        if (cuponsValidos[cupomAplicado].tipo === "percentual") {
            appliedCouponText.textContent += ` (${cuponsValidos[cupomAplicado].desconto}% de desconto)`;
        } else if (cuponsValidos[cupomAplicado].tipo === "fretegratis") {
            appliedCouponText.textContent += ` (Frete Grátis)`;
        }
    } else {
        couponApplied.style.display = 'none';
    }
}

function updateCartIcon() {
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantidade, 0);
}

function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(id);
        return;
    }
    
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantidade = newQuantity;
        updateCartPage();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartPage();
}

function aplicarCupom() {
    const cupomInput = document.getElementById('couponCode').value.trim();
    
    if (cuponsValidos[cupomInput]) {
        cupomAplicado = cupomInput;
        showCoolNotification(`🎉 Cupom aplicado!`);
        updateCartPage();
    } else {
        showCoolNotification("❌ Cupom inválido");
    }
}

function removerCupom() {
    cupomAplicado = null;
    document.getElementById('couponCode').value = '';
    updateCartPage();
}

function backToCart() {
    document.getElementById('checkoutPage').style.display = 'none';
    document.getElementById('cartPage').style.display = 'block';
}

function selectDeliveryOption(option) {
    const addressSection = document.getElementById('addressSection');
    
    document.querySelectorAll('.delivery-option').forEach(deliveryOption => {
        deliveryOption.classList.remove('selected');
    });
    
    if (option === 'delivery') {
        document.getElementById('checkoutDelivery').checked = true;
        document.getElementById('checkoutDelivery').closest('.delivery-option').classList.add('selected');
        addressSection.style.display = 'block';
    } else {
        document.getElementById('checkoutPickup').checked = true;
        document.getElementById('checkoutPickup').closest('.delivery-option').classList.add('selected');
        addressSection.style.display = 'none';
    }
}

function selectPaymentMethod(method) {
    const cashChangeSection = document.getElementById('cashChangeSection');
    
    document.querySelectorAll('.payment-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`#payment${method.charAt(0).toUpperCase() + method.slice(1)}`).closest('.payment-option');
    selectedOption.classList.add('selected');
    
    document.getElementById(`payment${method.charAt(0).toUpperCase() + method.slice(1)}`).checked = true;
    
    if (method === 'cash') {
        cashChangeSection.style.display = 'block';
    } else {
        cashChangeSection.style.display = 'none';
    }
}

function selectChangeOption(option) {
    const cashAmountGroup = document.getElementById('cashAmountGroup');
    
    document.querySelectorAll('.change-option').forEach(changeOption => {
        changeOption.classList.remove('selected');
    });
    
    if (option === 'yes') {
        document.getElementById('changeYes').checked = true;
        document.getElementById('changeYes').closest('.change-option').classList.add('selected');
        cashAmountGroup.style.display = 'block';
    } else {
        document.getElementById('changeNo').checked = true;
        document.getElementById('changeNo').closest('.change-option').classList.add('selected');
        cashAmountGroup.style.display = 'none';
        document.getElementById('cashAmount').value = '';
    }
}

function nextStep(step) {
    if (step === 'payment') {
        const name = document.getElementById('checkoutName').value.trim();
        const phone = document.getElementById('checkoutPhone').value.trim();
        const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked');
        
        if (!name || !phone || !deliveryMethod) {
            showCoolNotification("❌ Preencha todas as informações obrigatórias");
            return;
        }
        
        if (deliveryMethod.value === 'delivery') {
            const address = document.getElementById('checkoutAddress').value.trim();
            if (!address) {
                showCoolNotification("❌ Informe o endereço de entrega");
                return;
            }
        }
    } else if (step === 'confirm') {
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
        if (!paymentMethod) {
            showCoolNotification("❌ Selecione um método de pagamento");
            return;
        }
        
        if (paymentMethod.value === 'cash') {
            const changeOption = document.querySelector('input[name="changeOption"]:checked');
            if (!changeOption) {
                showCoolNotification("❌ Selecione se precisa de troco");
                return;
            }
            
            if (changeOption.value === 'yes') {
                const cashAmount = document.getElementById('cashAmount').value.trim();
                if (!cashAmount) {
                    showCoolNotification("❌ Informe o valor em dinheiro");
                    return;
                }
            }
        }
    }
    
    document.getElementById('infoSection').style.display = 'none';
    document.getElementById('paymentSection').style.display = 'none';
    document.getElementById('confirmSection').style.display = 'none';
    
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.remove('active');
    
    if (step === 'payment') {
        document.getElementById('paymentSection').style.display = 'block';
        document.getElementById('step2').classList.add('active');
    } else if (step === 'confirm') {
        document.getElementById('confirmSection').style.display = 'block';
        document.getElementById('step3').classList.add('active');
        updateOrderReview();
    }
}

function prevStep(step) {
    document.getElementById('infoSection').style.display = 'none';
    document.getElementById('paymentSection').style.display = 'none';
    document.getElementById('confirmSection').style.display = 'none';
    
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.remove('active');
    
    if (step === 'info') {
        document.getElementById('infoSection').style.display = 'block';
        document.getElementById('step1').classList.add('active');
    } else if (step === 'payment') {
        document.getElementById('paymentSection').style.display = 'block';
        document.getElementById('step2').classList.add('active');
    }
}

function updateOrderReview() {
    document.getElementById('reviewName').textContent = `Nome: ${document.getElementById('checkoutName').value}`;
    document.getElementById('reviewPhone').textContent = `Telefone: ${document.getElementById('checkoutPhone').value}`;
    
    const schedule = document.getElementById('checkoutSchedule').value;
    if (schedule) {
        const formattedSchedule = new Date(schedule).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
        document.getElementById('reviewSchedule').textContent = `Agendado para: ${formattedSchedule}`;
    } else {
        document.getElementById('reviewSchedule').textContent = '';
    }
    
    const firstTime = document.querySelector('input[name="firstTime"]:checked');
    if (firstTime && firstTime.value === 'sim') {
        const galaoValidity = document.getElementById('galaoValidity').value;
        const dataFormatada = galaoValidity ? new Date(galaoValidity).toLocaleDateString('pt-BR') : '';
        document.getElementById('reviewFirstTime').textContent = `Primeira Compra - Data do Galão: ${dataFormatada}`;
    } else {
        document.getElementById('reviewFirstTime').textContent = '';
    }
    
    const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked');
    document.getElementById('reviewMethod').textContent = `Método: ${deliveryMethod.value === 'delivery' ? 'Entrega em Casa' : 'Retirar no Local'}`;
    
    if (deliveryMethod.value === 'delivery') {
        document.getElementById('reviewAddress').textContent = `Endereço: ${document.getElementById('checkoutAddress').value}`;
        const notes = document.getElementById('checkoutNotes').value.trim();
        document.getElementById('reviewNotes').textContent = notes ? `Observações: ${notes}` : '';
    } else {
        document.getElementById('reviewAddress').textContent = '';
        document.getElementById('reviewNotes').textContent = '';
    }
    
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    let paymentText = paymentMethod.value === 'pix' ? 'Pix' : 
                     paymentMethod.value === 'card' ? 'Cartão' : 'Dinheiro';
    document.getElementById('reviewPayment').textContent = `Pagamento: ${paymentText}`;
    
    if (paymentMethod.value === 'cash') {
        const changeOption = document.querySelector('input[name="changeOption"]:checked');
        if (changeOption && changeOption.value === 'yes') {
            document.getElementById('reviewChange').textContent = `Troco para: R$ ${document.getElementById('cashAmount').value}`;
        } else {
            document.getElementById('reviewChange').textContent = 'Não precisa de troco';
        }
    } else {
        document.getElementById('reviewChange').textContent = '';
    }
    
    const reviewItems = document.getElementById('reviewItems');
    reviewItems.innerHTML = '';
    
    let subtotal = 0;
    cart.forEach(item => {
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('review-item');
        itemDiv.innerHTML = `
            <span>${item.nome} (${item.quantidade}x)</span>
            <span>R$ ${itemTotal.toFixed(2)}</span>
        `;
        reviewItems.appendChild(itemDiv);
    });
    
    let total = subtotal;
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "percentual") {
        total *= (1 - cuponsValidos[cupomAplicado].desconto / 100);
    }
    
    let finalDeliveryFee = deliveryFee;
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "fretegratis") {
        finalDeliveryFee = 0;
    }
    total += finalDeliveryFee;
    
    document.getElementById('reviewTotal').textContent = `R$ ${total.toFixed(2)}`;
}

function confirmOrder() {
    const name = document.getElementById('checkoutName').value.trim();
    const phone = document.getElementById('checkoutPhone').value.trim();
    const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const address = deliveryMethod === 'delivery' ? document.getElementById('checkoutAddress').value.trim() : '';
    const notes = document.getElementById('checkoutNotes').value.trim();
    
    let paymentDetails = paymentMethod === 'pix' ? 'Pix' : 
                       paymentMethod === 'card' ? 'Cartão' : 'Dinheiro';
    
    if (paymentMethod === 'cash') {
        const changeOption = document.querySelector('input[name="changeOption"]:checked').value;
        if (changeOption === 'yes') {
            const cashAmount = document.getElementById('cashAmount').value;
            paymentDetails += ` (Troco para R$ ${cashAmount})`;
        } else {
            paymentDetails += " (Não precisa de troco)";
        }
    }
    
    let subtotal = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    let total = subtotal;
    
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "percentual") {
        total *= (1 - cuponsValidos[cupomAplicado].desconto / 100);
    }
    
    let finalDeliveryFee = deliveryFee;
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "fretegratis") {
        finalDeliveryFee = 0;
    }
    total += finalDeliveryFee;
    
    const schedule = document.getElementById('checkoutSchedule').value;
    const firstTime = document.querySelector('input[name="firstTime"]:checked');
    const galaoValidity = document.getElementById('galaoValidity').value;
    
    let message = `*Pedido MJ Águas*\n\n`;
    message += `*Cliente:* ${name}\n`;
    message += `*Telefone:* ${phone}\n`;
    
    if (schedule) {
        const formattedSchedule = new Date(schedule).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
        message += `*Agendamento:* ${formattedSchedule}\n`;
    }
    
    if (firstTime && firstTime.value === 'sim') {
        message += `*Primeira Compra:* Sim\n`;
        if (galaoValidity) {
            const dataFormatada = new Date(galaoValidity).toLocaleDateString('pt-BR');
            message += `*Data de Validade do Galão:* ${dataFormatada}\n`;
        }
    }
    message += `\n`;
    
    message += `*Itens do pedido:*\n`;
    cart.forEach(item => {
        message += `- ${item.nome} (${item.quantidade}x) - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
    });
    
    message += `\n*Subtotal:* R$ ${subtotal.toFixed(2)}\n`;
    
    if (cupomAplicado) {
        message += `*Cupom aplicado:* ${cupomAplicado}\n`;
        if (cuponsValidos[cupomAplicado].tipo === "percentual") {
            message += `*Desconto:* ${cuponsValidos[cupomAplicado].desconto}%\n`;
        }
    }
    
    message += `*Frete:* Será confirmado conforme distância\n\n`;
    
    message += `*Forma de entrega:* ${deliveryMethod === 'delivery' ? 'Entrega em Casa' : 'Retirar no Local'}\n`;
    if (deliveryMethod === 'delivery') {
        message += `*Endereço:* ${address}\n`;
    }
    message += `*Forma de pagamento:* ${paymentDetails}\n\n`;
    
    if (notes) {
        message += `*Observações:*\n${notes}\n\n`;
    }
    
    message += `Aguardando confirmação!`;
    
    const phoneNumber = "5511997585578";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    
    document.getElementById('checkoutPage').style.display = 'none';
    document.getElementById('orderConfirmation').style.display = 'block';
    
    cart = [];
    cupomAplicado = null;
    deliveryFee = 0;
    cepValidado = false;
    updateCartIcon();
}

function showCoolNotification(message) {
    Swal.fire({
        position: 'top-end',
        icon: 'info',
        text: message,
        showConfirmButton: false,
        timer: 3000,
        toast: true
    });
}

function abrirAssistente() {
    document.getElementById('assistente').style.display = 'block';
    document.getElementById('btnAbrirAssistente').style.display = 'none';
    document.getElementById('assistente').style.animation = 'none';
    setTimeout(() => {
        document.getElementById('assistente').style.animation = 'surgir 0.3s ease-out';
    }, 10);
}

function fecharAssistente() {
    document.getElementById('assistente').style.display = 'none';
    document.getElementById('btnAbrirAssistente').style.display = 'block';
}

// Funcionalidade de arrastar o botão flutuante
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

const btnAbrirAssistente = document.getElementById('btnAbrirAssistente');

btnAbrirAssistente.addEventListener('mousedown', dragStart);
btnAbrirAssistente.addEventListener('touchstart', dragStart);

document.addEventListener('mousemove', drag);
document.addEventListener('touchmove', drag);

document.addEventListener('mouseup', dragEnd);
document.addEventListener('touchend', dragEnd);

function dragStart(e) {
    if (e.type === "touchstart") {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
    } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
    }

    if (e.target === btnAbrirAssistente) {
        isDragging = true;
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();
        
        if (e.type === "touchmove") {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, btnAbrirAssistente);
    }
}

function dragEnd(e) {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
}

function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.assistente') && !e.target.closest('.btn-abrir-assistente')) {
        fecharAssistente();
    }
});

// ========== NOVAS FUNCIONALIDADES ==========

// Função para mostrar/ocultar campo de data de validade do galão
function toggleGalaoValidity() {
    const firstTimeSim = document.getElementById('firstTimeSim').checked;
    const galaoValidityGroup = document.getElementById('galaoValidityGroup');
    
    if (firstTimeSim) {
        galaoValidityGroup.style.display = 'block';
    } else {
        galaoValidityGroup.style.display = 'none';
        document.getElementById('galaoValidity').value = '';
    }
}

// Função para abrir WhatsApp com mensagem de "Avise-me"
function avisarMeWhatsapp(nomeProduto) {
    const mensagem = `Olá, gostaria de ser avisado quando o produto "${nomeProduto}" estiver disponível`;
    const phoneNumber = "5511997585578";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}

// Atualizar a função nextStep para validar primeira compra e data de validade
const originalNextStep = window.nextStep;
window.nextStep = function(step) {
    if (step === 'payment') {
        const name = document.getElementById('checkoutName').value.trim();
        const phone = document.getElementById('checkoutPhone').value.trim();
        const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked');
        const firstTime = document.querySelector('input[name="firstTime"]:checked');
        
        if (!name || !phone || !deliveryMethod || !firstTime) {
            showCoolNotification("❌ Preencha todas as informações obrigatórias");
            return;
        }
        
        // Se é primeira compra, validar data de validade
        if (firstTime.value === 'sim') {
            const galaoValidity = document.getElementById('galaoValidity').value;
            if (!galaoValidity) {
                showCoolNotification("❌ Informe a data de validade do seu galão");
                return;
            }
        }
        
        if (deliveryMethod.value === 'delivery') {
            const address = document.getElementById('checkoutAddress').value.trim();
            if (!address) {
                showCoolNotification("❌ Informe o endereço de entrega");
                return;
            }
        }
    }
    
    // Chamar a função original
    originalNextStep.call(this, step);
};

// Atualizar a função confirmOrder para incluir informações de primeira compra
const originalConfirmOrder = window.confirmOrder;
window.confirmOrder = function() {
    const name = document.getElementById('checkoutName').value.trim();
    const phone = document.getElementById('checkoutPhone').value.trim();
    const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked').value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const address = deliveryMethod === 'delivery' ? document.getElementById('checkoutAddress').value.trim() : '';
    const notes = document.getElementById('checkoutNotes').value.trim();
    const firstTime = document.querySelector('input[name="firstTime"]:checked');
    const galaoValidity = document.getElementById('galaoValidity').value;
    
    let paymentDetails = paymentMethod === 'pix' ? 'Pix' : 
                       paymentMethod === 'card' ? 'Cartão' : 'Dinheiro';
    
    if (paymentMethod === 'cash') {
        const changeOption = document.querySelector('input[name="changeOption"]:checked').value;
        if (changeOption === 'yes') {
            const cashAmount = document.getElementById('cashAmount').value;
            paymentDetails += ` (Troco para R$ ${cashAmount})`;
        } else {
            paymentDetails += " (Não precisa de troco)";
        }
    }
    
    let subtotal = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    let total = subtotal;
    
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "percentual") {
        total *= (1 - cuponsValidos[cupomAplicado].desconto / 100);
    }
    
    let finalDeliveryFee = deliveryFee;
    if (cupomAplicado && cuponsValidos[cupomAplicado].tipo === "fretegratis") {
        finalDeliveryFee = 0;
    }
    total += finalDeliveryFee;
    
    let message = `*Pedido MJ Águas*\n\n`;
    message += `*Cliente:* ${name}\n`;
    message += `*Telefone:* ${phone}\n`;
    
    // Adicionar informação de primeira compra e data de validade
    if (firstTime && firstTime.value === 'sim') {
        message += `*Primeira Compra:* Sim\n`;
        if (galaoValidity) {
            const dataFormatada = new Date(galaoValidity).toLocaleDateString('pt-BR');
            message += `*Data de Validade do Galão:* ${dataFormatada}\n`;
        }
    }
    message += `\n`;
    
    message += `*Itens do pedido:*\n`;
    cart.forEach(item => {
        message += `- ${item.nome} (${item.quantidade}x) - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
    });
    
    message += `\n*Subtotal:* R$ ${subtotal.toFixed(2)}\n`;
    
    if (cupomAplicado) {
        message += `*Cupom aplicado:* ${cupomAplicado}\n`;
        if (cuponsValidos[cupomAplicado].tipo === "percentual") {
            message += `*Desconto:* ${cuponsValidos[cupomAplicado].desconto}%\n`;
        }
    }
    
    message += `*Frete:* Será confirmado conforme distância\n\n`;
    
    message += `*Forma de entrega:* ${deliveryMethod === 'delivery' ? 'Entrega em Casa' : 'Retirar no Local'}\n`;
    if (deliveryMethod === 'delivery') {
        message += `*Endereço:* ${address}\n`;
    }
    message += `*Forma de pagamento:* ${paymentDetails}\n\n`;
    
    if (notes) {
        message += `*Observações:*\n${notes}\n\n`;
    }
    
    message += `Aguardando confirmação!`;
    
    const phoneNumber = "5511997585578";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    
    document.getElementById('checkoutPage').style.display = 'none';
    document.getElementById('orderConfirmation').style.display = 'block';
    
    cart = [];
    cupomAplicado = null;
    deliveryFee = 0;
    cepValidado = false;
    updateCartIcon();
};


// Função para validar horário de agendamento (9:30 - 17:30)
function validateScheduleTime() {
    const scheduleInput = document.getElementById('checkoutSchedule');
    const scheduleError = document.getElementById('scheduleError');
    const scheduleValue = scheduleInput.value;
    
    if (!scheduleValue) {
        scheduleError.style.display = 'none';
        return true;
    }
    
    const scheduledDate = new Date(scheduleValue);
    const hours = scheduledDate.getHours();
    const minutes = scheduledDate.getMinutes();
    
    // Validar se está entre 9:30 (9.5) e 17:30 (17.5)
    const timeInDecimal = hours + (minutes / 60);
    const minTime = 9.5; // 9:30
    const maxTime = 17.5; // 17:30
    
    if (timeInDecimal < minTime || timeInDecimal > maxTime) {
        scheduleError.style.display = 'block';
        scheduleInput.value = '';
        return false;
    } else {
        scheduleError.style.display = 'none';
        return true;
    }
}


// ========== FIREBASE AUTHENTICATION ========== //

let usuarioLogado = null;

// Verificar se o usuário está logado
window.addEventListener('DOMContentLoaded', () => {
    if (window.firebase && window.firebase.auth) {
        window.firebase.onAuthStateChanged(window.firebase.auth, (user) => {
            usuarioLogado = user;
            if (user) {
                console.log('Usuário logado:', user.email);
                carregarDadosUsuario(user.uid);
                mostrarBotaoLogout();
            } else {
                console.log('Nenhum usuário logado');
                mostrarBotaoLogin();
            }
        });
    }
});

// Função para registrar novo usuário
async function registrarUsuario() {
    const email = prompt('Digite seu email:');
    if (!email) return;
    
    const senha = prompt('Digite uma senha:');
    if (!senha) return;
    
    const nome = prompt('Digite seu nome:');
    if (!nome) return;
    
    const telefone = prompt('Digite seu telefone:');
    if (!telefone) return;
    
    try {
        const userCredential = await window.firebase.createUserWithEmailAndPassword(window.firebase.auth, email, senha);
        const user = userCredential.user;
        
        // Salvar dados do usuário no Firestore
        await window.firebase.setDoc(window.firebase.doc(window.firebase.db, 'clientes', user.uid), {
            nome: nome,
            email: email,
            telefone: telefone,
            endereco: '',
            dataCriacao: new Date(),
            pedidos: []
        });
        
        showCoolNotification('✅ Conta criada com sucesso!');
        usuarioLogado = user;
        carregarDadosUsuario(user.uid);
        mostrarBotaoLogout();
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

// Função para fazer login
async function fazerLogin() {
    const email = prompt('Digite seu email:');
    if (!email) return;
    
    const senha = prompt('Digite sua senha:');
    if (!senha) return;
    
    try {
        const userCredential = await window.firebase.signInWithEmailAndPassword(window.firebase.auth, email, senha);
        const user = userCredential.user;
        
        showCoolNotification('✅ Login realizado com sucesso!');
        usuarioLogado = user;
        carregarDadosUsuario(user.uid);
        mostrarBotaoLogout();
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

// Função para fazer logout
async function fazerLogout() {
    try {
        await window.firebase.signOut(window.firebase.auth);
        usuarioLogado = null;
        showCoolNotification('✅ Logout realizado!');
        limparDadosFormulario();
        mostrarBotaoLogin();
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

// Função para carregar dados do usuário
async function carregarDadosUsuario(uid) {
    try {
        const docRef = window.firebase.doc(window.firebase.db, 'clientes', uid);
        const docSnap = await window.firebase.getDoc(docRef);
        
        if (docSnap.exists()) {
            const dados = docSnap.data();
            document.getElementById('checkoutName').value = dados.nome || '';
            document.getElementById('checkoutPhone').value = dados.telefone || '';
            document.getElementById('checkoutAddress').value = dados.endereco || '';
        }
    } catch (error) {
        console.log('Erro ao carregar dados:', error);
    }
}

// Função para salvar pedido no Firebase
async function salvarPedidoFirebase(pedidoData) {
    if (!usuarioLogado) {
        showCoolNotification('❌ Você precisa estar logado para fazer um pedido');
        return false;
    }
    
    try {
        await window.firebase.addDoc(window.firebase.collection(window.firebase.db, 'pedidos'), {
            uid: usuarioLogado.uid,
            email: usuarioLogado.email,
            ...pedidoData,
            dataPedido: new Date()
        });
        
        // Atualizar dados do usuário
        const docRef = window.firebase.doc(window.firebase.db, 'clientes', usuarioLogado.uid);
        await window.firebase.setDoc(docRef, {
            nome: document.getElementById('checkoutName').value,
            telefone: document.getElementById('checkoutPhone').value,
            endereco: document.getElementById('checkoutAddress').value
        }, { merge: true });
        
        return true;
    } catch (error) {
        console.log('Erro ao salvar pedido:', error);
        return false;
    }
}

// Função para mostrar botão de login
function mostrarBotaoLogin() {
    const header = document.querySelector('.header');
    let loginBtn = document.getElementById('loginBtn');
    
    if (!loginBtn) {
        loginBtn = document.createElement('button');
        loginBtn.id = 'loginBtn';
        loginBtn.innerHTML = '<i class="fas fa-user"></i> Login / Registrar';
        loginBtn.style.cssText = 'position: absolute; top: 20px; right: 20px; padding: 10px 20px; background: #0066cc; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; z-index: 100;';
        
        const dropdown = document.createElement('div');
        dropdown.id = 'loginDropdown';
        dropdown.style.cssText = 'position: absolute; top: 60px; right: 20px; background: white; border: 1px solid #ddd; border-radius: 5px; z-index: 101; display: none; box-shadow: 0 4px 6px rgba(0,0,0,0.1);';
        dropdown.innerHTML = `
            <button onclick="fazerLogin()" style="display: block; width: 100%; padding: 10px; border: none; background: none; cursor: pointer; text-align: left; border-bottom: 1px solid #ddd;">
                <i class="fas fa-sign-in-alt"></i> Fazer Login
            </button>
            <button onclick="registrarUsuario()" style="display: block; width: 100%; padding: 10px; border: none; background: none; cursor: pointer; text-align: left;">
                <i class="fas fa-user-plus"></i> Criar Conta
            </button>
        `;
        
        loginBtn.addEventListener('click', () => {
            dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        });
        
        header.appendChild(loginBtn);
        header.appendChild(dropdown);
    }
}

// Função para mostrar botão de logout
function mostrarBotaoLogout() {
    const header = document.querySelector('.header');
    let logoutBtn = document.getElementById('logoutBtn');
    let loginBtn = document.getElementById('loginBtn');
    
    if (loginBtn) loginBtn.style.display = 'none';
    
    if (!logoutBtn) {
        logoutBtn = document.createElement('button');
        logoutBtn.id = 'logoutBtn';
        logoutBtn.innerHTML = `<i class="fas fa-user-check"></i> ${usuarioLogado.email} - Logout`;
        logoutBtn.style.cssText = 'position: absolute; top: 20px; right: 20px; padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; z-index: 100;';
        logoutBtn.addEventListener('click', fazerLogout);
        header.appendChild(logoutBtn);
    } else {
        logoutBtn.innerHTML = `<i class="fas fa-user-check"></i> ${usuarioLogado.email} - Logout`;
        logoutBtn.style.display = 'block';
    }
}

// Função para limpar dados do formulário
function limparDadosFormulario() {
    document.getElementById('checkoutName').value = '';
    document.getElementById('checkoutPhone').value = '';
    document.getElementById('checkoutAddress').value = '';
}
