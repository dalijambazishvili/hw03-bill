//bill.js split the bill between friends
const billText ="87";
const friends=4;
const wallet = 25;

const bill = Number(billText);
const leftover=bill%friends;
const share = (bill-leftover)/friends;
 console.log(`ანგარიში: ${bill}`);
 console.log(`მეგობრების რაოდენობა: ${friends}`);
 console.log(`თიოთოეულის გადასახდელი: ${share}`);
 console.log(`ნაშთი: ${leftover}`);

 const isEven=friends%2===0;
 console.log(`მეგობრების რაოდენობა ლუწია? ${isEven}`);
 const canPay=wallet>=share&&bill>0;
 console.log(`საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია ${canPay}`);
 console.log('Number("ten"):', Number("ten"));// achvenebs NaN-s radgan ten ar sheicavs cifrebs.
