const displayTask = document.querySelector(".enterTask");
const addBtn = document.querySelector(".addButton");


const deleteDivFunc = (e) => {
    e.target.parentElement.remove();
}

const checkBoxFunc = (e) => {
    const sibling = e.target.nextElementSibling;
    if (sibling && sibling.style) {
        sibling.style.textDecoration = "line-through";
        sibling.style.color = "grey";
    }
}

const addNewDivEleFunc = () => {
    let newTask = displayTask.value;
    const newDiv = document.createElement('div');
    const container = document.getElementById('taskList');
    const deleButtonEle = document.createElement('button');

    deleButtonEle.className = "delete-btn self-end sm:self-auto px-3 py-1.5 text-xs sm:text-sm font-medium text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-lg transition-all duration-200 cursor-pointer active:scale-95 shadow-xs"
    deleButtonEle.addEventListener('click', deleteDivFunc)
    deleButtonEle.innerText = "Delete"

    newDiv.innerHTML = `<div
                    class="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gray-50/50 hover:bg-white border border-gray-100 rounded-xl transition-all hover:shadow-md hover:border-gray-200 group gap-3 sm:gap-0">
                    <div class="flex items-center gap-3 w-full sm:w-auto">
                        <input type="checkbox" class="checkBox w-4 h-4 accent-[#4A306D] cursor-pointer shrink-0">
                        <span
                            class="text-gray-700 font-medium transition-all duration-200 text-sm sm:text-base break-all">${newTask}
                            </span>

                    </div>
                    
                </div>`;

    newDiv.getElementsByTagName('div')[0].appendChild(deleButtonEle)

    container.appendChild(newDiv);

    const checkBoxBtn = newDiv.getElementsByTagName('input')[0];
    checkBoxBtn.addEventListener("click", checkBoxFunc);
}
addBtn.addEventListener("click", addNewDivEleFunc);
displayTask.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addNewDivEleFunc();
    }
});


