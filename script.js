//..............................1..........
// let arr = [3, 8, 1, 9];
// let result = 0;
// for (let i = 0; i < arr.length; i++) {
//  if (arr[i] > 2) {
//  result = result + arr[i] * i;
//  }
// }
// console.log(result);

// პას:35


//...............2........
// let nums = [10, 20, 30, 40];
// nums.push(nums[0] + nums[3]);
// nums.shift();
// nums.unshift(nums.length);
// nums.pop();
// console.log(nums);
// console.log(nums.length);

// 1-ლი console.log(): [4,20,30,40]
// მე-2 console.log():  4


//-------------3-------------

// let n = 1234;
// let s = 0;
// while (n > 0) {
//  s = s + n % 10;
//  n = Math.floor(n / 10);
// }
// console.log(s);

// პას:10




//-----------4----------
// let words = ["sun", "moon", "star"];
// let text = "";
// for (let i = words.length - 1; i >= 0; i--) {
//  text = text + words[i].toUpperCase().slice(0, 2);
// }
// console.log(text);

// პას: STMOSU



//---------------------5----------

// let prices = [5, 12, 7, 20];
// let total = 0;
// for (let i = 0; i <= prices.length; i++) {
//  total = total + prices[i];
// }
// console.log(total);

// რა მოხდება / რა დაიბეჭდება: NaN

// შეცდომა:i <= prices.length- ტოლობა არ უნდა.

// გასწორება: i < prices.length



//-----------6------

// let numbers = [2, 4, 6, 8];
// let i = 0;
// while (i < numbers.length) {
//  numbers[i] = numbers[i] * 2;
// }
// console.log(numbers);

// რა მოხდება / რა დაიბეჭდება: პირობა არ შესრულდება

// შეცდომა: i++ არ უწერია

// გასწორება:

// let numbers = [2, 4, 6, 8];
// let i = 0;
// while (i < numbers.length) {
//     numbers[i] = numbers[i] * 2;
//     i++;
// }
// console.log(numbers);


//----------7----------------
// let numbers = [14, 7, 32, 25, 9];
// let max = numbers[0];
// let min = numbers[0];

// let maxIndex = 0;
// let minIndex = 0;

// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] > max){
//         max = numbers[i];
//         maxIndex = i;
//     }

//     if(numbers[i] < min){
//         min = numbers[i];
//         minIndex = i;
//     }
// }

// console.log("Maximum:", max);
// console.log("Maximum index:", maxIndex);

// console.log("Minimum:", min);
// console.log("Minimum index:", minIndex);



//----------------8---------------

// let numbers = [3, 5, 3, 8, 5, 9, 8];

// let unique = [];

// for (let i = 0; i < numbers.length; i++) {

//     if (!unique.includes(numbers[i])) {
//         unique.push(numbers[i]);
//     }

// }

// console.log(unique);





















