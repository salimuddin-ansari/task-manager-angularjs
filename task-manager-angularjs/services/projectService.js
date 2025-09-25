app.factory("ProjectService", function() {
  var projects = [];
  return {
    getAll: () => projects,
    add: (project) => projects.push(project),
    remove: (index) => projects.splice(index, 1)
  };
});