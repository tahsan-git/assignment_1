type formatVal = string | number | boolean;
function formatValue(value : formatVal) : formatVal {
    if(typeof value === 'string'){
        return value.toUpperCase();
    }
    else if(typeof value === 'number'){
        return value*10;
    }
    else{
        return !value;
    }
}

type stringOrArray = string | Array<any>;

const getLength = (value: stringOrArray) : number => {
    if(typeof value === 'string'){
        return value.length;
    }
    else{
        return value.length;
    }
}
class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }
    getDetails(): string{
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

interface Item{
    title:string;
    rating:number;
}
function filterByRating(items:Array<Item>):Array<Item>{
    return items.filter((item) => item.rating >= 4);
}

interface User{
    id:number;
    name:string;
    email:string;
    isActive:boolean;
}

function filterActiveUsers(users:User[]):User[]{
    return users.filter(user => user.isActive);
}

interface Book{
    title:string;
    author:string;
    publishedYear:number;
    isAvailable:boolean;
}

const printBookDetails = (book:Book):void => console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${(book.isAvailable)?"Yes":"No"}`)

type arr = string | number;
function getUniqueValues(array1:arr[], array2:arr[]):arr[]{
    const res:arr[] = [];
    for(let i = 0;i<array1.length;i++){
        let ache = false;
        for(let j=0;j<res.length;j++){
            if(array1[i] === res[j]){
                ache = true;
                break;
            }
        }
        if(!ache){
            res.push(array1[i]);
        }
    }

        for(let i = 0;i<array2.length;i++){
        let ache = false;
        for(let j=0;j<res.length;j++){
            if(array2[i] === res[j]){
                ache = true;
                break;
            }
        }
        if(!ache){
            res.push(array2[i]);
        }
    }
    return res;
}

interface Product{
    name:string;
    price:number;
    quantity:number;
    discount?:number;
}
const calculateTotalPrice = (products: Product[]):number => {
    return products.map(item => {
        const discount = item.discount?? 0;
        const discountedPrice = (item.price / 100) * discount;
        return (item.price - discountedPrice)*item.quantity;
    }).
    reduce((acc,curr) => acc+ curr,0);
}