let returnBook = [];
let book = parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách ? "));
for (let i = 1; i <= book; i++) {
    let bookName = prompt("Nhập tên quyển sách thứ " + i);
    returnBook.push(bookName);  
}
let count = 0;
for (let i = 0; i < returnBook.length; i++) {
    count++;
}
console.log("Tổng số sách đã được trả: ", count);

console.log("Danh sách sách đã trả");

for (let i = 0; i < returnBook.length; i++) {
    console.log((i+1) + ". " + returnBook[i]);
    
    
}