"use strict";

function solveEquation(a, b, c) {
  let arr = [];
  let discriminant = Math.pow(b, 2) - 4 * a * c;
  if (discriminant === 0) {
    let root = -b / (2 * a);
    arr.push(root);
  }
  if (discriminant > 0) {
    let root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    let root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    arr.push(root1);
    arr.push(root2);
  }
  return arr;
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  let percentMonth = percent / 100 / 12;
  let debtAmount = amount - contribution;
  let paymentMonth = debtAmount * (percentMonth + (percentMonth / ((Math.pow((1 + percentMonth), countMonths)) - 1)));
  let resultAmount = +(paymentMonth * countMonths).toFixed(2);
  return resultAmount;
}