//  get element you want to set/get attributes of
link = document.getElementById('myLink')
console.log(link.getAttribute('href'))

link.setAttribute("href","https://www.iba-suk.edu.pk/")

link.removeAttribute('target')