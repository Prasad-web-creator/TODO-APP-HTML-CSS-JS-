
function change(event)
{
    event.preventDefault();

    const age = document.getElementById('age').value
    const password = document.getElementById('pass').value
    const Uname = document.getElementById('name').value

    document.getElementById('data').insertAdjacentHTML("beforeend",`<tr><td><input class="inp" value=${Uname}></td><td><input class="inp" type="number" value=${age}></td><td><input class="inp" value=${password}></td><td><button id="btn1" onclick="deleteRow(this)">Delete</button><button id="btn2" onclick="Edit(this)">Edit</button><button onclick="save(this)">Save</button></td></tr>`);
    
    event.target.reset()

    let inputs = document.getElementsByClassName('inp');

    for (let i=0;i<inputs.length;i++)
    {
        inputs[i].readOnly = true
    }
    
}

function save(btn)
{
    let row = btn.closest('tr');
    let inputs = row.getElementsByClassName('inp');
    for (let i=0;i<inputs.length;i++)
    {
        inputs[i].readOnly = true
    }
}

function Edit(btn)
{
    let row = btn.closest('tr');
    let inputs = row.getElementsByClassName('inp');

    for (let i=0;i<inputs.length;i++)
    {
        inputs[i].readOnly = false
    }
}

function removeAllRows() {
    document.getElementById("data").innerHTML = "";
}

function deleteRow(btn) {
    let a = btn.closest("tr").remove()
}
