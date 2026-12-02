
//   الاول السؤال
let number=Number( prompt("Enter a number:"));
    console.log("The number you entered is: " + number);
   
   
    //  الثاني     السؤال 

let num1=Number(prompt("Enter the first number:"));
if(num1%4==0 &&num1%3==0 )
    {console.log('yes')}
else{console.log('no')}


    //  الثالث     السؤال 


let num3=Number(prompt("Enter the second number:"));
let num4=Number(prompt("Enter the third number:"));
if(num3>num4)
    {console.log(num3 + " first Number is greater than " + num4)}
else
    {console.log(num4 + " second Number is greater than " + num3)}

 //  الرابع     السؤال 

  
let num5=Number(prompt("Enter the  number:"));
if(num5>0)
    { console.log("The number is positive");

    }
    else{console.log("The number is negative");}


    //  الخامس     السؤال

let numa=Number(prompt("Enter the first number:"));
let numb=Number(prompt("Enter the second number:"));
let numc=Number(prompt("Enter the third number:"));
  let min=Math.min(numa,numb,numc);
  console.log("The Min number is: " + min);
  let max=Math.max(numa,numb,numc);
  console.log("The Max number is: " + max);

  //  السادس     السؤال

  let num6=Number(prompt("Enter the number:"));
   if(num6%2==0)
   {console.log("The number is even");}
    else{console.log("The number is odd");}
    
    //  السابع     السؤال
  
let character=Number(prompt("Enter the character:"));

atob, e, i, o, u

if(character=='a'||character=='e'||character=='i'||character=='o'||character=='u')

{console.log("The character is a vowel");}
 else{console.log("The character is a consonant");}


 //  الثامن     السؤال

 let num7=Number(prompt("Enter the integer:"));
  let result= []
  for(let i=1;i<=num7;i++)
    {
        result.push(i);
    }
    console.log(result .join(", "));
    //  التاسع     السؤال

    let num8=Number(prompt("Enter the number:"));
    let sum=0;
    for(let i=1;i<=12;i++)
        { sum.push(num8 * i);}
    console.log(sum.join(" "));

    //  العاشر     السؤال

 let num9=Number(prompt("Enter your number:"));
 let totals=[];
 for(let i=1;i<=num9;i+=2)
     { totals.push(i);

     }
     console.log(totals.join(" "));

    
     //السؤال الحادي عشر

     let base=Number(prompt("Enter the base:"));
     let exponent=Number(prompt("Enter the exponent:"));
     let result1=1;
      for(let i=1;i<=exponent;i++)
       {result1*=base;}
     console.log(result1);
     
     
     //السؤال الثاني عشر
   
     let m1 = Number(prompt("Enter mark 1:"));
let m2 = Number(prompt("Enter mark 2:"));
let m3 = Number(prompt("Enter mark 3:"));
let m4 = Number(prompt("Enter mark 4:"));
let m5 = Number(prompt("Enter mark 5:"));

let totalay = (m1 + m2 + m3 + m4 + m5);
let average = totalay / 5;
   let grade = average;
console.log("The average mark is: " + average);
console.log("The grade is: " + grade);  
console.log("The total marks is: " + totalay);

// السؤال الثالث عشر

let month = Number(prompt("Enter Month Number (1-12):"));
let monthName = "";
if (month === 1) {
  monthName = "January";
} else if (month === 2) {
  monthName = "February";
} else if (month === 3) {
  monthName = "March";
} else if (month === 4) {
  monthName = "April";
} else if (month === 5) {
  monthName = "May";
} else if (month === 6) {
  monthName = "June";
} else if (month === 7) {
  monthName = "July";
} else if (month === 8) {
  monthName = "August";
} else if (month === 9) {
  monthName = "September";
} else if (month === 10) {
  monthName = "October";
} else if (month === 11) {
  monthName = "November";
} else if (month === 12) {
  monthName = "December";
} else {
  console.log("Invalid month number");
}
console.log("Month Name: " + monthName);
 

// السؤال الرابع عشر
let physics = Number(prompt("Enter Physics mark:"));
let chemistry = Number(prompt("Enter Chemistry mark:"));
let biology = Number(prompt("Enter Biology mark:"));
let mathematics = Number(prompt("Enter Mathematics mark:"));
let computer = Number(prompt("Enter Computer mark:"));
let totalMarks = physics + chemistry + biology + mathematics + computer;
let percentage = (totalMarks / 500) * 100;
let grade1 = "";
  if (percentage >= 90) {
    grade1 = "A";
  }
    else if (percentage >= 80) {  
        grade1 = "B";
    }
    else if (percentage >= 70) {
        grade1 = "C";
    }
    else if (percentage >= 60) {
        grade1 = "D";
    }       
    else if(percentage >= 40) {
        grade1 = "E";
    }
    else {grade1 = "F";}

    console.log("Total Marks: " + totalMarks);
console.log(grade1)

// السؤال الخامس عشر
let months = Number(prompt("Enter Month Number (1-12):"));

switch (months) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    console.log("31 days");
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    console.log("30 days");
    break;
  case 2:
    console.log("28 or 29 days");
    break;
  default:
    console.log("Invalid month number");
}

// السؤال السادس عشر

let char = prompt("Enter an alphabet:").toLowerCase();

switch (char) {
  case 'a':
  case 'e':
  case 'i':
  case 'o':
  case 'u':
    console.log("The alphabet is a vowel.");
    break;
  default:
    console.log("The alphabet is a consonant.");
}


// السؤال السابع عشر


let num10 = Number(prompt("Enter first number:"));
let num11 = Number(prompt("Enter second number:"));


switch (maxmum) {
 case num10 > num11:
    console.log(num10 + " is greater than " + num11);
    break;
    case num10 < num11:
    console.log(num11 + " is greater than " + num10);
    break;
    default:
    console.log("Both numbers are equal.");
}


// السؤال الثامن عشر

let num12 = Number(prompt("Enter a number:"));

switch (num12 % 2) {
  case 0:
    console.log("The number is even.");
    break;
  default:
    console.log("The number is odd.");
}

// السؤال التاسع عشر

let num13 = Number(prompt("Enter a number:"));

switch (true) {
    case num13>0:
    console.log("The number is positive.");
    break;
    case num13<0:
    console.log("The number is negative.");
    break;
    default:
    console.log("The number is zero.");
}
   // السؤال العشرون

   let num20 = Number(prompt("Enter first number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let num21 = Number(prompt("Enter second number:"));

switch (operator) {
    case '+':
        console.log(num20 + num21); 
        break;
    case '-':
        console.log(num20 - num21);
        break;
    case '*':
        console.log(num20 * num21);
        break;
    case '/':
        console.log(num20 / num21);
        break;
    default:
        console.log("Invalid operator.");   
}

