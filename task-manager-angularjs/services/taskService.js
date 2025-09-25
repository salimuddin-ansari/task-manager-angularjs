app.factory("TaskService", function() {
  var tasks = [];
  return {
    getAll: () => tasks,
    add: (task) => tasks.push(task),
    updateStatus: (index, status) => tasks[index].status = status,
    remove: (index) => tasks.splice(index, 1)
  };
});