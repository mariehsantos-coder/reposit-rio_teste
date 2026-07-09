JavaScript


document.addEventListener('DOMContentLoaded', () => {
    
    // Lógica dos Botões de Curtir
    const likeButtons = document.querySelectorAll('.btn-like');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const countSpan = button.querySelector('.like-count');
            let currentLikes = parseInt(countSpan.textContent);
            currentLikes++;
            countSpan.textContent = currentLikes;
            
            // Efeito visual simples ao clicar
            button.style.transform = 'scale(1.05)';
            setTimeout(() => button.style.transform = 'scale(1)', 100);
        });
    });

    // Lógica do Formulário de Histórias
    const commentForm = document.getElementById('comment-form');
    const commentsContainer = document.getElementById('comments-container');

    commentForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita que a página recarregue

        // Captura os valores digitados
        const username = document.getElementById('username').value;
        const message = document.getElementById('message').value;

        // Cria a estrutura do novo comentário
        const commentCard = document.createElement('div');
        commentCard.classList.add('comment-card');
        
        commentCard.innerHTML = `
            <strong>📌 ${username} diz:</strong>
            <p>${message}</p>
        `;

        // Adiciona o comentário no topo da lista
        commentsContainer.insertBefore(commentCard, commentsContainer.firstChild);

        // Limpa os campos do formulário
        commentForm.reset();
    });
});