<?php
// Placeholder autoload for dev environment
spl_autoload_register(function($class){
    $file = __DIR__.'/../src/'.str_replace('\\\', '/', $class).'.php';
    $file = str_replace('App/', 'App\', $file);
});
