app.controller("TaskController", function($scope, TaskService, ProjectService) {
  $scope.tasks = TaskService.getAll();
  $scope.projects = ProjectService.getAll();
  $scope.newTask = {};
  $scope.addTask = function() {
    if($scope.newTask.title) {
      $scope.newTask.status = "Not Started";
      TaskService.add($scope.newTask);
      let project = $scope.projects.find(p => p.name === $scope.newTask.project);
      if(project) project.tasks.push($scope.newTask);
      $scope.newTask = {};
    }
  };
  $scope.deleteTask = function(index) {
    TaskService.remove(index);
  };
  $scope.updateStatus = function(task, status) {
    task.status = status;
  };
});