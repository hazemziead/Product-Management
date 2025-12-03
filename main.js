let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads   = document.getElementById('ads')
let discount = document.getElementById('discount')
let total = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')
let mode = 'create'
let tmp  //متغير لاجل تعريف الاندكس في الابديت
function getTotal()
    {   
    if(price.value != ''){
        let result= (+price.value + +taxes.value + +ads.value)
        - +discount.value
        total.innerHTML = result
        total.style.background = 'green'
    }else{
        total.innerHTML = ''
        total.style.background = '#a00d02'
    }
    }
    //creat product
    let datapro
    if(localStorage.product != null){
        datapro = JSON.parse(localStorage.product)
    }else{
        datapro = []
    }
    submit.onclick = function(){ //هنا فنكشن الكريات
    let newPro = {
        title : title.value.toLowerCase(),
        price : price.value,
        taxes : taxes.value,
        ads   : ads.value,
        discount: discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value.toLowerCase()
    }
    // جزئية عمل الكاونت
    if(title.value!=''&&
        price.value!=''&&
        category.value!=''&&
        newPro.count<100){
    if(mode==='create'){
    if(newPro.count > 1){
        for(let i = 0 ;i < newPro.count ; i++ ){
            datapro.push(newPro)
        }
    }else{
        datapro.push(newPro)
    }
    }else{
        datapro[tmp]=newPro
        mode='create'
        submit.innerHTML = 'Create'
        count.style.display='block'
            }
        clearData()
    }
    localStorage.setItem('product',JSON.stringify(datapro))
    showData()
    }
    //Clear data
    function clearData(){
        title.value=''
        price.value=''
        taxes.value=''
        ads.value=''
        discount.value=''
        total.innerHTML=''
        count.value=''
        category.value=''
    }
    //Read
    function showData(){
        getTotal()
        let table=''
        for(let i = 0 ; i < datapro.length ; i++){
            table += `<tr>
                        <td>${i+1}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxes}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discount}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                        <td><button onclick="update(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                    </tr>` 
        }
    document.getElementById('tbody').innerHTML = table
    let btnDeleteAll= document.getElementById('deleteAll')
    if(datapro.length > 0){
        btnDeleteAll.innerHTML = `<button onclick="deleteAll()">Delete All (${datapro.length})</button>`
    }else{
        btnDeleteAll.innerHTML =''
    }
    }
    //أظهار البيانات عطول
    showData()

    //delete Data
    function deleteData(i){
        datapro.splice(i,1)
        localStorage.product = JSON.stringify(datapro)
        showData()
    }
    //delete All Data
    function deleteAll(){
        localStorage.clear()
        datapro.splice(0)
        showData()
    }
    //Update Data
    function update(i){
        title.value = datapro[i].title
        price.value = datapro[i].price
        taxes.value = datapro[i].taxes
        ads.value   = datapro[i].ads
        discount.value = datapro[i].discount
        count.style.display= 'none'
        getTotal()
        category.value = datapro[i].category
        submit.innerHTML = 'Update'
        mode = 'update'
        tmp = i
        scroll({
            top:0,
            behavior:"smooth"

        })
    }
    //search
    let searchMood = 'title'
    function getSearchMood(id){
        let searchBox = document.getElementById('search')
        if(id == 'searchTitle'){
            searchMood = 'title'
        }else{
            searchMood = 'category'
        }
        searchBox.placeholder = 'Search By ' + searchMood
        searchBox.focus()
        searchBox.value = ''
        showData()
    }
    function searchData(value){
        let table = ''
        for(i=0;i<datapro.length;i++){

        if(searchMood == 'title'){                          //جزئية البحث بالتايتل
        
                if(datapro[i].title.includes(value.toLowerCase())){
                table += `<tr>
                        <td>${i+1}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxes}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discount}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                        <td><button onclick="update(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                    </tr>` 
                }
              
        }
        else{                                               //جزئية البحث بالكاتيقوري
                if(datapro[i].category.includes(value.toLowerCase())){
                table += `<tr>
                        <td>${i+1}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxes}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discount}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                        <td><button onclick="update(${i})" id="update">update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                    </tr>` 
                }
            
        }

        }
        document.getElementById('tbody').innerHTML = table
    }
    //clean data   هنا نتحكم بالداتا الي هتدخل للبرنامج بحيث تكون منطقية 
//