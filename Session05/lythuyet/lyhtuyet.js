/* 
    I. Mảng là gì: 1 biến lưu nhiều giá trị khác nhau
        1. Khai báo mảng
          TỪ KHOÁ KHAI BÁO BIẾN + TÊN MẢNG = [];
        2. Cách truy cập phần tử trong mảng
          + Mảng có chỉ số index bắt đầu là 0
          + Truy cập theo chỉ số index
        3. Đếm số lượng phần tử: .length
        4.Thao tác với mảng :
            CRUD 
            C(create: tạo thêm phần tử)
                + push():Phương Thức thêm phần tử vào cuối mảng
                + unshift(): thêm phần tử vào đầu mảng
                + splice(): thêm phần tử vào vị trí bất kì
                    splice(index, deleteCount, item)
            R(read: đọc, hiển thị)
            U(Update: cập nhật )
                + cập nhật theo index
                + Dùng splice(): 
            D(Delete: xoá phần tử)
                + pop(): xoá phần tử cuối của mảng
                + shift(): xoá ở đầu
                + splice(): xoá bất kì

*/

/* 
    Các phương thức làm việc với mảng
    1. indexOf(): Kiểm tra xem phần tử có tồn tại trong mảng hay không
            + Nếu tồn tại trả về vị trí 
            + Nếu k có trả về -1;
    2. includes(): Kiểm tra phần tử có tồn tại hay không
        + Trả về True/False
    3. slice(start,end): Cắt, sao chép ra 1 mảng mới không liên quan gì tới mảng ban đầu
    4. reverse() : đảo ngược phần tử trong mảng
    5. join(): chuyển mảng thành string
    6. split(): chuyển string sang mảng


*/
let students = ["na","trang","minh","đức"];
let result = students.includes("trang")
console.log("Result:", result);

console.log("cắt sao chép trang", students.slice(1,2) );
 
let courses = ["HTML","JS","CSS"];

courses.reverse();
console.log("courses:",courses.join("_"));

let fullName = "phạm thị na";
console.log("mảng mới",fullName.split(" "));




