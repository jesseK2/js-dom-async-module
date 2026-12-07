// Simulate an asynchronous fetch and optionally simulate a failed request.
function fetchDataWithCallback(callback, simulateFailure = false) {
  setTimeout(function () {
    try {
      if (simulateFailure) {
        throw new Error("Fetch failed");
      }
    } catch (error) {
      console.error("Error: Fetch failed");
      return;
    }

    callback("Data fetched");
  }, 2000);
}

// Log the result for both the successful and failed fetch examples.
fetchDataWithCallback(function (result) {
  console.log(result);
});
fetchDataWithCallback(function (result) {
  console.log(result);
}, true);
