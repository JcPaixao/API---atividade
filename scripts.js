// ⚠️ ATENÇÃO: Substitua a URL abaixo pela sua URL gerada no crudcrud.com
// Deve ficar algo como: 'https://crudcrud.com/api/1234567890abcdef/clientes'
const API_URL = 'https://crudcrud.com/api/73ba37990bc940589c701b0955c22f05/clientes';

const clientForm = document.getElementById('client-form');
const clientList = document.getElementById('client-list');

// Evento de submissão do formulário
clientForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // Evita que a página recarregue

    const nameInput = document.getElementById('name').value;
    const emailInput = document.getElementById('email').value;

    const newClient = {
        nome: nameInput,
        email: emailInput
    };

    await registerClient(newClient);
    
    // Limpa o formulário após cadastrar
    clientForm.reset();
});

// Função para Cadastrar Cliente na API (POST)
async function registerClient(client) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(client)
        });

        if (response.ok) {
            console.log('Cliente cadastrado com sucesso!');
            loadClients(); // Recarrega a lista para mostrar o novo cliente
        } else {
            console.error('Erro ao cadastrar cliente');
        }
    } catch (error) {
        console.error('Erro na requisição POST:', error);
    }
}

// Função para Listar Clientes da API (GET)
async function loadClients() {
    try {
        const response = await fetch(API_URL);
        const clients = await response.json();
        
        // Limpa a lista atual na tela
        clientList.innerHTML = '';

        // Percorre os clientes recebidos e cria os elementos na tela
        clients.forEach(client => {
            const li = document.createElement('li');
            
            // O CrudCrud gera automaticamente um ID chamado "_id"
            li.innerHTML = `
                <div class="client-info">
                    <span class="client-name">${client.nome}</span>
                    <span class="client-email">${client.email}</span>
                </div>
                <button class="btn-delete" onclick="deleteClient('${client._id}')">Excluir</button>
            `;
            
            clientList.appendChild(li);
        });
        
        console.log('Clientes carregados:', clients);
    } catch (error) {
        console.error('Erro na requisição GET:', error);
    }
}

// Função para Excluir Cliente da API (DELETE)
async function deleteClient(id) {
    // Confirmação simples antes de apagar
    if(!confirm("Tem certeza que deseja excluir este cliente?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            console.log(`Cliente com ID ${id} excluído com sucesso!`);
            loadClients(); // Atualiza a lista após a exclusão
        } else {
            console.error('Erro ao excluir cliente');
        }
    } catch (error) {
        console.error('Erro na requisição DELETE:', error);
    }
}

// Carrega a lista de clientes assim que a página é aberta
loadClients();