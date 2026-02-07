// 1.
function calculateStrikeRate(scored,balls){return((scored/balls)*100).toFixed(2)}
// 2.
function CountPairs(text) {
    let num=0;
    for(let i=0;i<text.length;i=i+2)if(text[i+1]%2==0)num+=1
    return num
}
// 3.
function reverseString(text) {
    if (typeof(text)==='string'){
        let result=[];
        for (let i = 0; i < text.length; i++){result.push(text[text.length-i-1])}
        return result.join('')
    }
}
// 4.
function isPalindrome(text) {return text===reverseString(text)}
// 5.
function mergeArrays(arr1,arr2){
    let arr=[...arr1,...arr2]
    let result=[]
    let arrl=arr.length
    for (let i=0;i<arrl;i++) {
        result.push(Math.min(...arr))
        arr.splice(arr.indexOf(Math.min(...arr)),1)
    } // Or use arr.sort()
    return result
}
// 6.
function findShortestWord(text){
    for (let i = 0; i < text.length; i++) {
        const e= text[i];
        const pun=[',','.','!',"'",'"','?']
        if (pun.includes(e)) {
            text=text.replace(e,'')
        }
    }
    arr=text.split(' ')
    num=0
    for(let i=1;i<arr.length;i++)if(arr[num].length>arr[i].length)num=i
    return arr[num]
}
// 7.
function removeDuplicates(names) {
    let result=[...names]
    for (let i=0; i<names.length;i++) {
        for(let j=0;j<names.length; j++)if(names[i]==names[j]&&i!=j)result.splice(j,1)
    }return result;
}
// 8.
// T1
class createBookList {
    constructor(bookTitles,authorNames,availableAmounts) {
        if(bookTitles.length==authorNames.length && authorNames.length==availableAmounts.length) {
            this.bookTitles=bookTitles
            this.authorNames=authorNames
            this.availableAmounts=availableAmounts
        }else throw new Error("List's length must be equal");
    }
    AddCopies(bookTitle,amount){this.availableAmounts[this.bookTitles.indexOf(bookTitle)]+=amount}
    SellBooks(bookTitle,amount){this.availableAmounts[this.bookTitles.indexOf(bookTitle)]-=amount}
    GetDetails(bookTitle){return `${bookTitle}'s author name is ${this.authorNames[this.bookTitles.indexOf(bookTitle)]}. Now ${this.availableAmounts[this.bookTitles.indexOf(bookTitle)]} is available`}
}
// Book1=new createBookList(['My Book','Learn JS'],['Badhon','Satu Vai'],[1000,2000])
// console.log(Book1);
// Book1.AddCopies('My Book',200)
// console.log(Book1.GetDetails('My Book'))
// 9.
function parseString(...arr) {
    let result=0;
    for(let i of arr)result+=Number(i)
    if(isNaN(result)){
        result=''
        for(let i of arr)result+=i+' '
    }
    return result
}
// 10.
function getPositiveNumbers(nums) {
    let result=[]
    for (let i of nums)if(i>0)result.push(i)
    return result
}
// 11.
function findMissingNumber(arr) {
    let num;
    for (let i = 1; i <= arr.length; i++) {
        if (!(i==arr[i-1])) {
            num=i;
            break
        }
    }return num
}
// 12.
function getMaxProduct(arr) {
    let max1=Math.max(...arr)
    arr[arr.indexOf(max1)]=0
    let max2=Math.max(...arr)
    return max1*max2
}
// 13.
function findPrimeNumbers(arr) {
    let result=[...arr]
    for (let i=0;i<arr.length;i++) {
        for(let j=2;j<100;j++){
            if((arr[i]%j==0 && arr[i]!=j)||arr[i]==1){ // Why it did not catch 1 as odd ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
                result.splice(result.indexOf(arr[i]),1)
                break
            }
        }
    }return result;
}
// 14.
function triangleAsterisk(num){
    let result='';
    for (let i = 1; i<=num; i++) {
        for (let j=0;j<num-i; j++)result+=' '
        for (let j=0;j<i; j++)result+='*'
        result+='\n'
    }
    return result;
}
// console.log(triangleAsterisk(10))
// 15.
function palindromicTriangle(num){
    let arr=[]
    for (let i=0;i<num;i++){
        let mn=1+2*i
        arr.push([])
        for(let j=i+1;j<=mn;j++)arr[i].push(j)
        for(let j=mn-1;j>i;j--)arr[i].push(j)
    }
    for(let i=0;i<arr.length;i++)for(let j=0;j<i;j++)arr[j].unshift(' ')
    for (let i = 0; i < arr.length; i++) {
        //arr[i].unshift('') // Strange reason for error|||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
        arr[i]=arr[i].join(' ')
    }arr=arr.join('\n')
    return arr
}
// 16.
// T1
function fibonacciSequence(num) {
    arr=[0,1]
    for(let i=0;i<num;i++)arr[i+2]=arr[i]+arr[i+1]
    arr.pop()
    arr.pop()
    return arr
}
// T2
function isFibonacciNumber(num) {
    let i=1;
    let fn;
    while (true) {
        fn=fibonacciSequence(i)[i-1]
        if (fn==num) {
            return true
            break
        }else if(fn>num){
            return false
            break
        }
        i++
    }
}
// 17.
function findMedian(nums) {
    let arr=[]
    let arrl=nums.length
    for (let i=0;i<arrl;i++) {
        arr.push(Math.min(...nums))
        nums.splice(nums.indexOf(Math.min(...nums)),1)
    }  //  Or use arr.sort()
    //Even - Odd
    if (arr.length%2==0)return (arr[(arr.length)/2-1]+arr[(arr.length)/2])/2
    else return arr[(arr.length-1)/2]
}
// 18.
function countCharacter(str) {
    str=str.split('')
    result={}
    for (let i=0;i<str.length;i++){
        const e=str[i];
        if(Object.keys(result).includes(e))continue
        let count=0
        for(let j=0;j<str.length;j++)if(e==str[j])count++
        result[e]=count
    }return result;
}