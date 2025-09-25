var app = angular.module("taskApp", ["ngRoute"]);
app.config(function($routeProvider) {
  $routeProvider
    .when("/dashboard", {
      templateUrl: "views/dashboard.html",
      controller: "ProjectController"
    })
    .when("/projects", {
      templateUrl: "views/projects.html",
      controller: "ProjectController"
    })
    .when("/tasks", {
      templateUrl: "views/tasks.html",
      controller: "TaskController"
    })
    .otherwise({ redirectTo: "/dashboard" });
});