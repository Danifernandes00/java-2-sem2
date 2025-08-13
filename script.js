let posts = [
    {
        text: "Este é o primeiro post",
        category: "Notícias",
        image: "https://placedog.net/150?random=1",
        date: "12/10/2021 12:00:00"
    },
    {
        text: "Este é o segundo post",
        category: "Dicas",
        image: "https://placedog.net/150?random=2",
        date: "12/10/2022 12:00:00"
    },
    {
        text: "Este é o terceiro post teste",
        category: "Eventos",
        date: "12/10/2023 12:00:00"
    }
];
window.onload = function(){
    mostrarPosts();

    document.querySelector("#apostForm").addEventListener('subimit', addPost)
}

//create
function addPost(evento){
    evento.preventDefault();
    const textoPost = document.querySelector('#postText').value;
    const categoriaPost = document.querySelector('#postCategory').value;
    const imagePost = document.querySelector('#postImage').value;

    const novoPost = {
        text :textoPost,
        category : categoriaPost,
        image : imagePost,
        date : new Date().toLocaleDateString()
    }

    posts.unshift(novoPost)

    mostrarPosts()

}


function mostrarPosts(){
    //pega o elemento que tera a lista de post no html
    const listaPosts = document.querySelector('#postList')
    //listaPosts.classList.add('Card');

    posts.forEach(pegaItem =>{

        const cardpost = document.createElement('div')

        cardpost.innerHTML =`
            <h2>${pegaItem.text}</h2>
            ${pegaItem.image? `<img src= ${pegaItem.image} />` : ""}
            <p>categoria: ${pegaItem.category}</p>
            <p>Data:: ${pegaItem.date}</p>
            <button>Deletar</button>
            <button>Confirmar</button>
        `
        listaPosts.append(cardpost)
    }
    )    
}
