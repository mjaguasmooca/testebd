// ========== AUTENTICAÇÃO FIREBASE PROFISSIONAL ========== //

let usuarioLogado = null;
let usuarioConvidado = false;

// Verificar se o usuário está logado ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    if (window.firebase && window.firebase.auth) {
        window.firebase.onAuthStateChanged(window.firebase.auth, (user) => {
            usuarioLogado = user;
            if (user) {
                console.log('Usuário logado:', user.email);
                atualizarUILogado();
                carregarDadosUsuario(user.uid);
            } else {
                console.log('Nenhum usuário logado');
                atualizarUIDeslogado();
            }
        });
    }
});

// ========== FUNÇÕES DE MODAL ========== //

function abrirLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

function fecharLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function abrirMinhaContaModal() {
    if (!usuarioLogado && !usuarioConvidado) {
        showCoolNotification('❌ Você precisa estar logado');
        return;
    }
    document.getElementById('minhaContaModal').style.display = 'flex';
    carregarPedidosUsuario();
}

function fecharMinhaContaModal() {
    document.getElementById('minhaContaModal').style.display = 'none';
}

// ========== FUNÇÕES DE ABAS ========== //

function mudarAbaLogin(aba) {
    document.querySelectorAll('#loginModal .tab-content').forEach(el => {
        el.classList.remove('active');
    });
    document.querySelectorAll('#loginModal .tab-button').forEach(el => {
        el.classList.remove('active');
    });
    
    document.getElementById('tab-' + aba).classList.add('active');
    event.target.classList.add('active');
}

function mudarAbaConta(aba) {
    document.querySelectorAll('#minhaContaModal .tab-content').forEach(el => {
        el.classList.remove('active');
    });
    document.querySelectorAll('#minhaContaModal .tab-button').forEach(el => {
        el.classList.remove('active');
    });
    
    document.getElementById('tab-' + aba).classList.add('active');
    event.target.classList.add('active');
}

// ========== AUTENTICAÇÃO ========== //

