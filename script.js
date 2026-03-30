let card = document.querySelector('.card')
let form = document.querySelector('#form');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    let input = document.querySelector('#inputBox').value;

    if(input == '' || input === ' '){
        alert('The Username is incorrect Try Again!')
        document.querySelector('#inputBox').value = '';
    }else{
    let requestUrl = `https://api.github.com/users/${input}`
    const xml = new XMLHttpRequest;
    xml.open('Get' , requestUrl);

    xml.onreadystatechange = function (){

        if(xml.readyState === 4){
            let data = JSON.parse(this.responseText)
            card.innerHTML = `<img id='bor' src = ${data.avatar_url}/>
            <h1 id="head">Followers:${data.followers}</h1>
            <p id="para">${data.bio}</p> `
        }

    document.querySelector('#inputBox').value = '';
    }
    xml.send();   
}
});