let todo_index = 1;
function addTodo(){
    const input_element = document.getElementById("inputBox");
    const element_value = input_element.value;
    
    input_element.value = "";
    
    const parent_div = document.getElementById("parent");

    const group_div = document.createElement("div");
    group_div.setAttribute("id","todos"+todo_index)

    const span_box = document.createElement("span");
    span_box.innerHTML = element_value;
    group_div.appendChild(span_box);
    span_box.setAttribute("id","ids"+todo_index)

    const delete_button = document.createElement("button");
    delete_button.innerHTML = "delete todo";
    delete_button.setAttribute("onclick","delete_button_fun(" + todo_index + ")");
    group_div.appendChild(delete_button);

    const update_button = document.createElement("button");
    update_button.innerHTML = "update todo";
    update_button.setAttribute("onclick","update_button_fun(" + todo_index + ")");
    group_div.appendChild(update_button)


    
    
    parent_div.appendChild(group_div);

    todo_index++;
}

function delete_button_fun(todo_index){
    const delete_div = document.getElementById("todos"+todo_index);
    delete_div.remove(delete_div)
}

function update_button_fun(todo_index){
    const update_div  = document.getElementById("ids"+todo_index);
    update_div.innerHTML = prompt("enter your value");
    // console.log(update_div.value)
}