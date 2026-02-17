const cl=console.log;

const todocontainer=document.getElementById("todocontainer");
const todoitem=document.getElementById("todoitem");
const todoform=document.getElementById("todoform");
const submitbtn=document.getElementById("submitbtn");
const updatebtn=document.getElementById("updatebtn");


let arr=[
    {
        todoItem:"css",
        todoId:"123456"
    },
    {
        todoItem:"html",
        todoId:"54321"
    }
    
]

function createList(arr){
     let result=`<ul class="list-group">`

     arr.forEach(ele=> {
        result+=`<li id="${ele.todoId}" class="list-group-item d-flex justify-content-between">
                            <strong>${ele.todoItem}</strong>
                            <div>
                                <button onClick="onEdit(this)" class="btn btn-outline-primary">Edit</button>
                                <button onClick="onRemove(this)" class="btn btn-outline-danger">Remove</button>
                            </div>
                        </li>`
        
     });
     result+=`</ul>`
     todocontainer.innerHTML=result;
}

const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

//add
function onaddbtn(eve){
    eve.preventDefault()

     let obj={
        todoItem:todoitem.value,
        todoId:uuid()

     }
     todoform.reset()
     arr.push(obj)

     //create
     let li=document.createElement('li')
     li.id=obj.todoId
     li.className=`list-group-item d-flex justify-content-between`
     li.innerHTML=`<strong>${obj.todoItem}</strong>
                            <div>
                                <button onClick="onEdit(this)" class="btn btn-outline-primary">Edit</button>
                                <button onClick="onRemove(this)" class="btn btn-outline-danger">Remove</button>
                            </div>`

     let ul=document.querySelector('#todocontainer ul')
     ul.prepend(li)                      

}

//remove
function onRemove(eve){
    let REMOVE_ID=eve.closest('li').id

    let getIndex=arr.findIndex(c=>c.todoId===REMOVE_ID)
    arr.splice(getIndex,1)
    eve.closest('li').remove()
}

//edit
let EDIT_ID
function onEdit(eve){
    EDIT_ID=eve.closest('li').id

    let EDIT_OBJ=arr.find(c=>c.todoId===EDIT_ID)
    todoitem.value=EDIT_OBJ.todoItem
    submitbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');
}

//update
function onupdatebtn(eve){
    let UPDATE_OBJ={
        todoItem:todoitem.value,
        todoId:EDIT_ID
    }

    todoform.reset()
    let getIndex=arr.findIndex(c=>c.todoId===EDIT_ID)
    arr[getIndex]=UPDATE_OBJ
     updatebtn.classList.add('d-none');
     submitbtn.classList.remove('d-none');
   
     let li=document.getElementById(EDIT_ID).firstElementChild
     li.innerHTML=UPDATE_OBJ.todoItem
}

createList(arr);
todoform.addEventListener('submit',onaddbtn);
updatebtn.addEventListener('click',onupdatebtn);




































