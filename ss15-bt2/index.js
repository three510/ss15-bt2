// Bài 1: Viết một chương trình để in các ký tự trong một mảng theo thứ tự đảo ngược. Ví dụ, nếu một mảng chứa các ký tự [ ‘c’, ‘s’, ‘c’, ‘2’, ‘6’, ‘1’ ] sau khi thực hiện đảo ngược sẽ là “162csc”

// // b1: tạo mảng do người dùng nhập
// let userInput = prompt("Nhập 1 mảng bất kỳ");
// Convert String to Array
// // cách 1: dùng split() => const arr = userInput.split(",");
// // console.log(arr);
// Cách 2: dùng Array.from() => const arr2 = Array.from(userInput);
// console.log(arr2);
// Cách 3: dùng Spread => arr=[...userInput]
// //b2: tạo 1 mảng rỗng
// const arrReverse = [];
// for (index in arr2) {
//   // b3: Thêm từng phần tử của mảng cũ vào đầu mảng mới
//   arrReverse.unshift(arr2[index]);
// }
// console.log(arrReverse);

// Bài 2: Viết một chương trình khai báo một mảng ký tự. In ra số “ký tự số” trong mảng.

//b1: khai báo mảng do người dùng nhập
// let userInput = prompt("Nhập vào 1 mảng bất kỳ");
// // Convert String to Array
// const arr = Array.from(userInput);
// console.log(arr);
// //b2: kiểm tra ký tự số trong mảng
// let isNumber = false;
// let count = 0;
// const arrNum = [];
// for (index in arr) {
//   if (!isNaN(arr[index])) {
//     arrNum.push(arr[index]);
//     count++;
//     isNumber = true;
//   }
// }
// //b3: in số ký tự số ra (nếu có)
// if (isNumber) {
//   console.log(arrNum);
//   console.log(`Có ${count} ký tự số trong mảng`);
// } else {
//   console.log("Không có ký tự số nào");
// }

// Bài 3: Viết một chương trình để đếm số ký tự trong một chuỗi.

//b1: nhập liệu
// let userInput = prompt("Nhập 1 chuỗi bất kỳ");
// const arr = Array.from(userInput); // convert string to array
// //b2: duyệt mảng và đếm số ký tự
// let count = 0;
// for (let element of arr) {
//   count++;
// }
// console.log(arr);
// console.log(`Chuỗi vừa nhập có ${count} ký tự`);

// Bài 4: Viết một chương trình nhập vào 2 chuỗi, sau đó kiểm tra xem hai chuỗi có giống nhau hay không.

//b1: nhập 2 chuỗi
// let string1 = prompt("Nhập chuỗi thứ nhất");
// const arr1 = Array.from(string1);
// let string2 = prompt("Nhập chuỗi thứ hai");
// const arr2 = Array.from(string2);
// //b2: duyệt mảng và so sánh từng phần tử trong mảng 1 và mảng 2
// console.log(arr1);
// console.log(arr2);
// let same = true;
// if (arr1.length !== arr2.length) {
//   console.log("2 chuỗi vừa nhập k giống nhau");
// } else {
//   for (let i = 0; i < arr1.length; i++) {
//     if (arr1[i] !== arr2[i]) {
//       same = false;
//     }
//   }
//   if (same) {
//     console.log("2 chuỗi vừa nhập giống nhau");
//   } else {
//     console.log("2 chuỗi vừa nhập không giống nhau");
//   }
// }

// Bài 5: Viết chương trình nhập vào một mảng ký tự, tìm tất cả các ký tự trong mảng là (-) và thay thế các ký tự này bởi ký tự ( _ )

// b1: Nhập liệu
let inputStr = prompt("Mời nhập vào 1 mảng ký tự");
const arr = inputStr.split(""); // Convert String to Array
for (index in arr) {
  if (arr[index] === "-") {
    arr[index] = "_";
  }
}
console.log(arr);