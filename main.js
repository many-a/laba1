const createOption = (str, val) => {
    let item = document.createElement('option');
    item.text = str;
    item.value = val;
    return item;
};

const setSortSelect = (arr, sortSelect) => {
    sortSelect.innerHTML = "";
    sortSelect.append(createOption('Нет', 0));

    arr.forEach((item, index) => {
        sortSelect.append(createOption(item, index + 1));
    });
};

const setSortSelects = (data, dataForm) => {
    const head = Object.keys(data);
    const allSelect = dataForm.getElementsByTagName('select');

    for (const item of allSelect) {
        setSortSelect(head, item);
    }

    for (let i = 1; i < allSelect.length; i++) {
        allSelect[i].disabled = true;
    }
};

const changeNextSelect = (curSelect, nextSelectId) => {
    let nextSelect = document.getElementById(nextSelectId);

    nextSelect.disabled = false;
    nextSelect.innerHTML = curSelect.innerHTML;

    if (curSelect.value != 0) {
        nextSelect.remove(curSelect.value);
        nextSelect.selectedIndex = 0;
    } else {
        nextSelect.disabled = true;
        nextSelect.selectedIndex = 0;
    }

    const nextDesc = document.getElementById(nextSelectId + "Desc");
    if (nextDesc) {
        nextDesc.checked = false;
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const filterForm = document.getElementById("filter");
    const sortForm = document.getElementById("sort");

    const findButton = document.getElementById("findButton");
    const clearButton = document.getElementById("clearButton");
    const sortButton = document.getElementById("sortButton");
    const resetSortButton = document.getElementById("resetSortButton");

    const firstSelect = document.getElementById("fieldsFirst");

    window.currentTableData = [...buildings];

    createTable(window.currentTableData, "list");
    setSortSelects(buildings[0], sortForm);

    firstSelect.addEventListener("change", function () {
        changeNextSelect(this, "fieldsSecond");
    });

    findButton.addEventListener("click", function () {
        setSortSelects(buildings[0], sortForm);
        sortForm.reset();

        window.currentTableData = getFilteredData(buildings, filterForm);

        clearTable("list");
        createTable(window.currentTableData, "list");
    });

    clearButton.addEventListener("click", function () {
        filterForm.reset();

        setSortSelects(buildings[0], sortForm);
        sortForm.reset();

        window.currentTableData = [...buildings];

        clearTable("list");
        createTable(window.currentTableData, "list");
    });

    sortButton.addEventListener("click", function () {
        sortTable("list", sortForm);
    });

    resetSortButton.addEventListener("click", function () {
        resetSort("list", sortForm, buildings);
    });
});