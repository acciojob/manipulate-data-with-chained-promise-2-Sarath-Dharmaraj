const div = document.getElementById('output');

function initialPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([1, 2, 3, 4]);
    }, 3000);
  });
}

function firstTransformation(arr) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(arr.filter((n) => n % 2 === 0));
    }, 1000);
  });
}

function secondTransformation(arr) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(arr.map((n) => n * 2));
    }, 2000);
  });
}

initialPromise()
  .then((data) => {
    return firstTransformation(data);
  })
  .then((data) => {
    div.textContent = data.join(',');
    return secondTransformation(data);
  })
  .then((data) => {
    div.textContent = data.join(',');
  });