var siteNameInput = document.getElementById('bookMark');
var siteUrlInput = document.getElementById('url');
console.log(siteNameInput.value);
console.log(siteUrlInput);
var layer=document.getElementById('layer');
var alertName=document.getElementById('alertName');
var allBooks;
var alertClosed = false;
if (localStorage.getItem('bookStorage') === null) {
    allBooks = []
}

else {
    allBooks = JSON.parse(localStorage.getItem('bookStorage'))
    displayBooks()
}

function addBook() {
        
    if(validationTest()==true){
 var book = {
        name: siteNameInput.value,
        url: siteUrlInput.value
    }
    allBooks.push(book);
    console.log(allBooks);
    localStorage.setItem('bookStorage', JSON.stringify(allBooks));
    displayBooks();
    clearInput();
    }
   

}
function clearInput() {
    siteNameInput.value = '';
    siteUrlInput.value = '';
}
function displayBooks() {
    var cartuna = '';
    for (var i = 0; i <allBooks.length; i++) {
        cartuna += `
            <tr>
          <td>${i+1}</td>
          <td>${allBooks[i].name}</td>
          <td><a href="${allBooks[i].url}"
          >
            
          <button type="button" class="btn btnVisit"><i class="fa-solid fa-eye"></i> Visit</button>  
          </a>
          </td>
          <td>
          <a>
            
          <button type="button" onclick=' deleteBook(${i}) ' class="btn btnDelete"><i class="fa-solid fa-trash"></i> Delete</button>  
          </a>
          </td>
        </tr>
   `
    }
    document.getElementById('tableBody').innerHTML = cartuna;
}

function deleteBook(j) {

    allBooks.splice(j, 1);
    localStorage.setItem('bookStorage', JSON.stringify(allBooks))

    displayBooks();

}
function validationTest() {
    var regexName = /^[a-zA-Z1-9]{2,}$/;
    var regexUrl = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w-./?%&=]*)?$/;

    var productName = siteNameInput.value;
    var productUrl = siteUrlInput.value;

    if (regexName.test(productName) && regexUrl.test(productUrl)) {
        siteNameInput.classList.add('is-valid');
        siteNameInput.classList.remove('is-invalid');
        siteUrlInput.classList.add('is-valid');
        siteUrlInput.classList.remove('is-invalid');

        alertName.classList.add('d-none');
        layer.classList.add('d-none');
        return true;
    } else {
        if (!regexName.test(productName)) {
            siteNameInput.classList.add('is-invalid');
            siteNameInput.classList.remove('is-valid');
        } else {
            siteNameInput.classList.add('is-valid');
            siteNameInput.classList.remove('is-invalid');
        }

        if (!regexUrl.test(productUrl)) {
            siteUrlInput.classList.add('is-invalid');
            siteUrlInput.classList.remove('is-valid');
        } else {
            siteUrlInput.classList.add('is-valid');
            siteUrlInput.classList.remove('is-invalid');
        }

        if (!alertClosed) {
            alertName.classList.remove('d-none');
            layer.classList.remove('d-none');
        }

        return false;
    }
}


alertName.addEventListener('closed.bs.alert', function () {
    layer.classList.add('d-none');
    alertName.classList.add('d-none');
    alertClosed = true;
});
document.querySelector(".btn-close").addEventListener("click", function()
{
    alertName.classList.add('d-none');
    layer.classList.add('d-none');
})