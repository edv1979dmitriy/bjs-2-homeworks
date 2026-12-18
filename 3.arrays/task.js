function compareArrays(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }
  return arr1.every((element, index) => element === arr2[index]);
}

function getUsersNamesInAgeRange(users, gender) {
  let result = users.filter(user => user.gender === gender)
  .map(user => user.age)
  .reduce((avgAge, age, index, arr) => {
    avgAge += age;
    if (index === arr.length - 1) {
        return avgAge / arr.length;
    }
    return avgAge;
  }, 0);
  return result;
}