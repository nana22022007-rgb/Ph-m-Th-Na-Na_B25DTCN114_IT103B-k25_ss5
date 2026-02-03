let returnBook = [];
let numberBook = parseInt(prompt( "Hôm nay có bao nhiêu cuốn sách bị trả muộn? "));
for (let i = 0; i < numberBook; i++) {
    let bookName = prompt("Nhập tên cuốn sách bị trả muộn thứ "+(i+1));
    returnBook.push(bookName);
}
console.log("Tổng số sách bị trả muộn: ",numberBook);
for (let i = 0; i < returnBook.length; i++) {
    console.log((i+1) + ". "+ returnBook[i]);
}
let count=0;
for (let i = 0; i < returnBook.length; i++) {
    if (returnBook[i].length>20) {
    count++;
    
}
    
}
console.log("Số lượng sách có tên dài hơn 20 ký tự:",count);

