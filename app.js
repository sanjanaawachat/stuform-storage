let tbodycontainer = document.getElementById('tbodycontainer');
let stuform = document.getElementById('stuform');
let fnameControl = document.getElementById('fname');
let lnameControl = document.getElementById('lname');
let emailControl = document.getElementById('email');
let contactControl = document.getElementById('contact');
let addstubtn = document.getElementById('addstubtn');
let updatestubtn = document.getElementById('updatestubtn');

let stuArr = [];

if (localStorage.getItem('stuArr')) {
    stuArr = JSON.parse(localStorage.getItem('stuArr'));
} else {
    stuArr = [];
}

function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
        .replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0,
                v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
}

let editId;

// ================= EDIT =================
function onEdit(ele) {

    editId = ele.closest('tr').id;
    let editobj = stuArr.find(t => t.stuId == editId);

    fnameControl.value = editobj.fname;
    lnameControl.value = editobj.lname;
    emailControl.value = editobj.email;
    contactControl.value = editobj.contact;

    addstubtn.classList.add('d-none');
    updatestubtn.classList.remove('d-none');
}


// ================= UPDATE =================
function onUpdatebtn() {

    let updatedobj = {
        stuId: editId,
        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
    };

    let getIndex = stuArr.findIndex(std => std.stuId == editId);
    stuArr[getIndex] = updatedobj;

    localStorage.setItem('stuArr', JSON.stringify(stuArr));

    createstuform(stuArr);

    stuform.reset();

    addstubtn.classList.remove('d-none');
    updatestubtn.classList.add('d-none');

    Swal.fire({
        icon: 'success',
        title: 'Updated!',
        text: 'Student updated successfully!',
        timer: 1500,
        showConfirmButton: false
    });
}


// ================= DELETE =================
function onRemove(ele) {

    let removeId = ele.closest('tr').id;

    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {

        if (result.isConfirmed) {

            let getIndex = stuArr.findIndex(t => t.stuId == removeId);
            stuArr.splice(getIndex, 1);

            localStorage.setItem('stuArr', JSON.stringify(stuArr));

            ele.closest('tr').remove();

            Swal.fire(
                'Deleted!',
                'Student has been deleted.',
                'success'
            )
        }
    });
}


// ================= ADD =================
function onaddstuform(eve) {

    eve.preventDefault();

    let stuobj = {
        stuId: uuid(),
        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value
    };

    stuArr.unshift(stuobj);

    localStorage.setItem('stuArr', JSON.stringify(stuArr));

    createstuform(stuArr);

    stuform.reset();

    Swal.fire({
        icon: 'success',
        title: 'Added!',
        text: 'Student added successfully!',
        timer: 1500,
        showConfirmButton: false
    });
}


// ================= CREATE TABLE =================
function createstuform(arr) {

    let result = '';

    arr.forEach((ele, i) => {

        result += `
        <tr id="${ele.stuId}">
            <td>${i + 1}</td>
            <td>${ele.fname}</td>
            <td>${ele.lname}</td>
            <td>${ele.email}</td>
            <td>${ele.contact}</td>
            <td>
                <i role="button" onclick="onEdit(this)" 
                class="fa-regular fa-pen-to-square fa-2x text-primary"></i>
            </td>
            <td>
                <i role="button" onclick="onRemove(this)" 
                class="fa-solid fa-trash fa-2x text-warning"></i>
            </td>
        </tr>`;
    });

    tbodycontainer.innerHTML = result;
}

createstuform(stuArr);

stuform.addEventListener('submit', onaddstuform);
updatestubtn.addEventListener('click', onUpdatebtn);
