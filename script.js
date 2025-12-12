

// referens
const fullname = document.querySelector('.fullname')
const phonnumber = document.getElementById('phone-number')
const submitbuttom = document.querySelector('.button1')
const table = document.querySelector('.tabl1')
const tbody = document.querySelector('.tbody')
const deleatbtn = document.querySelector('.delet')
const reftabl = document.querySelector('table')
const tablerowlenth = document.querySelector('table').rows.lenght
console.log(tablerowlenth)
// console.log(reftabl)
// console.log(tbody)

submitbuttom.addEventListener('click',()=>{
    const fullnamevalue = fullname.value
    const phonnumbervalue = phonnumber.value

    
     let tr= tbody.innerHTML +=`   <tr>
                    <td>${fullnamevalue}</td>
                    <td>${phonnumbervalue}</td>
                     <td class="buttons"><button class="edit">Edit</button> <button class="delet">Delet</button></td>
                </tr>`;

    table.appendChild(tr)

   
    /* 
    let trnew = document.createElement("tr")
     let td1 = document.createElement("td")
     let td2 = document.createElement("td")
     console.log(trnew)
     console.log(td1)
     //text condent
     let td1textcondent = td1.textContent = fullnamevalue

     let td2textcondent = 

     //appanding
     trnew.innerHTML = `<td>${fullnamevalue} </td>`
     trnew.innerHTML = `<td>${phonnumbervalue} </td>`
     
   
     tbody.appendChild(trnew)
       */
})


function onDeletRow(event){
   
  const btn = event.target;
  btn.event.remove()

}
deleatbtn.addEventListener('click', onDeletRow)