async function fazerLoginModal() {
    const email = document.getElementById('loginEmail').value.trim();
    const senha = document.getElementById('loginSenha').value.trim();
    
    if (!email || !senha) {
        showCoolNotification('❌ Preencha email e senha');
        return;
    }
    
    try {
        const userCredential = await window.firebase.signInWithEmailAndPassword(window.firebase.auth, email, senha);
        usuarioLogado = userCredential.user;
        usuarioConvidado = false;
        
        showCoolNotification('✅ Login realizado com sucesso!');
        fecharLoginModal();
        atualizarUILogado();
        carregarDadosUsuario(usuarioLogado.uid);
        
        // Limpar campos
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginSenha').value = '';
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

async function registrarUsuarioModal() {
    const nome = document.getElementById('registroNome').value.trim();
    const email = document.getElementById('registroEmail').value.trim();
    const telefone = document.getElementById('registroTelefone').value.trim();
    const senha = document.getElementById('registroSenha').value.trim();
    const senhaConfirm = document.getElementById('registroSenhaConfirm').value.trim();
    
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
            dataCriacao: new Date(),
            pedidos: []
        });
        
        usuarioLogado = user;
        usuarioConvidado = false;
        
        showCoolNotification('✅ Conta criada com sucesso!');
        fecharLoginModal();
        atualizarUILogado();
        
        // Limpar campos
        document.getElementById('registroNome').value = '';
        document.getElementById('registroEmail').value = '';
        document.getElementById('registroTelefone').value = '';
        document.getElementById('registroSenha').value = '';
        document.getElementById('registroSenhaConfirm').value = '';
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

async function recuperarSenhaModal() {
    const email = document.getElementById('recuperarEmail').value.trim();
    
    if (!email) {
        showCoolNotification('❌ Digite seu email');
        return;
    }
    
    try {
        await window.firebase.sendPasswordResetEmail(window.firebase.auth, email);
        showCoolNotification('✅ Email de recuperação enviado!');
        document.getElementById('recuperarEmail').value = '';
        setTimeout(() => mudarAbaLogin('login'), 2000);
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

function continuarComoConvidado() {
    usuarioConvidado = true;
    showCoolNotification('✅ Continuando como convidado');
    fecharLoginModal();
    atualizarUIConvidado();
}

async function fazerLogoutHeader() {
    try {
        await window.firebase.signOut(window.firebase.auth);
        usuarioLogado = null;
        usuarioConvidado = false;
        showCoolNotification('✅ Logout realizado!');
        atualizarUIDeslogado();
        
        // Limpar dados do formulário
        document.getElementById('checkoutName').value = '';
        document.getElementById('checkoutPhone').value = '';
        document.getElementById('checkoutAddress').value = '';
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

// ========== DADOS DO USUÁRIO ========== //

async function carregarDadosUsuario(uid) {
    try {
        const docRef = window.firebase.doc(window.firebase.db, 'clientes', uid);
        const docSnap = await window.firebase.getDoc(docRef);
        
        if (docSnap.exists()) {
            const dados = docSnap.data();
            document.getElementById('checkoutName').value = dados.nome || '';
            document.getElementById('checkoutPhone').value = dados.telefone || '';
            document.getElementById('checkoutAddress').value = dados.endereco || '';
            
            // Carregar no modal de conta
            document.getElementById('editNome').value = dados.nome || '';
            document.getElementById('editEmail').value = dados.email || '';
            document.getElementById('editTelefone').value = dados.telefone || '';
            document.getElementById('editEndereco').value = dados.endereco || '';
        }
    } catch (error) {
        console.log('Erro ao carregar dados:', error);
    }
}

async function salvarDadosUsuario() {
    if (!usuarioLogado) {
        showCoolNotification('❌ Você precisa estar logado');
        return;
    }
    
    const nome = document.getElementById('editNome').value.trim();
    const telefone = document.getElementById('editTelefone').value.trim();
    const endereco = document.getElementById('editEndereco').value.trim();
    
    if (!nome || !telefone) {
        showCoolNotification('❌ Preencha nome e telefone');
        return;
    }
    
    try {
        const docRef = window.firebase.doc(window.firebase.db, 'clientes', usuarioLogado.uid);
        await window.firebase.setDoc(docRef, {
            nome: nome,
            telefone: telefone,
            endereco: endereco
        }, { merge: true });
        
        // Atualizar campos do checkout
        document.getElementById('checkoutName').value = nome;
        document.getElementById('checkoutPhone').value = telefone;
        document.getElementById('checkoutAddress').value = endereco;
        
        showCoolNotification('✅ Dados salvos com sucesso!');
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

async function carregarPedidosUsuario() {
    if (!usuarioLogado) {
        document.getElementById('listaPedidos').innerHTML = '<p>Nenhum pedido encontrado</p>';
        return;
    }
    
    try {
        const q = window.firebase.query(
            window.firebase.collection(window.firebase.db, 'pedidos'),
            window.firebase.where('uid', '==', usuarioLogado.uid)
        );
        
        const querySnapshot = await window.firebase.getDocs(q);
        const listaPedidos = document.getElementById('listaPedidos');
        
        if (querySnapshot.empty) {
            listaPedidos.innerHTML = '<p style="text-align: center; color: #666;">Você ainda não fez nenhum pedido</p>';
            return;
        }
        
        listaPedidos.innerHTML = '';
        
        querySnapshot.forEach((doc) => {
            const pedido = doc.data();
            const data = pedido.dataPedido ? new Date(pedido.dataPedido.toDate()).toLocaleDateString('pt-BR') : 'Data desconhecida';
            
            let itensHTML = '';
            if (pedido.itens && Array.isArray(pedido.itens)) {
                pedido.itens.forEach(item => {
                    itensHTML += `<div class="pedido-item-detalhe">• ${item.nome} (${item.quantidade}x) - R$ ${(item.preco * item.quantidade).toFixed(2)}</div>`;
                });
            }
            
            const pedidoHTML = `
                <div class="pedido-item">
                    <div class="pedido-header">
                        <span class="pedido-data">📅 ${data}</span>
                        <span class="pedido-valor">R$ ${pedido.total ? pedido.total.toFixed(2) : '0.00'}</span>
                    </div>
                    <div class="pedido-itens">
                        ${itensHTML || '<p>Sem itens</p>'}
                    </div>
                </div>
            `;
            
            listaPedidos.innerHTML += pedidoHTML;
        });
    } catch (error) {
        console.log('Erro ao carregar pedidos:', error);
        document.getElementById('listaPedidos').innerHTML = '<p>Erro ao carregar pedidos</p>';
    }
}

async function excluirConta() {
    if (!usuarioLogado) {
        showCoolNotification('❌ Você precisa estar logado');
        return;
    }
    
    if (!confirm('Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita!')) {
        return;
    }
    
    try {
        // Deletar dados do Firestore
        await window.firebase.deleteDoc(window.firebase.doc(window.firebase.db, 'clientes', usuarioLogado.uid));
        
        // Deletar conta do Firebase Auth
        await usuarioLogado.delete();
        
        usuarioLogado = null;
        usuarioConvidado = false;
        
        showCoolNotification('✅ Conta excluída com sucesso');
        fecharMinhaContaModal();
        atualizarUIDeslogado();
    } catch (error) {
        showCoolNotification('❌ Erro: ' + error.message);
    }
}

// ========== ATUALIZAR UI ========== //

function atualizarUILogado() {
    const btnLogin = document.getElementById('btnLoginHeader');
    const btnMinhaContaHeader = document.getElementById('btnMinhaContaHeader');
    const btnLogout = document.getElementById('btnLogoutHeader');
    
    if (btnLogin) btnLogin.style.display = 'none';
    if (btnMinhaContaHeader) {
        btnMinhaContaHeader.style.display = 'inline-block';
        btnMinhaContaHeader.innerHTML = `<i class="fas fa-user-circle"></i> ${usuarioLogado.email}`;
    }
    if (btnLogout) btnLogout.style.display = 'inline-block';
}

function atualizarUIConvidado() {
    const btnLogin = document.getElementById('btnLoginHeader');
    const btnMinhaContaHeader = document.getElementById('btnMinhaContaHeader');
    const btnLogout = document.getElementById('btnLogoutHeader');
    
    if (btnLogin) btnLogin.style.display = 'inline-block';
    if (btnMinhaContaHeader) btnMinhaContaHeader.style.display = 'none';
    if (btnLogout) btnLogout.style.display = 'none';
}

function atualizarUIDeslogado() {
    const btnLogin = document.getElementById('btnLoginHeader');
    const btnMinhaContaHeader = document.getElementById('btnMinhaContaHeader');
    const btnLogout = document.getElementById('btnLogoutHeader');
    
    if (btnLogin) btnLogin.style.display = 'inline-block';
    if (btnMinhaContaHeader) btnMinhaContaHeader.style.display = 'none';
    if (btnLogout) btnLogout.style.display = 'none';
}

// ========== SALVAR PEDIDO NO FIREBASE ========== //

async function salvarPedidoFirebase(pedidoData) {
    if (!usuarioLogado && !usuarioConvidado) {
        showCoolNotification('❌ Você precisa estar logado ou continuar como convidado');
        return false;
    }
    
    try {
        const dadosPedido = {
            ...pedidoData,
            dataPedido: new Date(),
            total: cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0)
        };
        
        if (usuarioLogado) {
            dadosPedido.uid = usuarioLogado.uid;
            dadosPedido.email = usuarioLogado.email;
            
            await window.firebase.addDoc(window.firebase.collection(window.firebase.db, 'pedidos'), dadosPedido);
        }
        
        return true;
    } catch (error) {
        console.log('Erro ao salvar pedido:', error);
        return false;
    }
}

// Fechar modal ao clicar fora
window.addEventListener('click', (e) => {
    const loginModal = document.getElementById('loginModal');
    const minhaContaModal = document.getElementById('minhaContaModal');
    
    if (e.target === loginModal) {
        fecharLoginModal();
    }
    if (e.target === minhaContaModal) {
        fecharMinhaContaModal();
    }
});
