/* An anonymous function is a function without a name. Since it has no name, it can’t be called directly. 
Instead, it is usually assigned to a variable, passed as an argument, or run immediately.*/

// With Out Parameters

let greeting= function():String{
    return "Hello World !"
}

console.log(greeting)

// With Parameters

let oper=function(a:number,b:number,c:string):number{

    if(c=="+"){
        return a+b
    }else if (c=="-"){
        return a-b
    }else{      return a*b
    }

}

console.log(oper(48,90,"+"))
console.log(oper(4,90,"-"))
console.log(oper(4,8,"*"))


// With Default Parameters

let def=function(a:string,b:string="Welcome"):string{

    return( `${b}, ${a}`)
}

console.log(def("Kiruba"))
console.log(def("Kiruba","Hi..."))

// With Optional Parameters

let opt=function(a:number,b:number,c?:number):void{

    if(c!==undefined){

      console.log(a+b+c);
    }
    else{console.log(a+b);}

    
}

opt(1,2,3)
opt(1,2)