window.addEventListener('DOMContentLoaded', navigator, false);
window.addEventListener('hashchange', navigator, false);


function navigator(){
    console.log({location});

    if (location.hash.startsWith('#trends')){
        console.log('tendencias pa');
    } else if (location.hash.startsWith('#search')){
        console.log('busqueda pa');
    }else if (location.hash.startsWith('#movie=')){
        console.log('movies');
    }else if(location.hash.startsWith('#category=')){
        console.log('category');
    }else {
        console.log('home');
    }


    location.hash
}

