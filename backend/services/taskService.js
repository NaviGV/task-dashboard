const axios = require("axios");

const fetchAndFilterTasks = async (filters) => {
  {/* external api is stored in enviornment */}
  const externalApiUrl = process.env.EXTERNAL_API_URL;

  const response = await axios.get(externalApiUrl);

  let allTasks = [];
  if (response.data && response.data.Task_listResult) {
    allTasks = response.data.Task_listResult;
  } else {
    return [];
  }

  if (Object.keys(filters).length === 0) {
    return allTasks;
  }

  const filteredTasks = allTasks.filter((task) => {
    return Object.entries(filters).every(([key, value]) => {
      if (task[key] && value) {
        const taskValue = task[key].toString().toLowerCase();
        const filterValue = value.toString().toLowerCase();
        if (key === "Task_Name") {
          return taskValue.includes(filterValue);
        } else {
          return taskValue === filterValue;
        }
      }
      return false;
    });
  });

  return filteredTasks;
};

module.exports = {
  fetchAndFilterTasks,
};
