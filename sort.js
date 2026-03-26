
const createSortArr = (data) => {
    let sortArr = [];

    const sortSelects = data.getElementsByTagName('select');

    for (const item of sortSelects) {
        const keySort = item.value;

        if (keySort == 0) {
            break;
        }

        const desc = document.getElementById(item.id + 'Desc').checked;

        sortArr.push({
            column: Number(keySort) - 1,
            direction: desc
        });
    }

    return sortArr;
};

const getTableData = (idTable) => {
    const table = document.getElementById(idTable);
    const rows = Array.from(table.rows);

    if (rows.length === 0) {
        return [];
    }

    rows.shift();

    return rows.map(row => Array.from(row.cells).map(cell => cell.innerHTML));
};

const showSortedTable = (idTable, rowData) => {
    const table = document.getElementById(idTable);

    const oldRows = Array.from(table.rows);
    if (oldRows.length === 0) return;

    const headerRow = oldRows[0].cloneNode(true);

    table.innerHTML = "";

    const thead = document.createElement("thead");
    thead.append(headerRow);
    table.append(thead);

    const tbody = document.createElement("tbody");

    rowData.forEach(row => {
        const tr = document.createElement("tr");

        row.forEach(cellValue => {
            const td = document.createElement("td");
            td.innerHTML = cellValue;
            tr.append(td);
        });

        tbody.append(tr);
    });

    table.append(tbody);
};

const sortTable = (idTable, formData) => {
    const sortArr = createSortArr(formData);

    if (sortArr.length === 0) {
        if (window.currentTableData) {
            clearTable(idTable);
            createTable(window.currentTableData, idTable);
        }
        return false;
    }

    let table = document.getElementById(idTable);
    let rowData = Array.from(table.rows);

    if (rowData.length <= 1) {
        return false;
    }

    const headerRow = rowData.shift();

    rowData.sort((first, second) => {
        for (let { column, direction } of sortArr) {
            let firstCell = first.cells[column].innerHTML;
            let secondCell = second.cells[column].innerHTML;

            if (column === 4 || column === 5) {
                firstCell = Number(firstCell);
                secondCell = Number(secondCell);

                if (firstCell !== secondCell) {
                    return direction
                        ? secondCell - firstCell
                        : firstCell - secondCell;
                }
            } else {
                const comparison = firstCell.localeCompare(secondCell, 'ru');

                if (comparison !== 0) {
                    return direction ? -comparison : comparison;
                }
            }
        }

        return 0;
    });

    table.innerHTML = "";

    const thead = document.createElement('thead');
    thead.append(headerRow);
    table.append(thead);

    let tbody = document.createElement('tbody');
    rowData.forEach(item => {
        tbody.append(item);
    });
    table.append(tbody);

    return true;
};

const resetSort = (idTable, sortForm, data) => {
    sortForm.reset();
    setSortSelects(data[0], sortForm);

    if (window.currentTableData) {
        clearTable(idTable);
        createTable(window.currentTableData, idTable);
    }
};