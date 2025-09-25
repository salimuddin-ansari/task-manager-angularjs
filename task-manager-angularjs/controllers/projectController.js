app.controller("ProjectController", function($scope, ProjectService, TaskService) {
  $scope.projects = ProjectService.getAll();
  $scope.newProject = {};
  $scope.addProject = function() {
    if($scope.newProject.name) {
      $scope.newProject.tasks = [];
      ProjectService.add($scope.newProject);
      $scope.newProject = {};
    }
  };
  $scope.deleteProject = function(index) {
    ProjectService.remove(index);
  };
  $scope.getTaskSummary = function(project) {
    let summary = { notStarted: 0, inProgress: 0, completed: 0 };
    project.tasks.forEach(t => summary[t.status.toLowerCase().replace(" ", "")]++);
    return summary;
  };
});