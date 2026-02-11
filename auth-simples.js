// ========== AUTENTICAÇÃO FIREBASE SIMPLIFICADA ========== //

let usuarioLogado = null;

// Verificar se o usuário está logado ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    if (window.firebase && window.firebase.auth) {
        window.firebase.onAuthStateChanged(window.firebase.auth, (user) => {
            usuarioLogado = user;
            if (user) {
                console.log('Usuário logado:', user.email);
                carregarDadosUsuario(user.uid);
            } else {
                console.log('Nenhum usuário logado');
            }
        });
    }
});

// ========== FUNÇÕES DE AUTENTICAÇÃO ========== //

async function fazerLoginCheckout() {
    const email = document.getElementById('loginEmailCheckout').value.trim();
    const senha = document.getElementById('loginSenhaCheckout').value.trim();
    
    if (!email || !senha) {
        showCoolNotification('❌ Preencha email e senha');
        return;
    }
    
    try {
        const userCredential = await window.firebase.signInWithEmailAndPassword(window.firebase.auth, email, senha);
        usuarioLogado = userCredential.user;
        
        showCoolNotification('✅ Login realizado com sucesso!');
        carregarDadosUsuario(usuarioLogado.uid);
        
        // Limpar campos e esconder login
        document.getElementById('loginEmailCheckout').value = '';
        document.getElementById('loginSenhaCheckout').value = '';
        document.getElementById('checkoutLoginSection').style.display = 'none';
        document.getElementById('checkoutInfoSection').style.display = 'block';
    } catch (error) {
        showCoolNotification('❌ Email ou senha incorretos');
    }
}

async function registrarUsuarioCheckout() {
    const nome = document.getElementById('registroNomeCheckout').value.trim();
    const email = document.getElementById('registroEmailCheckout').value.trim();
    const telefone = document.getElementById('registroTelefoneCheckout').value.trim();
    const senha = document.getElementById('registroSenhaCheckout').value.trim();
    const senhaConfirm = document.getElementById('registroSenhaConfirmCheckout').value.trim();
    
    if (!nome || !email || !telefone || !senha || !senhaConfirm) {
        showCoolNotification('❌ Preencha todos os campos');
        return;
    }
    
    if (senha !== senhaConfirm) {
        showCoolNotification('❌ As senhas não conferem');
        return;
    }
    
    if (senha.length < 6) {
        showCoolNotification('❌ A senha deve ter pelo menos 6 caracteres');
        return;
    }
    
    try {
        const userCredential = await window.firebase.createUserWithEmailAndPassword(window.firebase.auth, email, senha);
        const user = userCredential.user;
        
        // Salvar dados no Firestore
        await window.firebase.setDoc(window.firebase.doc(window.firebase.db, 'clientes', user.uid), {
            nome: nome,
            email: email,
            telefone: telefone,
            endereco: '',
            dataCriacao: new Date()
        });
        
        usuarioLogado = user;
        
        showCoolNotification('✅ Conta criada com sucesso!');
        
        // Limpar campos e esconder registro
        document.getElementById('registroNomeCheckout').value = '';
        document.getElementById('registroEmailCheckout').value = '';
        document.getElementById('registroTelefoneCheckout').value = '';
        document.getElementById('registroSenhaCheckout').value = '';
        document.getElementById('registroSenhaConfirmCheckout').value = '';
        document.getElementById('checkoutLoginSection').style.display = 'none';
        document.getElementById('checkoutInfoSection').style.display = 'block';
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

function mudarAbaCheckout(aba) {
    document.querySelectorAll('#checkoutLoginSection .tab-content').forEach(el => {
        el.style.display = 'none';
    });
    document.querySelectorAll('#checkoutLoginSection .tab-button').forEach(el => {
        el.classList.remove('active');
    });
    
    document.getElementById('tab-checkout-' + aba).style.display = 'block';
    event.target.classList.add('active');
}

function continuarSemLogin() {
    usuarioLogado = null;
    document.getElementById('checkoutLoginSection').style.display = 'none';
    document.getElementById('checkoutInfoSection').style.display = 'block';
    showCoolNotification('✅ Continuando como convidado');
}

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

async function salvarPedidoFirebase(pedidoData) {
    if (!usuarioLogado) {
        return true; // Continua mesmo sem login
    }
    
    try {
        const dadosPedido = {
            ...pedidoData,
            uid: usuarioLogado.uid,
            email: usuarioLogado.email,
            dataPedido: new Date(),
            total: cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0)
        };
        
        await window.firebase.addDoc(window.firebase.collection(window.firebase.db, 'pedidos'), dadosPedido);
        
        return true;
    } catch (error) {
        console.log('Erro ao salvar pedido:', error);
        return true; // Continua mesmo com erro
    }
}
