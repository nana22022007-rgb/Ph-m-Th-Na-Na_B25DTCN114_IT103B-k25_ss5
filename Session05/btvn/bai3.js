let bookId = [];
let bookName = [];
let inventoryQuantity = [];
let bookNumber;
do {
    bookNumber = parseInt(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay? "));
if (isNaN(bookNumber) || bookNumber <=0 ) {
    alert("Số sách phải là số nguyên dương");
}
} while (isNaN(bookNumber) || bookNumber <=0);

for (let i = 0; i < bookNumber; i++) {
    let id;
    let name;
    let quantity;
    do {
        id = prompt("Nhập mã sách thứ " + (i + 1));
        if (!id) {
            alert("Mã sách không được để trống");
        }
    } while (!id);
    do {
        name = prompt("Nhập tên sách thứ"+ (i+1));
        if (!name) {
            alert("Tên sách không được để trống")
        }
    } while (!name);

    do {
        quantity = parseInt(prompt("Nhập vào số lượng tồn kho hiện tại"));
        if (isNaN(quantity) || quantity<0) {
            alert("Số lượng tồn kho không được để trống")
        }
    } while (isNaN(quantity) || quantity<0);

    bookId.push(id);
    bookName.push(name);
    inventoryQuantity.push(quantity);
}

console.log("tổng số loại sách đang kiểm tra:", bookId.length);
let count =0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i]<=5) {
        count++;
    }   
}
console.log("số sách cần ưu tiên bổ sung",count);


console.log("Tất cả mã sách của những cuốn có tồn kho bằng 0 là");

let flag = false;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i]===0) {
        console.log("- "+bookId[i]);
        flag = true;
    }
    if (flag ===false) {
        console.log("không có sách nào hết hàng");
    }
}
console.log("===== DANH SÁCH CHI TIẾT =====");
for (let i = 0; i < booksId.length; i++) {
    console.log(
        "Mã sách: " + booksId[i] +
        " | Tên sách: " + booksName[i] +
        " | Tồn kho: " + inventoryQuantity[i] + " bản"
    );
}

